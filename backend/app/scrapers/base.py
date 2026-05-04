import asyncio
import hashlib
from datetime import datetime, timezone
from playwright.async_api import async_playwright, Page
from typing import Literal

from app.models.listing import Listing
from app.utils.brand_detector import detect_brand
from app.engines.deal_calculator import calculate_deal
from app.engines.price_engine import get_retail_price
from app.engines.suspicious import detect_suspicious
from app.utils.rate_limiter import throttle

Market = Literal["CZ", "PL", "SK"]

VINTED_SEARCH = {
    "CZ": "https://www.vinted.cz/catalog?search_text={query}",
    "PL": "https://www.vinted.pl/catalog?search_text={query}",
    "SK": "https://www.vinted.sk/catalog?search_text={query}",
}


async def scrape_vinted(query: str, market: Market) -> list[Listing]:
    """Scrape Vinted listings for a given query and market, enrich with deal data."""
    await throttle(market)
    raw_listings = await _scrape_raw(query, market)
    enriched = []
    for raw in raw_listings:
        retail_price = await get_retail_price(raw["brand"], raw["title"])
        savings_czk, savings_pct, deal_tier = calculate_deal(raw["price"], retail_price)
        is_suspicious, suspicious_reason = detect_suspicious(
            price=raw["price"],
            retail_price=retail_price,
            seller_rating=raw["seller_rating"],
            seller_review_count=raw["seller_review_count"],
            seller_account_age_days=raw.get("seller_account_age_days"),
            title=raw["title"],
        )
        listing = Listing(
            id=_make_id(raw["vinted_url"]),
            title=raw["title"],
            brand=raw["brand"],
            size=raw.get("size", ""),
            image_urls=raw.get("image_urls", []),
            secondhand_price=raw["price"],
            retail_price=retail_price,
            savings_czk=savings_czk,
            savings_pct=savings_pct,
            deal_tier=deal_tier,
            seller_rating=raw["seller_rating"],
            seller_review_count=raw["seller_review_count"],
            seller_account_age_days=raw.get("seller_account_age_days"),
            market=market,
            vinted_url=raw["vinted_url"],
            is_suspicious=is_suspicious,
            suspicious_reason=suspicious_reason,
            scraped_at=datetime.now(timezone.utc),
        )
        enriched.append(listing)
    # sort by savings_pct descending — biggest deal first; SKIP goes last
    enriched.sort(key=lambda l: l.savings_pct or -1, reverse=True)
    return enriched


async def _scrape_raw(query: str, market: Market) -> list[dict]:
    """Low-level Playwright scrape of Vinted catalog page."""
    url = VINTED_SEARCH[market].format(query=query)
    results = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
            viewport={"width": 1280, "height": 800},
        )
        page = await context.new_page()
        try:
            await page.goto(url, timeout=30000, wait_until="networkidle")
            # Accept cookies if prompted
            cookie_btn = page.locator("[data-testid='onetrust-accept-btn-handler']")
            if await cookie_btn.is_visible():
                await cookie_btn.click()
                await page.wait_for_timeout(500)

            items = await page.query_selector_all("[data-testid='grid-item']")
            for item in items[:24]:  # max 24 results per search
                raw = await _parse_item(item, market)
                if raw:
                    results.append(raw)
        except Exception as e:
            print(f"[scraper:{market}] Error: {e}")
        finally:
            await browser.close()
    return results


async def _parse_item(item, market: str) -> dict | None:
    """Extract structured data from a single Vinted grid item."""
    try:
        # Title
        title_el = await item.query_selector("[data-testid='description-title']")
        title = (await title_el.inner_text()).strip() if title_el else ""
        if not title:
            return None

        # Price
        price_el = await item.query_selector("[data-testid='item-price']")
        price_text = (await price_el.inner_text()).strip() if price_el else "0"
        price = _parse_float(price_text)

        # Size
        size_el = await item.query_selector("[data-testid='description-subtitle']")
        size = (await size_el.inner_text()).strip() if size_el else ""

        # Image
        img_el = await item.query_selector("img")
        img_url = await img_el.get_attribute("src") if img_el else None
        image_urls = [img_url] if img_url else []

        # URL
        link_el = await item.query_selector("a")
        href = await link_el.get_attribute("href") if link_el else ""
        base = {"CZ": "https://www.vinted.cz", "PL": "https://www.vinted.pl", "SK": "https://www.vinted.sk"}
        vinted_url = (base.get(market, "") + href) if href.startswith("/") else href

        brand = detect_brand(title)

        return {
            "title": title,
            "price": price,
            "size": size,
            "image_urls": image_urls,
            "vinted_url": vinted_url,
            "brand": brand,
            "seller_rating": 5.0,     # default — real value fetched in detail scrape
            "seller_review_count": 1,  # default
            "seller_account_age_days": None,
        }
    except Exception:
        return None


def _parse_float(text: str) -> float:
    import re
    cleaned = re.sub(r"[^\d,.]", "", text).replace(",", ".")
    try:
        return float(cleaned)
    except ValueError:
        return 0.0


def _make_id(url: str) -> str:
    return hashlib.md5(url.encode()).hexdigest()[:12]

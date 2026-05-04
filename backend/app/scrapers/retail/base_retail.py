from playwright.async_api import async_playwright


async def fetch_price_from_page(url: str, price_selector: str) -> float | None:
    """Generic Playwright price fetcher given a URL and a CSS selector for the price element."""
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        try:
            await page.goto(url, timeout=15000, wait_until="domcontentloaded")
            el = await page.query_selector(price_selector)
            if not el:
                return None
            text = await el.inner_text()
            return _parse_price_czk(text)
        except Exception:
            return None
        finally:
            await browser.close()


def _parse_price_czk(text: str) -> float | None:
    """Parse a price string like '1 499 Kč' or '1499,00 Kč' into a float."""
    import re
    cleaned = re.sub(r"[^\d,.]", "", text).replace(",", ".")
    # handle thousands separator
    parts = cleaned.split(".")
    if len(parts) > 2:
        cleaned = "".join(parts[:-1]) + "." + parts[-1]
    try:
        return float(cleaned)
    except ValueError:
        return None

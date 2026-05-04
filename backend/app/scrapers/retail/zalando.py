import urllib.parse
from app.scrapers.retail.base_retail import fetch_price_from_page


async def fetch_retail_price_zalando(brand: str, title: str) -> float | None:
    """Search Zalando.cz for the item and return the first result price."""
    query = urllib.parse.quote(f"{brand} {title}"[:60])
    url = f"https://www.zalando.cz/search/?q={query}"
    price = await fetch_price_from_page(url, "[class*='z-pdp-price']")
    return price

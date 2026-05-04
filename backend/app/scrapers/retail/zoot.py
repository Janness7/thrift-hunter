import urllib.parse
from app.scrapers.retail.base_retail import fetch_price_from_page


async def fetch_retail_price_zoot(brand: str, title: str) -> float | None:
    """Search Zoot.cz for the item and return the first result price."""
    query = urllib.parse.quote(f"{brand} {title}"[:60])
    url = f"https://www.zoot.cz/vyhledavani?q={query}"
    # Zoot shows prices in .ProductCard-price or similar
    price = await fetch_price_from_page(url, "[class*='ProductCard'] [class*='price']")
    return price

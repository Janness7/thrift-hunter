from app.scrapers.base import scrape_vinted
from app.models.listing import Listing


async def scrape_pl(query: str) -> list[Listing]:
    return await scrape_vinted(query, "PL")

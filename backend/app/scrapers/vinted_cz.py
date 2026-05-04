from app.scrapers.base import scrape_vinted
from app.models.listing import Listing


async def scrape_cz(query: str) -> list[Listing]:
    return await scrape_vinted(query, "CZ")

from app.scrapers.base import scrape_vinted
from app.models.listing import Listing


async def scrape_sk(query: str) -> list[Listing]:
    return await scrape_vinted(query, "SK")

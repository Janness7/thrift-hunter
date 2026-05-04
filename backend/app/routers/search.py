import asyncio
import json
from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException

from app.models.search import SearchRequest, SearchResponse
from app.models.listing import Listing
from app.scrapers.vinted_cz import scrape_cz
from app.scrapers.vinted_pl import scrape_pl
from app.scrapers.vinted_sk import scrape_sk
from app.cache.redis_client import get_cached, set_cached, LISTINGS_TTL

router = APIRouter()


@router.post("/search", response_model=SearchResponse)
async def search(req: SearchRequest):
    cache_key = _cache_key(req)
    cached = await get_cached(cache_key)
    if cached:
        return SearchResponse(**cached)

    markets_to_scrape = _resolve_markets(req.market)
    tasks = {m: _scraper_for(m)(req.query) for m in markets_to_scrape}
    results = await asyncio.gather(*tasks.values(), return_exceptions=True)

    all_listings: list[Listing] = []
    markets_status: dict[str, str] = {}
    for market, result in zip(tasks.keys(), results):
        if isinstance(result, Exception):
            markets_status[market] = "error"
        else:
            markets_status[market] = "ok"
            all_listings.extend(result)

    all_listings = _apply_filters(all_listings, req)

    if not req.show_suspicious:
        all_listings = [l for l in all_listings if not l.is_suspicious]

    all_listings.sort(key=_sort_key(req.sort_by), reverse=True)

    response = SearchResponse(
        listings=[l.model_dump(mode="json") for l in all_listings],
        total=len(all_listings),
        markets_status=markets_status,
        last_updated=datetime.now(timezone.utc).isoformat(),
    )
    await set_cached(cache_key, response.model_dump(mode="json"), LISTINGS_TTL)
    return response


def _resolve_markets(market: str) -> list[str]:
    if market == "ALL":
        return ["CZ", "PL", "SK"]
    return [market]


def _scraper_for(market: str):
    return {"CZ": scrape_cz, "PL": scrape_pl, "SK": scrape_sk}[market]


def _apply_filters(listings: list[Listing], req: SearchRequest) -> list[Listing]:
    filtered = listings
    if req.min_savings_pct:
        filtered = [l for l in filtered if (l.savings_pct or 0) >= req.min_savings_pct]
    if req.min_price is not None:
        filtered = [l for l in filtered if l.secondhand_price >= req.min_price]
    if req.max_price is not None:
        filtered = [l for l in filtered if l.secondhand_price <= req.max_price]
    return filtered


def _sort_key(sort_by: str):
    if sort_by == "savings_pct":
        return lambda l: l.savings_pct or -1
    if sort_by == "price_asc":
        return lambda l: -l.secondhand_price
    return lambda l: l.scraped_at.timestamp() if l.scraped_at else 0


def _cache_key(req: SearchRequest) -> str:
    import hashlib
    slug = f"search:{req.query}:{req.market}:{req.category}:{req.sort_by}:{req.min_savings_pct}"
    return hashlib.md5(slug.encode()).hexdigest()

import hashlib
from app.cache.redis_client import get_cached, set_cached, RETAIL_PRICE_TTL
from app.scrapers.retail.zoot import fetch_retail_price_zoot
from app.scrapers.retail.zalando import fetch_retail_price_zalando


async def get_retail_price(brand: str, title: str) -> float | None:
    """
    Fetch retail price for an item. Falls back through sources:
    Zoot.cz → Zalando.cz
    Caches results for 24h (retail prices are stable).
    """
    cache_key = _make_cache_key(brand, title)
    cached = await get_cached(cache_key)
    if cached is not None:
        return cached.get("price")

    price = await fetch_retail_price_zoot(brand, title)
    if price is None:
        price = await fetch_retail_price_zalando(brand, title)

    await set_cached(cache_key, {"price": price}, RETAIL_PRICE_TTL)
    return price


def _make_cache_key(brand: str, title: str) -> str:
    slug = f"retail:{brand}:{title}".lower()
    return hashlib.md5(slug.encode()).hexdigest()

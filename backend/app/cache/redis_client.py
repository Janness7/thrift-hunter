import json
import redis.asyncio as aioredis
from typing import Any

_redis: aioredis.Redis | None = None

LISTINGS_TTL = 300    # 5 minutes
RETAIL_PRICE_TTL = 86400  # 24 hours


async def get_redis() -> aioredis.Redis:
    global _redis
    if _redis is None:
        import os
        url = os.getenv("REDIS_URL", "redis://localhost:6379")
        _redis = aioredis.from_url(url, decode_responses=True)
    return _redis


async def get_cached(key: str) -> Any | None:
    r = await get_redis()
    raw = await r.get(key)
    return json.loads(raw) if raw else None


async def set_cached(key: str, value: Any, ttl: int) -> None:
    r = await get_redis()
    await r.setex(key, ttl, json.dumps(value, default=str))


async def close_redis() -> None:
    global _redis
    if _redis:
        await _redis.aclose()
        _redis = None

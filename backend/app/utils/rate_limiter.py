import asyncio
import time
from typing import Literal

Market = Literal["CZ", "PL", "SK"]

# Last request timestamp per market
_last_request: dict[str, float] = {}
_MIN_INTERVAL = 3.0  # seconds between requests per market


async def throttle(market: Market) -> None:
    """Wait until the rate limit window for this market has passed."""
    key = market
    now = time.monotonic()
    last = _last_request.get(key, 0.0)
    wait = _MIN_INTERVAL - (now - last)
    if wait > 0:
        await asyncio.sleep(wait)
    _last_request[key] = time.monotonic()

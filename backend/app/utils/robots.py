import httpx
import urllib.robotparser
from urllib.parse import urlparse


_VINTED_URLS = {
    "CZ": "https://www.vinted.cz",
    "PL": "https://www.vinted.pl",
    "SK": "https://www.vinted.sk",
}
USER_AGENT = "ThriftHunterBot/1.0"


async def check_robots(market: str) -> bool:
    """Return True if scraping is allowed for the given market."""
    base_url = _VINTED_URLS.get(market)
    if not base_url:
        return False
    robots_url = f"{base_url}/robots.txt"
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            resp = await client.get(robots_url)
            rp = urllib.robotparser.RobotFileParser()
            rp.set_url(robots_url)
            rp.parse(resp.text.splitlines())
            allowed = rp.can_fetch(USER_AGENT, base_url + "/")
            if not allowed:
                print(f"[robots] Scraping disallowed for {market}")
            return allowed
    except Exception as e:
        print(f"[robots] Could not fetch robots.txt for {market}: {e}")
        return True  # permissive fallback

from pydantic import BaseModel, HttpUrl
from typing import Literal
from datetime import datetime


DealTier = Literal["FIRE", "GOOD", "FAIR", "SKIP"]
Market = Literal["CZ", "PL", "SK"]


class Listing(BaseModel):
    id: str
    title: str
    brand: str
    size: str
    image_urls: list[str]
    secondhand_price: float
    retail_price: float | None = None
    savings_czk: float | None = None
    savings_pct: float | None = None
    deal_tier: DealTier = "SKIP"
    seller_rating: float
    seller_review_count: int
    seller_account_age_days: int | None = None
    market: Market
    vinted_url: str
    is_suspicious: bool = False
    suspicious_reason: str | None = None
    scraped_at: datetime

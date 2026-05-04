from pydantic import BaseModel, Field
from typing import Literal


Market = Literal["CZ", "PL", "SK", "ALL"]
SortBy = Literal["savings_pct", "newest", "price_asc"]
Category = Literal["boty", "tricka", "bundy", "kalhoty", "saty", "doplnky", "vse"]


class SearchRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=200)
    market: Market = "ALL"
    category: Category = "vse"
    size: str | None = None
    gender: Literal["women", "men", "unisex", "all"] = "all"
    min_savings_pct: int = 0
    min_price: float | None = None
    max_price: float | None = None
    sort_by: SortBy = "savings_pct"
    show_suspicious: bool = False


class SearchResponse(BaseModel):
    listings: list
    total: int
    markets_status: dict[str, str]
    last_updated: str

from typing import Literal

DealTier = Literal["FIRE", "GOOD", "FAIR", "SKIP"]


def calculate_deal(
    secondhand_price: float,
    retail_price: float | None,
) -> tuple[float | None, float | None, DealTier]:
    """
    Returns (savings_czk, savings_pct, deal_tier).
    If retail_price is None, savings are None and tier is SKIP.
    """
    if retail_price is None or secondhand_price >= retail_price:
        return None, None, "SKIP"

    savings_czk = retail_price - secondhand_price
    savings_pct = (savings_czk / retail_price) * 100

    if savings_pct >= 60:
        tier: DealTier = "FIRE"
    elif savings_pct >= 40:
        tier = "GOOD"
    elif savings_pct >= 20:
        tier = "FAIR"
    else:
        tier = "SKIP"

    return round(savings_czk, 2), round(savings_pct, 1), tier

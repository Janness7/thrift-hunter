SCAM_KEYWORDS = {"gift card", "giveaway", "test", "zkouška", "zkoušení"}
MIN_PRICE_CZK = 30.0


def detect_suspicious(
    price: float,
    retail_price: float | None,
    seller_rating: float,
    seller_review_count: int,
    seller_account_age_days: int | None,
    title: str,
) -> tuple[bool, str | None]:
    """
    Returns (is_suspicious, reason_string).
    Checks all 5 detection rules in order.
    """
    title_lower = title.lower()

    # Rule 1: price < 10% of retail
    if retail_price and price < (retail_price * 0.10):
        return True, f"Cena je méně než 10 % odhadované maloobchodní ceny ({retail_price:.0f} Kč)"

    # Rule 2: 0 reviews AND account age unknown or < 30 days
    if seller_review_count == 0 and (seller_account_age_days is None or seller_account_age_days < 30):
        return True, "Prodejce nemá žádné hodnocení a účet je nový (méně než 30 dní)"

    # Rule 3: seller rating < 4.0
    if seller_rating < 4.0:
        return True, f"Nízké hodnocení prodejce ({seller_rating:.1f}/5)"

    # Rule 4: scam keywords in title
    for keyword in SCAM_KEYWORDS:
        if keyword in title_lower:
            return True, f'Podezřelý výraz v názvu: "{keyword}"'

    # Rule 5: price under 30 CZK
    if price < MIN_PRICE_CZK:
        return True, f"Cena pod {MIN_PRICE_CZK:.0f} Kč je neobvyklá pro oblečení"

    return False, None

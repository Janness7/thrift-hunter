import pytest
from app.engines.suspicious import detect_suspicious


def test_rule1_price_below_10pct_retail():
    is_sus, reason = detect_suspicious(
        price=50, retail_price=1000,
        seller_rating=4.8, seller_review_count=20,
        seller_account_age_days=200, title="Nike bunda"
    )
    assert is_sus is True
    assert "10 %" in reason


def test_rule2_zero_reviews_new_account():
    is_sus, reason = detect_suspicious(
        price=500, retail_price=None,
        seller_rating=5.0, seller_review_count=0,
        seller_account_age_days=5, title="Adidas tričko"
    )
    assert is_sus is True
    assert "nový" in reason


def test_rule3_low_rating():
    is_sus, reason = detect_suspicious(
        price=500, retail_price=None,
        seller_rating=3.5, seller_review_count=5,
        seller_account_age_days=100, title="Zara šaty"
    )
    assert is_sus is True
    assert "hodnocení" in reason


def test_rule4_scam_keyword():
    is_sus, reason = detect_suspicious(
        price=500, retail_price=None,
        seller_rating=4.8, seller_review_count=20,
        seller_account_age_days=200, title="gift card giveaway test"
    )
    assert is_sus is True
    assert "výraz" in reason


def test_rule5_too_cheap():
    is_sus, reason = detect_suspicious(
        price=10, retail_price=None,
        seller_rating=4.8, seller_review_count=20,
        seller_account_age_days=200, title="H&M triko"
    )
    assert is_sus is True
    assert "30 Kč" in reason


def test_clean_listing():
    is_sus, reason = detect_suspicious(
        price=500, retail_price=1200,
        seller_rating=4.9, seller_review_count=45,
        seller_account_age_days=400, title="Nike Air Max"
    )
    assert is_sus is False
    assert reason is None

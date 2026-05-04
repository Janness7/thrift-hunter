import pytest
from app.engines.deal_calculator import calculate_deal


def test_fire_deal():
    savings_czk, savings_pct, tier = calculate_deal(400, 1200)
    assert tier == "FIRE"
    assert savings_pct == pytest.approx(66.7, rel=0.01)
    assert savings_czk == 800.0


def test_good_deal():
    savings_czk, savings_pct, tier = calculate_deal(700, 1300)
    assert tier == "GOOD"
    assert savings_pct == pytest.approx(46.2, rel=0.01)


def test_fair_deal():
    savings_czk, savings_pct, tier = calculate_deal(900, 1200)
    assert tier == "FAIR"
    assert savings_pct == pytest.approx(25.0, rel=0.01)


def test_skip_deal_too_small():
    savings_czk, savings_pct, tier = calculate_deal(1100, 1200)
    assert tier == "SKIP"


def test_skip_no_retail():
    savings_czk, savings_pct, tier = calculate_deal(500, None)
    assert tier == "SKIP"
    assert savings_czk is None
    assert savings_pct is None


def test_skip_higher_than_retail():
    savings_czk, savings_pct, tier = calculate_deal(1300, 1200)
    assert tier == "SKIP"

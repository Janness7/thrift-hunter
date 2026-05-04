import pytest
from app.utils.brand_detector import detect_brand


def test_detects_nike():
    assert detect_brand("Nike Air Max 90 běžecké boty") == "Nike"


def test_detects_adidas():
    assert detect_brand("Adidas Originals Superstar") == "Adidas"


def test_detects_zara_case_insensitive():
    assert detect_brand("ZARA šaty letní") == "Zara"


def test_no_brand():
    result = detect_brand("Modré džíny vel. 32")
    assert result == "Neznačkové"


def test_detects_new_balance():
    assert detect_brand("New Balance 574 sneakers") == "New Balance"

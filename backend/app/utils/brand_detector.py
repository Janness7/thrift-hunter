import re

BRANDS = [
    "Nike", "Adidas", "Zara", "H&M", "Mango", "Pull&Bear", "New Balance",
    "New Yorker", "Reserved", "Stradivarius", "Bershka", "Puma", "Reebok",
    "Under Armour", "Levi's", "Lee", "Wrangler", "Calvin Klein", "Tommy Hilfiger",
    "Ralph Lauren", "Lacoste", "Hugo Boss", "Guess", "Diesel", "G-Star",
    "Jack & Jones", "Only", "Vero Moda", "Vila", "Object", "Pieces",
    "Sinsay", "House", "Cropp", "Mohito", "Orsay", "Bonprix",
    "C&A", "Lidl", "Primark", "Shein", "ASOS", "Topshop",
    "Footshop", "Converse", "Vans", "Timberland", "Dr. Martens",
    "Birkenstock", "Skechers", "Crocs", "UGG", "Columbia",
    "The North Face", "Patagonia", "Arc'teryx", "Salomon", "Asics",
    "Brooks", "Hoka", "On Running", "Balenciaga", "Gucci", "Prada",
    "Louis Vuitton", "Versace", "Armani", "Stone Island", "CP Company",
]

# lowercase lookup for fast matching
_BRAND_LOWER = {b.lower(): b for b in BRANDS}
_BRAND_PATTERN = re.compile(
    r'\b(' + '|'.join(re.escape(b) for b in sorted(BRANDS, key=len, reverse=True)) + r')\b',
    re.IGNORECASE
)


def detect_brand(title: str) -> str:
    """Extract the first matching brand from a listing title."""
    match = _BRAND_PATTERN.search(title)
    if match:
        return _BRAND_LOWER.get(match.group(1).lower(), match.group(1))
    return "Neznačkové"

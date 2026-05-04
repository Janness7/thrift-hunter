# ThriftHunter

**Real deals. No scams. Just the best secondhand prices.**

ThriftHunter scrapes Vinted CZ, PL, and SK, compares secondhand prices against real retail prices in CZK, filters suspicious listings, and surfaces genuine clothing deals ranked by biggest discount.

## Stack

- **Frontend:** Next.js 14 App Router + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion
- **Backend:** Python + FastAPI + Playwright (scraping) + Redis (cache)
- **Auth/DB:** Supabase
- **Deployment:** Vercel (frontend) + Railway (backend + Redis)

## Features

- Real savings vs retail price comparison
- Scrapes all 3 Vinted markets (CZ / PL / SK)
- Suspicious listing detection with ⚠ flags
- Deal tier badges: FIRE (>60%) / GOOD (40–60%) / FAIR (20–40%)
- Seller trust scoring
- Saved searches + watchlist (auth required)

## Setup

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
playwright install chromium
cp .env.example .env
uvicorn app.main:app --reload
```

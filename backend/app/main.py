import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.routers import health, search
from app.utils.robots import check_robots
from app.cache.redis_client import close_redis

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Check robots.txt for all markets on startup
    for market in ("CZ", "PL", "SK"):
        allowed = await check_robots(market)
        if not allowed:
            print(f"WARNING: robots.txt disallows scraping for {market}")
    yield
    await close_redis()


app = FastAPI(
    title="ThriftHunter API",
    description="Scrapes Vinted CZ/PL/SK and compares secondhand prices against retail.",
    version="1.0.0",
    lifespan=lifespan,
)

cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(search.router)

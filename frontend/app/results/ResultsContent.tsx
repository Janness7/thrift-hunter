"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SearchBar } from "@/components/search/SearchBar";
import { FilterChips, MARKET_OPTIONS, SAVINGS_OPTIONS, SORT_OPTIONS } from "@/components/search/FilterChips";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { ListingDetailModal } from "@/components/listings/ListingDetailModal";
import { searchListings } from "@/lib/api";
import { Listing, Market, SearchRequest, SortBy } from "@/lib/types";

export function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";

  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [market, setMarket] = useState("ALL");
  const [minSavings, setMinSavings] = useState("0");
  const [sortBy, setSortBy] = useState<SortBy>("savings_pct");
  const [showSuspicious, setShowSuspicious] = useState(false);
  const [total, setTotal] = useState(0);
  const [lastUpdated, setLastUpdated] = useState("");
  const [marketsStatus, setMarketsStatus] = useState<Record<string, string>>({});

  const runSearch = useCallback(async (q: string) => {
    if (!q.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const req: SearchRequest = {
        query: q,
        market: market as Market | "ALL",
        min_savings_pct: parseInt(minSavings),
        sort_by: sortBy,
        show_suspicious: showSuspicious,
      };
      const res = await searchListings(req);
      setListings(res.listings);
      setTotal(res.total);
      setLastUpdated(res.last_updated);
      setMarketsStatus(res.markets_status);
    } catch {
      setError("Nepodařilo se načíst výsledky. Zkus to znovu.");
    } finally {
      setIsLoading(false);
    }
  }, [market, minSavings, sortBy, showSuspicious]);

  useEffect(() => {
    if (query) runSearch(query);
  }, [query, runSearch]);

  const handleSearch = (newQuery: string) => {
    router.push(`/results?q=${encodeURIComponent(newQuery)}`);
  };

  return (
    <main className="max-w-[1400px] mx-auto px-4 pb-16">
      {/* Search bar */}
      <div className="mb-6">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap gap-4 mb-6 overflow-x-auto pb-1">
        <FilterChips label="Trh" options={MARKET_OPTIONS} value={market} onChange={setMarket} />
        <FilterChips label="Sleva" options={SAVINGS_OPTIONS} value={minSavings} onChange={setMinSavings} />
        <FilterChips
          label="Řadit"
          options={SORT_OPTIONS}
          value={sortBy}
          onChange={(v) => setSortBy(v as SortBy)}
        />
        <label className="flex items-center gap-2 text-[12px] font-sans text-text-secondary cursor-pointer ml-auto">
          <input
            type="checkbox"
            checked={showSuspicious}
            onChange={(e) => setShowSuspicious(e.target.checked)}
            className="w-3.5 h-3.5 accent-primary"
          />
          Zobrazit podezřelé
        </label>
      </div>

      {/* Status bar */}
      {!isLoading && listings.length > 0 && (
        <div className="flex items-center gap-3 mb-5 text-[12px] font-sans text-text-muted">
          <span>{total} výsledků pro &bdquo;{query}&ldquo;</span>
          {Object.entries(marketsStatus).map(([m, status]) => (
            <span key={m} className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${status === "ok" ? "bg-trust-high" : "bg-danger"}`} />
              {m}
            </span>
          ))}
          {lastUpdated && (
            <span>Aktualizováno {new Date(lastUpdated).toLocaleTimeString("cs-CZ")}</span>
          )}
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-[#FFF5F5] border border-[#FECACA] flex items-center justify-center mb-3 text-danger font-bold text-lg">
            !
          </div>
          <h3 className="font-syne font-semibold text-text-primary mb-1">Chyba při načítání</h3>
          <p className="font-sans text-sm text-text-secondary mb-4">{error}</p>
          <button
            onClick={() => runSearch(query)}
            className="px-4 py-2 bg-primary text-white text-sm font-syne font-semibold rounded-full hover:bg-primary-hover transition-colors"
          >
            Zkusit znovu
          </button>
        </div>
      )}

      {/* Results grid */}
      {!error && (
        <ListingGrid listings={listings} isLoading={isLoading} onCardClick={setSelectedListing} />
      )}

      {/* Detail modal */}
      <ListingDetailModal listing={selectedListing} onClose={() => setSelectedListing(null)} />
    </main>
  );
}

export type DealTier = "FIRE" | "GOOD" | "FAIR" | "SKIP";
export type Market = "CZ" | "PL" | "SK";
export type SortBy = "savings_pct" | "newest" | "price_asc";

export interface Listing {
  id: string;
  title: string;
  brand: string;
  size: string;
  image_urls: string[];
  secondhand_price: number;
  retail_price: number | null;
  savings_czk: number | null;
  savings_pct: number | null;
  deal_tier: DealTier;
  seller_rating: number;
  seller_review_count: number;
  seller_account_age_days: number | null;
  market: Market;
  vinted_url: string;
  is_suspicious: boolean;
  suspicious_reason: string | null;
  scraped_at: string;
}

export interface SearchRequest {
  query: string;
  market: Market | "ALL";
  category?: string;
  size?: string;
  gender?: string;
  min_savings_pct?: number;
  min_price?: number;
  max_price?: number;
  sort_by?: SortBy;
  show_suspicious?: boolean;
}

export interface SearchResponse {
  listings: Listing[];
  total: number;
  markets_status: Record<string, string>;
  last_updated: string;
}

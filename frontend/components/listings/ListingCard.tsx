"use client";

import Image from "next/image";
import { Listing } from "@/lib/types";
import { formatCzk } from "@/lib/utils";
import { SavingsBadge } from "./SavingsBadge";
import { TierBadge } from "./TierBadge";
import { TrustDot } from "./TrustDot";
import { MarketPill } from "./MarketPill";
import { SuspiciousFlag } from "./SuspiciousFlag";

interface ListingCardProps {
  listing: Listing;
  onClick: (listing: Listing) => void;
  style?: React.CSSProperties;
}

export function ListingCard({ listing, onClick, style }: ListingCardProps) {
  const hasImage = listing.image_urls.length > 0;
  const hasDeal = listing.savings_czk !== null && listing.savings_pct !== null;

  return (
    // Outer shell (double-bezel)
    <div
      className="
        group relative cursor-pointer
        bg-white border border-[#E5E7EB] p-1.5 rounded-2xl
        transition-all duration-300 ease-spring
        hover:-translate-y-[3px]
        hover:shadow-[0_12px_32px_-8px_rgba(26,61,46,0.15)]
        animate-fade-up
      "
      style={style}
      onClick={() => onClick(listing)}
    >
      {/* Inner core */}
      <div className="bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] rounded-[calc(1rem-6px)] overflow-hidden">
        {/* Image */}
        <div className="relative aspect-[4/3] bg-[#F3F4F6] overflow-hidden">
          {hasImage ? (
            <Image
              src={listing.image_urls[0]}
              alt={listing.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-spring group-hover:scale-[1.03]"
              unoptimized
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-text-muted text-sm font-sans">
              Bez foto
            </div>
          )}

          {/* Brand pill — top left */}
          <div className="absolute top-2.5 left-2.5">
            <span className="bg-white/90 backdrop-blur-sm text-text-primary text-[11px] font-sans font-medium px-2 py-0.5 rounded-full shadow-sm">
              {listing.brand}
            </span>
          </div>

          {/* Tier badge — top right */}
          {listing.deal_tier !== "SKIP" && (
            <div className="absolute top-2.5 right-2.5">
              <TierBadge tier={listing.deal_tier} />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="px-3 pt-3 pb-3 space-y-2">
          {/* Title */}
          <h3 className="font-syne font-semibold text-[15px] text-text-primary leading-snug line-clamp-2">
            {listing.title}
          </h3>

          {/* Brand · Size */}
          <p className="text-[11px] font-sans text-text-muted">
            {listing.brand}
            {listing.size && (
              <>
                {" "}
                <span className="text-[#D1D5DB]">·</span> {listing.size}
              </>
            )}
          </p>

          {/* Price row */}
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono font-bold text-[22px] text-text-primary leading-none">
              {formatCzk(listing.secondhand_price)}
            </span>
            {listing.retail_price && (
              <span className="font-mono text-[14px] text-text-muted line-through leading-none">
                {formatCzk(listing.retail_price)}
              </span>
            )}
          </div>

          {/* Savings badge (the hero element) */}
          {hasDeal && (
            <div className="pt-0.5">
              <SavingsBadge
                savingsCzk={listing.savings_czk!}
                savingsPct={listing.savings_pct!}
              />
            </div>
          )}

          {/* Footer metadata */}
          <div className="flex items-center gap-2.5 pt-1 flex-wrap">
            <TrustDot rating={listing.seller_rating} reviewCount={listing.seller_review_count} />
            <MarketPill market={listing.market} />
            {listing.is_suspicious && (
              <SuspiciousFlag reason={listing.suspicious_reason} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

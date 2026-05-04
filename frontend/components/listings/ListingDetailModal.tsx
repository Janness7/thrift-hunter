"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, Star } from "lucide-react";
import { Listing } from "@/lib/types";
import { formatCzk } from "@/lib/utils";
import { TierBadge } from "./TierBadge";
import { MarketPill } from "./MarketPill";
import { SavingsBadge } from "./SavingsBadge";
import { SuspiciousFlag } from "./SuspiciousFlag";

interface ListingDetailModalProps {
  listing: Listing | null;
  onClose: () => void;
}

export function ListingDetailModal({ listing, onClose }: ListingDetailModalProps) {
  useEffect(() => {
    if (!listing) return;
    const handleKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [listing, onClose]);

  if (!listing) return null;

  const hasDeal = listing.savings_czk !== null && listing.savings_pct !== null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.25)] max-h-[90dvh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center hover:bg-[#E5E7EB] transition-colors"
          aria-label="Zavřít"
        >
          <X size={16} strokeWidth={2} />
        </button>

        {/* Image */}
        <div className="relative aspect-[4/3] bg-[#F3F4F6]">
          {listing.image_urls[0] ? (
            <Image
              src={listing.image_urls[0]}
              alt={listing.title}
              fill
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-text-muted text-sm">
              Bez foto
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-syne font-bold text-lg text-text-primary leading-snug">
                {listing.title}
              </h2>
              <p className="text-sm font-sans text-text-secondary mt-0.5">
                {listing.brand}
                {listing.size && <> · {listing.size}</>}
              </p>
            </div>
            <div className="flex-shrink-0">
              <TierBadge tier={listing.deal_tier} />
            </div>
          </div>

          {/* Price comparison */}
          <div className="bg-[#F8F8F6] rounded-xl p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-sans text-text-secondary">Secondhand cena</span>
              <span className="font-mono font-bold text-xl text-text-primary">
                {formatCzk(listing.secondhand_price)}
              </span>
            </div>
            {listing.retail_price && (
              <div className="flex justify-between items-center">
                <span className="text-sm font-sans text-text-secondary">Maloobchodní cena</span>
                <span className="font-mono text-sm text-text-muted line-through">
                  {formatCzk(listing.retail_price)}
                </span>
              </div>
            )}
            {hasDeal && (
              <div className="pt-2 border-t border-[#E5E7EB]">
                <SavingsBadge
                  savingsCzk={listing.savings_czk!}
                  savingsPct={listing.savings_pct!}
                />
              </div>
            )}
          </div>

          {/* Seller info */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-sm font-sans text-text-secondary">
              <Star size={13} className="text-[#F59E0B]" fill="#F59E0B" />
              <span className="font-medium text-text-primary">{listing.seller_rating.toFixed(1)}</span>
              <span>({listing.seller_review_count} hodnocení)</span>
            </div>
            <MarketPill market={listing.market} />
            {listing.is_suspicious && (
              <SuspiciousFlag reason={listing.suspicious_reason} />
            )}
          </div>

          {/* Suspicious detail */}
          {listing.is_suspicious && listing.suspicious_reason && (
            <div className="bg-[#FFF5F5] border border-[#FECACA] rounded-xl p-3">
              <p className="text-sm font-sans text-danger">
                <strong>Proč je tento inzerát označen:</strong> {listing.suspicious_reason}
              </p>
            </div>
          )}

          {/* CTA */}
          <a
            href={listing.vinted_url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center justify-center gap-2 w-full
              bg-primary text-white font-syne font-semibold text-sm
              py-3.5 px-5 rounded-full
              hover:bg-primary-hover
              transition-colors duration-200 ease-spring
              active:scale-[0.98]
            "
          >
            Otevřít na Vinted
            <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
              <ExternalLink size={12} strokeWidth={2} />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

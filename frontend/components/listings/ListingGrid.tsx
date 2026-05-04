"use client";

import { Listing } from "@/lib/types";
import { ListingCard } from "./ListingCard";
import { ListingCardSkeleton } from "./ListingCardSkeleton";

interface ListingGridProps {
  listings: Listing[];
  isLoading: boolean;
  onCardClick: (listing: Listing) => void;
}

export function ListingGrid({ listings, isLoading, onCardClick }: ListingGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
        {Array.from({ length: 12 }).map((_, i) => (
          <ListingCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-4">
          <span className="text-2xl">🔍</span>
        </div>
        <h3 className="font-syne font-semibold text-lg text-text-primary mb-2">
          Žádné výsledky
        </h3>
        <p className="font-sans text-sm text-text-secondary max-w-xs">
          Zkus jiný výraz nebo rozšiř filtry. Trhy se obnovují každých 5 minut.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
      {listings.map((listing, index) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onClick={onCardClick}
          style={{ animationDelay: `${index * 50}ms` }}
        />
      ))}
    </div>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="bg-white border border-[#E5E7EB] p-1.5 rounded-2xl">
      <div className="bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] rounded-[calc(1rem-6px)] overflow-hidden">
        {/* Image skeleton */}
        <div className="aspect-[4/3] shimmer" />

        {/* Content skeleton */}
        <div className="px-3 pt-3 pb-3 space-y-3">
          <div className="shimmer h-4 rounded w-4/5" />
          <div className="shimmer h-3 rounded w-1/3" />
          <div className="flex items-baseline gap-2">
            <div className="shimmer h-6 rounded w-20" />
            <div className="shimmer h-4 rounded w-14" />
          </div>
          <div className="shimmer h-7 rounded-full w-40" />
          <div className="flex gap-2 pt-1">
            <div className="shimmer h-3 rounded-full w-8" />
            <div className="shimmer h-3 rounded-full w-10" />
          </div>
        </div>
      </div>
    </div>
  );
}

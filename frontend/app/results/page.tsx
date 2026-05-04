import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ResultsContent } from "./ResultsContent";
import { ListingCardSkeleton } from "@/components/listings/ListingCardSkeleton";

function ResultsFallback() {
  return (
    <main className="max-w-[1400px] mx-auto px-4 pb-16">
      <div className="mb-6 h-14 bg-white border border-[#E5E7EB] rounded-full shimmer" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
        {Array.from({ length: 8 }).map((_, i) => <ListingCardSkeleton key={i} />)}
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <div className="relative z-10 min-h-[100dvh]">
      <Navbar />
      <Suspense fallback={<ResultsFallback />}>
        <ResultsContent />
      </Suspense>
    </div>
  );
}

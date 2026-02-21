import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/search-results";

export const metadata: Metadata = {
  title: "Doktor Ara",
  description: "İstanbul'da dermatolog ve uzman doktor arayın. Uzmanlık, ilçe ve müsaitlik bazlı filtreleyin.",
};

function SearchResultsFallback() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-12 rounded-lg bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-48 rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}

export default function AraPage() {
  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold">Doktor Ara</h1>
      <Suspense fallback={<SearchResultsFallback />}>
        <SearchResults />
      </Suspense>
    </div>
  );
}

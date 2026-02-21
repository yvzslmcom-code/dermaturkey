import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/search-results";
import { turkeyProvinces, provinceToSlug, slugToProvince } from "@/lib/data/turkey";

interface Props {
  params: Promise<{ il: string }>;
}

export async function generateStaticParams() {
  return turkeyProvinces.map((p) => ({ il: provinceToSlug(p) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { il } = await params;
  const province = slugToProvince(il) ?? il;
  return {
    title: `${province} Dermatolog — Dermatoloji Uzmanları`,
    description: `${province} ilinde dermatolog ve cilt hastalıkları uzmanı ara. Doğrulanmış yorumlar, randevu al.`,
    openGraph: {
      title: `${province} Dermatolog | DermaTurkey`,
      description: `${province} dermatoloji uzmanları, randevu ve iletişim.`,
    },
  };
}

function SearchFallback() {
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

export default async function DermatolojiIlPage({ params }: Props) {
  const { il } = await params;
  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        {(slugToProvince(il) ?? il)} Dermatolog
      </h1>
      <Suspense fallback={<SearchFallback />}>
        <SearchResults initialIl={il} />
      </Suspense>
    </div>
  );
}

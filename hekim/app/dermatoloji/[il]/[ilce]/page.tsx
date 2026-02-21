import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/search-results";
import { turkeyData, turkeyProvinces, provinceToSlug, districtToSlug, slugToProvince, slugToDistrict } from "@/lib/data/turkey";

interface Props {
  params: Promise<{ il: string; ilce: string }>;
}

export async function generateStaticParams() {
  const params: { il: string; ilce: string }[] = [];
  for (const province of turkeyProvinces) {
    const ilSlug = provinceToSlug(province);
    const districts = turkeyData[province] ?? [];
    for (const district of districts) {
      params.push({ il: ilSlug, ilce: districtToSlug(district) });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { il, ilce } = await params;
  const province = slugToProvince(il) ?? il;
  const district = slugToDistrict(il, ilce) ?? ilce;
  return {
    title: `${district}, ${province} Dermatolog — Dermatoloji Uzmanları`,
    description: `${district} (${province}) dermatolog ve cilt hastalıkları uzmanı ara. Doğrulanmış yorumlar, randevu al.`,
    openGraph: {
      title: `${district} Dermatolog | ${province} | DermaTurkey`,
      description: `${district} (${province}) dermatoloji uzmanları, randevu ve iletişim.`,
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

export default async function DermatolojiIlcePage({ params }: Props) {
  const { il, ilce } = await params;
  const province = slugToProvince(il) ?? il;
  const districtName = slugToDistrict(il, ilce) ?? ilce;
  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        {districtName}, {province} Dermatolog
      </h1>
      <Suspense fallback={<SearchFallback />}>
        <SearchResults initialIl={il} initialIlce={ilce} />
      </Suspense>
    </div>
  );
}

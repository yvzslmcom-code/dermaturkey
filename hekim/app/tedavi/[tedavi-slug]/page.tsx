import type { Metadata } from "next";
import Link from "next/link";
import { DoctorList } from "@/components/doctors/doctor-list";
import { MOCK_DOCTORS } from "@/lib/data/mock-doctors";

interface Props {
  params: Promise<{ "tedavi-slug": string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { "tedavi-slug": tedaviSlug } = await params;
  const tedaviAdi = tedaviSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: `${tedaviAdi} — Uzman Doktorlar`,
    description: `${tedaviAdi} için en iyi uzman doktorları bulun. Doğrulanmış profiller, hasta yorumları ve online randevu.`,
  };
}

const SEO_CITIES = [
  { slug: "istanbul", name: "İstanbul" },
  { slug: "ankara", name: "Ankara" },
  { slug: "izmir", name: "İzmir" },
];

export default async function TedaviPage({ params }: Props) {
  const { "tedavi-slug": tedaviSlug } = await params;
  const tedaviAdi = tedaviSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold">{tedaviAdi}</h1>
      <p className="mb-6 text-muted-foreground">
        {tedaviAdi} alanında hizmet veren uzman doktorları bulun. İl seçerek listeleyebilirsiniz.
      </p>
      <div className="mb-8 flex flex-wrap gap-2">
        {SEO_CITIES.map((c) => (
          <Link
            key={c.slug}
            href={`/tedavi/${tedaviSlug}/${c.slug}`}
            className="rounded-md border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            {tedaviAdi} {c.name}
          </Link>
        ))}
      </div>
      <h2 className="mb-4 text-lg font-semibold">Uzman doktorlar</h2>
      <DoctorList doctors={MOCK_DOCTORS.slice(0, 9)} emptyMessage="Bu tedavi için henüz doktor kaydı yok." />
    </div>
  );
}

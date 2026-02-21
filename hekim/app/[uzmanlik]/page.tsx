import type { Metadata } from "next";
import Link from "next/link";
import { DoctorList } from "@/components/doctors/doctor-list";
import { MOCK_DOCTORS } from "@/lib/data/mock-doctors";

interface Props {
  params: Promise<{ uzmanlik: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uzmanlik } = await params;
  const uzmanlikAdi = uzmanlik.charAt(0).toUpperCase() + uzmanlik.slice(1);
  return {
    title: `${uzmanlikAdi} Uzmanları`,
    description: `Türkiye'nin dört bir yanındaki ${uzmanlikAdi.toLowerCase()} uzmanlarını bulun ve randevu alın.`,
  };
}

const SEO_CITIES = [
  { slug: "istanbul", name: "İstanbul" },
  { slug: "ankara", name: "Ankara" },
  { slug: "izmir", name: "İzmir" },
];

export default async function UzmanlikPage({ params }: Props) {
  const { uzmanlik } = await params;

  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold capitalize">{uzmanlik} Uzmanları</h1>
      <p className="mb-6 text-muted-foreground">
        İl seçerek {uzmanlik} uzmanlarını listeleyebilir ve randevu alabilirsiniz.
      </p>
      <div className="mb-8 flex flex-wrap gap-2">
        {SEO_CITIES.map((c) => (
          <Link
            key={c.slug}
            href={`/${uzmanlik}/${c.slug}`}
            className="rounded-md border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            {c.name} {uzmanlik}
          </Link>
        ))}
      </div>
      <h2 className="mb-4 text-lg font-semibold">Tüm doktorlar (özet)</h2>
      <DoctorList doctors={MOCK_DOCTORS.slice(0, 12)} emptyMessage="Henüz doktor kaydı yok." />
    </div>
  );
}

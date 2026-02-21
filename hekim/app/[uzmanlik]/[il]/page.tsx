import type { Metadata } from "next";
import { DoctorList } from "@/components/doctors/doctor-list";
import { MOCK_DOCTORS } from "@/lib/data/mock-doctors";
import { citySlugMatches } from "@/lib/utils";

interface Props {
  params: Promise<{ uzmanlik: string; il: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uzmanlik, il } = await params;
  const uzmanlikAdi = uzmanlik.charAt(0).toUpperCase() + uzmanlik.slice(1);
  const ilAdi = il.charAt(0).toUpperCase() + il.slice(1);
  return {
    title: `${ilAdi} ${uzmanlikAdi} Uzmanları`,
    description: `${ilAdi}'daki en iyi ${uzmanlikAdi.toLowerCase()} uzmanlarını bulun. Güvenilir doktorlar, doğrulanmış yorumlar ve kolay randevu.`,
  };
}

export default async function UzmanlikIlPage({ params }: Props) {
  const { uzmanlik, il } = await params;
  const doctors = MOCK_DOCTORS.filter((d) => citySlugMatches(d.primaryCity, il));

  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold capitalize">
        {il} {uzmanlik} Uzmanları
      </h1>
      <DoctorList doctors={doctors} />
    </div>
  );
}

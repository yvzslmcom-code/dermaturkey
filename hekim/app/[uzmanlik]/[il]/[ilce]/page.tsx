import type { Metadata } from "next";
import { DoctorList } from "@/components/doctors/doctor-list";
import { MOCK_DOCTORS } from "@/lib/data/mock-doctors";
import { citySlugMatches, toSlug } from "@/lib/utils";

interface Props {
  params: Promise<{ uzmanlik: string; il: string; ilce: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uzmanlik, il, ilce } = await params;
  const uzmanlikAdi = uzmanlik.charAt(0).toUpperCase() + uzmanlik.slice(1);
  const ilAdi = il.charAt(0).toUpperCase() + il.slice(1);
  const ilceAdi = ilce.charAt(0).toUpperCase() + ilce.slice(1);
  return {
    title: `${ilceAdi} ${uzmanlikAdi} Uzmanları | ${ilAdi}`,
    description: `${ilceAdi}, ${ilAdi}'daki ${uzmanlikAdi.toLowerCase()} uzmanlarını bulun. Doğrulanmış profiller ve kolay online randevu.`,
  };
}

export default async function UzmanlikIlIlcePage({ params }: Props) {
  const { uzmanlik, il, ilce } = await params;
  const doctors = MOCK_DOCTORS.filter(
    (d) => citySlugMatches(d.primaryCity, il) && toSlug(d.primaryDistrict) === ilce
  );

  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold capitalize">
        {ilce}/{il} {uzmanlik} Uzmanları
      </h1>
      <DoctorList doctors={doctors} />
    </div>
  );
}

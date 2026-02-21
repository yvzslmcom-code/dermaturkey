import type { Metadata } from "next";
import { DoctorList } from "@/components/doctors/doctor-list";
import { MOCK_DOCTORS } from "@/lib/data/mock-doctors";
import { citySlugMatches } from "@/lib/utils";

interface Props {
  params: Promise<{ "tedavi-slug": string; il: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { "tedavi-slug": tedaviSlug, il } = await params;
  const tedaviAdi = tedaviSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const ilAdi = il.charAt(0).toUpperCase() + il.slice(1);
  return {
    title: `${tedaviAdi} ${ilAdi} — Uzman Doktorlar`,
    description: `${ilAdi}'da ${tedaviAdi.toLowerCase()} yapan uzman doktorları bulun. Güvenilir profiller ve kolay randevu.`,
  };
}

export default async function TedaviIlPage({ params }: Props) {
  const { "tedavi-slug": tedaviSlug, il } = await params;
  const tedaviAdi = tedaviSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const ilAdi = il.charAt(0).toUpperCase() + il.slice(1);
  const doctors = MOCK_DOCTORS.filter((d) => citySlugMatches(d.primaryCity, il));

  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold">
        {ilAdi}&apos;da {tedaviAdi}
      </h1>
      <p className="mb-6 text-muted-foreground">
        Aşağıda {ilAdi} içinde {tedaviAdi.toLowerCase()} alanında hizmet veren uzman doktorları bulabilirsiniz.
      </p>
      <DoctorList doctors={doctors} />
    </div>
  );
}

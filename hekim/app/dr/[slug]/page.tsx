import type { Metadata } from "next";
import { DoctorProfileClient } from "@/components/doctors/doctor-profile-client";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doctorName = slug
    .replace(/^[a-zğüşıöç]+-dermatolog-/, "")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: `${doctorName} — Doktor Profili`,
    description: `${doctorName} profili, yorumlar ve online randevu. DermaTurkey.`,
    openGraph: {
      title: `${doctorName} | DermaTurkey`,
      description: `${doctorName} — Dermatoloji. Doğrulanmış yorumlar, randevu al.`,
    },
  };
}

export default async function DoktorProfilPage({ params }: Props) {
  const { slug } = await params;
  return (
    <>
      <DoctorProfileClient slug={slug} />
    </>
  );
}

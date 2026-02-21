import type { Metadata } from "next";
import { RandevuPageContent } from "@/components/appointments/randevu-page-content";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const name = slug
    .replace(/^[a-zğüşıöç]+-dermatolog-/, "")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: `Randevu Al — ${name}`,
    description: `${name} ile online veya yüz yüze randevu alın. DermaTurkey.`,
    robots: { index: false },
  };
}

export default async function RandevuPage({ params }: Props) {
  const { slug } = await params;
  return <RandevuPageContent slug={slug} />;
}

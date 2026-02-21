import type { Metadata } from "next";
import type { Doctor, Treatment, Specialty } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://hekimbul.com";

export function buildDoctorMetadata(doctor: Doctor & { id: string }): Metadata {
  const titleStr = `${doctor.title === "uzm_dr" ? "Uzm. Dr." : "Dr."} ${doctor.name} — ${doctor.specialtyName}`;
  const descStr = `${doctor.primaryDistrict}, ${doctor.primaryCity}'da ${doctor.specialtyName} uzmanı. ${doctor.reviewCount} doğrulanmış yorum, ${doctor.averageRating.toFixed(1)} puan. Online randevu alın.`;

  return {
    title: titleStr,
    description: descStr,
    openGraph: {
      title: titleStr,
      description: descStr,
      url: `${BASE_URL}/dr/${doctor.slug}`,
      type: "profile",
    },
    alternates: {
      canonical: `${BASE_URL}/dr/${doctor.slug}`,
    },
  };
}

export function buildSpecialtyIlMetadata(
  specialty: Specialty,
  il: string
): Metadata {
  const ilAdi = il.charAt(0).toUpperCase() + il.slice(1);
  const title = `${ilAdi} ${specialty.name} Uzmanları`;
  const description = `${ilAdi}'daki en iyi ${specialty.name.toLowerCase()} uzmanlarını bulun. Güvenilir doktorlar, doğrulanmış yorumlar ve kolay randevu.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${specialty.slug}/${il}`,
    },
    alternates: {
      canonical: `${BASE_URL}/${specialty.slug}/${il}`,
    },
  };
}

export function buildTreatmentIlMetadata(
  treatment: Treatment,
  il: string
): Metadata {
  const ilAdi = il.charAt(0).toUpperCase() + il.slice(1);
  const title = `${treatment.name} ${ilAdi} — Uzman Doktorlar`;
  const description = `${ilAdi}'da ${treatment.name.toLowerCase()} yapan uzman doktorları bulun. Doğrulanmış profiller ve online randevu.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/tedavi/${treatment.slug}/${il}`,
    },
    alternates: {
      canonical: `${BASE_URL}/tedavi/${treatment.slug}/${il}`,
    },
  };
}

export function buildDoctorJsonLd(doctor: Doctor & { id: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    medicalSpecialty: doctor.specialtyName,
    address: {
      "@type": "PostalAddress",
      addressLocality: doctor.primaryCity,
      addressRegion: doctor.primaryDistrict,
      addressCountry: "TR",
    },
    aggregateRating:
      doctor.reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: doctor.averageRating.toFixed(1),
            reviewCount: doctor.reviewCount,
            bestRating: "5",
            worstRating: "1",
          }
        : undefined,
    availableService: doctor.treatments.map((t) => ({
      "@type": "MedicalProcedure",
      name: t,
    })),
    url: `${BASE_URL}/dr/${doctor.slug}`,
  };
}

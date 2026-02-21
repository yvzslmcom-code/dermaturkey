import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://hekimbul.com";

// Faz 1 — statik SEO sayfaları
const SEO_PAGES = [
  "/dermatoloji/istanbul",
  "/dermatoloji/istanbul/kadikoy",
  "/dermatoloji/istanbul/besiktas",
  "/dermatoloji/istanbul/sisli",
  "/dermatoloji/istanbul/uskudar",
  "/dermatoloji/istanbul/bakirkoy",
  "/tedavi/akne-tedavisi/istanbul",
  "/tedavi/cilt-lekesi-tedavisi/istanbul",
  "/tedavi/sac-dokulmesi/istanbul",
  "/tedavi/botoks/istanbul",
  "/tedavi/lazer-epilasyon/istanbul",
  "/tedavi/prp-tedavisi/istanbul",
  "/tedavi/sedef-hastaligi/istanbul",
  "/tedavi/egzama-tedavisi/istanbul",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // TODO: Firestore'dan aktif doktor slugları çek
  const doctorUrls: MetadataRoute.Sitemap = [];

  const staticUrls: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/ara`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/hakkimizda`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    ...SEO_PAGES.map((path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  return [...staticUrls, ...doctorUrls];
}

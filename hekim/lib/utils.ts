import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Türkçe karakterleri slug formatına çevirir (doküman: il-uzmanlik-ad-soyisim). */
export function toSlug(str: string): string {
  return str
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/\s+/g, "-")
    .trim()
}

/** Doktor slug'ı için: İ→i, Ş→s, Ğ→g, Ü→u, Ö→o, Ç→c, ı→i (URL'de Türkçe İ encoding hatasını önler). */
export function slugify(text: string): string {
  const turkishMap: Record<string, string> = {
    İ: "i",
    I: "i",
    ı: "i",
    Ş: "s",
    ş: "s",
    Ğ: "g",
    ğ: "g",
    Ü: "u",
    ü: "u",
    Ö: "o",
    ö: "o",
    Ç: "c",
    ç: "c",
  }
  return text
    .split("")
    .map((char) => turkishMap[char] ?? char)
    .join("")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
}

/** Şehir adının URL slug'ı ile eşleşip eşleşmediğini kontrol eder (İstanbul ↔ istanbul). */
export function citySlugMatches(cityName: string, slug: string): boolean {
  return cityName.toLocaleLowerCase("tr") === slug.toLowerCase()
}

/** Firestore undefined kabul etmez; yazmadan önce objedeki undefined alanları kaldırır. */
export function removeUndefined(obj: Record<string, any>): Record<string, any> {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, v]) => v !== undefined)
  )
}

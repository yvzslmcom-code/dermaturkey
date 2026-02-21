import Link from "next/link";

const POPULAR_TREATMENTS = [
  { label: "Akne Tedavisi", slug: "akne-tedavisi", emoji: "🔴" },
  { label: "Cilt Lekesi", slug: "cilt-lekesi-tedavisi", emoji: "⚪" },
  { label: "Saç Dökülmesi", slug: "sac-dokulmesi", emoji: "💇" },
  { label: "Botoks", slug: "botoks", emoji: "✨" },
  { label: "Lazer Epilasyon", slug: "lazer-epilasyon", emoji: "⚡" },
  { label: "PRP Tedavisi", slug: "prp-tedavisi", emoji: "💉" },
  { label: "Sedef Hastalığı", slug: "sedef-hastaligi", emoji: "🩺" },
  { label: "Egzama", slug: "egzama-tedavisi", emoji: "🌿" },
];

export function PopularTreatments() {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-6">Popüler Aramalar</h2>
        <div className="flex flex-wrap gap-3">
          {POPULAR_TREATMENTS.map((t) => (
            <Link
              key={t.slug}
              href={`/tedavi/${t.slug}/istanbul`}
              className="flex items-center gap-2 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors"
            >
              <span>{t.emoji}</span>
              {t.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

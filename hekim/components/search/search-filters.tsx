"use client";

// SearchFilters — Doktor listesi filtre paneli
// MVP filtreleri: Konum, Uzmanlık, Tedavi, Cinsiyet, Müsaitlik, Puan, Ücret

export function SearchFilters() {
  return (
    <aside className="w-64 flex-shrink-0">
      <div className="bg-white border rounded-xl p-4 space-y-6">
        <h3 className="font-semibold text-gray-900">Filtrele</h3>
        {/* TODO: Konum filtresi (İl → İlçe) */}
        {/* TODO: Uzmanlık filtresi */}
        {/* TODO: Tedavi/Hastalık filtresi */}
        {/* TODO: Cinsiyet (Kadın/Erkek/Farketmez) */}
        {/* TODO: Müsaitlik (Bugün/Bu hafta/Online) */}
        {/* TODO: Puan (4+ / 4.5+ / 5) */}
        {/* TODO: Ücret slider */}
        <p className="text-sm text-gray-400 italic">Filtreler yükleniyor...</p>
      </div>
    </aside>
  );
}

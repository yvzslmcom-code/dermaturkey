"use client";

// HeroSearch — ana sayfa arama kutusu
// Autocomplete: tedavi, uzmanlık, doktor adı
// Lokasyon seçici: İl (başlangıç: İstanbul)
export function HeroSearch() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white py-20 px-4">
      <div className="container mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Sağlığınız için doğru doktoru bulun
        </h1>
        <p className="text-lg text-gray-500 mb-8">
          Akne, cilt lekesi, botoks ve daha fazlası için güvenilir dermatoloji uzmanları
        </p>
        {/* TODO: SearchBar + CitySelector bileşenleri */}
        <div className="bg-white rounded-2xl shadow-lg p-4 flex gap-3">
          <div className="flex-1 border rounded-xl px-4 py-3 text-left text-gray-400">
            Ne arıyorsunuz? (örn: akne, leke, botoks...)
          </div>
          <div className="border rounded-xl px-4 py-3 text-gray-400">
            📍 İstanbul
          </div>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
            Ara
          </button>
        </div>
      </div>
    </section>
  );
}

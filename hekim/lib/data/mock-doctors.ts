import type { DoctorCardData } from "@/components/doctors/doctor-card";

type SubscriptionTier = "free" | "premium" | "elite";

export interface MockDoctor extends DoctorCardData {
  specialtyId: string;
  bio?: string;
  imageUrl: string;
  subscriptionTier: SubscriptionTier;
}

const CITIES_DISTRICTS: [string, string][] = [
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["İstanbul", "Kadıköy"],
  ["İstanbul", "Beşiktaş"],
  ["İstanbul", "Şişli"],
  ["Ankara", "Çankaya"],
  ["Ankara", "Çankaya"],
  ["Ankara", "Çankaya"],
  ["Ankara", "Ümitköy"],
  ["Ankara", "Ümitköy"],
  ["Ankara", "Ümitköy"],
  ["Ankara", "Çankaya"],
  ["Ankara", "Ümitköy"],
  ["Ankara", "Çankaya"],
  ["Ankara", "Ümitköy"],
  ["Ankara", "Çankaya"],
  ["Ankara", "Ümitköy"],
  ["Ankara", "Çankaya"],
  ["Ankara", "Ümitköy"],
  ["Ankara", "Çankaya"],
  ["İzmir", "Konak"],
  ["İzmir", "Konak"],
  ["İzmir", "Konak"],
  ["İzmir", "Karşıyaka"],
  ["İzmir", "Karşıyaka"],
  ["İzmir", "Karşıyaka"],
  ["İzmir", "Konak"],
  ["İzmir", "Karşıyaka"],
  ["İzmir", "Konak"],
  ["İzmir", "Karşıyaka"],
  ["İzmir", "Konak"],
  ["İzmir", "Karşıyaka"],
  ["İzmir", "Konak"],
  ["İzmir", "Karşıyaka"],
  ["İzmir", "Konak"],
  ["İzmir", "Karşıyaka"],
];

const NAMES: [string, string][] = [
  ["Ayşe", "Kaya"],
  ["Mehmet", "Yılmaz"],
  ["Fatma", "Demir"],
  ["Ali", "Özkan"],
  ["Zeynep", "Arslan"],
  ["Can", "Polat"],
  ["Elif", "Şahin"],
  ["Burak", "Kılıç"],
  ["Merve", "Aydın"],
  ["Emre", "Çelik"],
  ["Selin", "Koç"],
  ["Barış", "Yıldız"],
  ["Özge", "Özdemir"],
  ["Onur", "Aksoy"],
  ["Deniz", "Kurt"],
  ["Serkan", "Güneş"],
  ["Ceren", "Öztürk"],
  ["Volkan", "Doğan"],
  ["Burcu", "Erdoğan"],
  ["Tolga", "Arslan"],
  ["Esra", "Koçak"],
  ["Murat", "Kaya"],
  ["Seda", "Yılmaz"],
  ["Hakan", "Demir"],
  ["Pınar", "Ateş"],
  ["Oğuz", "Karahan"],
  ["Aslı", "Çetin"],
  ["Kerem", "Öz"],
  ["Gamze", "Yalçın"],
  ["Berk", "Şen"],
  ["Derya", "Acar"],
  ["Efe", "Korkmaz"],
  ["İpek", "Bayrak"],
  ["Cem", "Önder"],
  ["Tuğçe", "Güler"],
  ["Bora", "Aktaş"],
  ["Melis", "Kılıç"],
  ["Doruk", "Eren"],
  ["Gizem", "Taş"],
  ["Alp", "Sarı"],
  ["Bengi", "Özkan"],
  ["Eren", "Yavuz"],
  ["Nazlı", "Demirci"],
  ["Kaan", "Koç"],
  ["Lara", "Arslan"],
  ["Utku", "Güngör"],
  ["Defne", "Öztürk"],
  ["Arda", "Polat"],
  ["Ece", "Şahin"],
  ["Mert", "Aydın"],
  ["Selin", "Akın"],
  ["Yiğit", "Çelik"],
  ["İrem", "Koç"],
  ["Batu", "Yıldız"],
  ["Özlem", "Özdemir"],
  ["Kıvanç", "Aksoy"],
  ["Dila", "Kurt"],
  ["Emre", "Güneş"],
  ["Ayça", "Öztürk"],
  ["Baran", "Doğan"],
];

const BIO_KEYWORDS: string[] = [
  "Akne tedavisi ve iz tedavisi konusunda deneyimli.",
  "Lazer epilasyon ve cilt gençleştirme uygulamaları.",
  "Botoks ve dolgu uygulamaları, estetik dermatoloji.",
  "PRP tedavisi ve saç dökülmesi alanında uzman.",
  "Cilt lekesi tedavisi, lazer ve kimyasal peeling.",
  "Akne, rozasea ve cilt hastalıkları tedavisi.",
  "Lazer leke tedavisi ve cilt bakımı.",
  "Botoks, dolgu ve mezoterapi uygulamaları.",
  "Saç dökülmesi, PRP ve kök hücre tedavileri.",
  "Sedef ve egzama tedavisi, biyolojik ajanlar.",
  "Akne izi, skar tedavisi ve lazer.",
  "Lazer epilasyon, IPL ve kalıcı epilasyon.",
  "Cilt kanseri taraması ve cerrahi dermatoloji.",
  "Pediatrik dermatoloji, çocuk cilt hastalıkları.",
  "Tırnak hastalıkları ve mantar tedavisi.",
  "Saç hastalıkları, saç ekimi sonrası bakım.",
  "Akne, hormonal cilt problemleri.",
  "Lazer ve ışık tedavileri, rejeneratif tedaviler.",
  "Botoks, kırışıklık ve mimik tedavisi.",
  "Cilt lekesi, melasma ve güneş hasarı.",
  "PRP, kök hücre ve anti-aging uygulamaları.",
  "Egzama, alerjik dermatit tedavisi.",
  "Sedef hastalığı ve immünoterapi.",
  "Akne, sivilce izi ve skar tedavisi.",
  "Lazer epilasyon, istenmeyen tüy tedavisi.",
  "Botoks, hiperhidroz (aşırı terleme) tedavisi.",
  "Cilt lekesi, lentigo ve pigmentasyon.",
  "Saç dökülmesi, androgenetik alopesi.",
  "Dermatoskopi, ben takibi ve cilt kanseri.",
  "Akne, rosacea ve hassas cilt tedavisi.",
  "Lazer tedavileri, fraksiyonel lazer.",
  "Filler, dudak ve yüz dolgusu.",
  "PRP, cilt gençleştirme ve yara iyileşmesi.",
  "Cilt lekesi, kimyasal peeling.",
  "Saç ekimi, FUE ve PRP kombinasyonu.",
  "Çocuk dermatolojisi, atopik dermatit.",
  "Tırnak mantarı, onikomikoz tedavisi.",
  "Akne, hormonal tedavi ve iz tedavisi.",
  "Lazer epilasyon, lazer leke tedavisi.",
  "Botoks, masseter ve bruksizm tedavisi.",
  "Cilt kanseri, melanom cerrahisi.",
  "Sedef, plak psoriazis tedavisi.",
  "Saç dökülmesi, kadın tipi saç kaybı.",
  "Akne, komedon ve kistik akne.",
  "Lazer, ND:YAG ve IPL uygulamaları.",
  "Cilt lekesi, postinflamatuar hiperpigmentasyon.",
  "Botoks, göz çevresi kırışıklık.",
  "PRP, yüz gençleştirme ve cilt kalitesi.",
  "Egzama, kontakt dermatit.",
  "Dermatoloji, genel cilt hastalıkları.",
  "Akne, antibiyotik ve retinoid tedavisi.",
  "Lazer epilasyon, bikini ve yüz.",
  "Cilt lekesi, C vitamini ve retinoid.",
  "Saç dökülmesi, vitamin ve PRP.",
  "Botoks, alın ve kaş kaldırma.",
  "Sedef, scalp psoriazis.",
  "Tırnak, mantar ve deformite.",
  ["Akne", "Lazer", "Botoks"].join(", ") + " alanında deneyim.",
  ["Cilt lekesi", "PRP", "Filler"].join(", ") + " uygulamaları.",
  ["Saç dökülmesi", "Lazer", "Egzama"].join(", ") + " tedavisi.",
];

/** Doküman: slug formatı "istanbul-dermatolog-ayse-kaya" (il-uzmanlik-ad-soyisim) */
function slugify(name: string, city: string): string {
  const ilSlug = city
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/\s+/g, "-");
  const nameSlug = name
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/\s+/g, "-");
  return `${ilSlug}-dermatolog-${nameSlug}`;
}

function ratingForIndex(i: number): number {
  const ratings = [4.0, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0];
  return ratings[(i * 7 + 13) % ratings.length]!;
}

function reviewCountForIndex(i: number): number {
  return ((i * 17 + 5) % 196) + 5;
}

function buildMockDoctors(): MockDoctor[] {
  const doctors: MockDoctor[] = [];
  for (let i = 0; i < 60; i++) {
    const [city, district] = CITIES_DISTRICTS[i]!;
    const [firstName, lastName] = NAMES[i]!;
    const fullName = `${firstName} ${lastName}`;
    const id = String(i + 1);
    const tier: SubscriptionTier =
      i < 6 ? "elite" : i < 18 ? "premium" : "free";
    const slug = slugify(fullName, city);
    doctors.push({
      id,
      slug,
      name: fullName,
      title: "Uzm. Dr.",
      specialtyId: "dermatoloji",
      specialtyName: "Dermatoloji",
      primaryCity: city,
      primaryDistrict: district,
      averageRating: ratingForIndex(i),
      reviewCount: reviewCountForIndex(i),
      consultationFee: 800 + ((i * 11) % 1200),
      isFounder: i < 3,
      imageUrl: `https://i.pravatar.cc/150?u=${id}`,
      subscriptionTier: tier,
      bio: BIO_KEYWORDS[i % BIO_KEYWORDS.length],
    });
  }
  return doctors;
}

const FEMALE_FIRST_NAMES = new Set([
  "Ayşe","Fatma","Zeynep","Elif","Merve","Selin","Özge","Ceren","Burcu","Esra",
  "Seda","Pınar","Aslı","Gamze","Melis","Gizem","Nazlı","Lara","Defne","Ece",
  "İpek","Tuğçe","Bengi","Dila","Ayça","Özlem","İrem",
]);

const TREATMENT_SETS: string[][] = [
  ["Akne Tedavisi","Lazer Leke","Botoks"],
  ["Cilt Lekesi","PRP","Kimyasal Peeling"],
  ["Saç Dökülmesi","PRP","Mezoterapi"],
  ["Botoks","Dolgu","Lazer Epilasyon"],
  ["Lazer Epilasyon","IPL","Akne Tedavisi"],
  ["Sedef Hastalığı","Egzama","Cilt Hastalıkları"],
  ["Egzama","Alerjik Dermatit","Cilt Bakımı"],
  ["Cilt Kanseri Taraması","Dermatoskopi","Ben Takibi"],
];

const _raw = buildMockDoctors();
export const MOCK_DOCTORS: DoctorCardData[] = _raw.map((d, i) => {
  const firstName = d.name.split(" ")[0] ?? "";
  const gender: "male" | "female" = FEMALE_FIRST_NAMES.has(firstName) ? "female" : "male";
  return {
    id: d.id,
    slug: d.slug,
    name: d.name,
    title: d.title,
    specialtyName: d.specialtyName,
    primaryCity: d.primaryCity,
    primaryDistrict: d.primaryDistrict,
    averageRating: d.averageRating,
    reviewCount: d.reviewCount,
    consultationFee: d.consultationFee,
    onlineFee: d.consultationFee ? Math.round(d.consultationFee * 0.75 / 100) * 100 : undefined,
    isFounder: d.isFounder,
    imageUrl: d.imageUrl,
    gender,
    experienceYears: 3 + ((i * 7 + 11) % 22),
    isAvailableThisWeek: i % 5 !== 3,
    treatments: TREATMENT_SETS[i % TREATMENT_SETS.length],
  };
});

export const MOCK_DOCTORS_FULL: MockDoctor[] = _raw;

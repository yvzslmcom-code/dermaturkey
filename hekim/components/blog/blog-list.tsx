"use client";

import Link from "next/link";
import { useState } from "react";
import { Clock, ArrowRight, BookOpen, TrendingUp } from "lucide-react";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  doctorName: string;
  doctorTitle: string;
  date: string;
  readTime: number;
  category: string;
  categoryColor: string;
  featured?: boolean;
  coverGradient: string;
  initials: string;
}

const CATEGORIES = [
  { label: "Tümü", value: "all" },
  { label: "Akne & Leke", value: "Akne & Leke" },
  { label: "Saç Dökülmesi", value: "Saç Dökülmesi" },
  { label: "Yaşlanma Karşıtı", value: "Yaşlanma Karşıtı" },
  { label: "Lazer", value: "Lazer" },
  { label: "Cilt Bakımı", value: "Cilt Bakımı" },
  { label: "Genel", value: "Genel" },
];

const MOCK_POSTS: BlogPost[] = [
  {
    slug: "akne-izleri-nasil-gecer",
    title: "Akne İzleri Nasıl Geçer? Dermatoloji Uzmanından 7 Kanıtlanmış Yöntem",
    excerpt: "Akne sonrası kalan iz ve çukurlar için lazer, kimyasal peeling ve PRP dahil en etkili tedavi yöntemlerini açıklıyoruz. Hangi tedavi size uygun?",
    doctorName: "Ayşe Kaya",
    doctorTitle: "Uzm. Dr.",
    date: "18 Şubat 2025",
    readTime: 6,
    category: "Akne & Leke",
    categoryColor: "bg-rose-50 text-rose-600",
    featured: true,
    coverGradient: "from-rose-400 to-pink-600",
    initials: "AK",
  },
  {
    slug: "cilt-lekesi-tedavisi",
    title: "Cilt Lekesi Tedavisinde Lazer mi, Peeling mi? Farkları ve Maliyetler",
    excerpt: "Leke tedavisinde hangi yöntemi seçmeli? Lazer ve kimyasal peeling karşılaştırması, iyileşme süreleri ve 2025 fiyatları.",
    doctorName: "Mehmet Yılmaz",
    doctorTitle: "Prof. Dr.",
    date: "15 Şubat 2025",
    readTime: 8,
    category: "Akne & Leke",
    categoryColor: "bg-rose-50 text-rose-600",
    coverGradient: "from-orange-400 to-rose-500",
    initials: "MY",
  },
  {
    slug: "sac-dokulmesi-prp-tedavisi",
    title: "PRP ile Saç Dökülmesi Tedavisinde Gerçekçi Beklentiler",
    excerpt: "PRP (Platelet Rich Plasma) saç dökülmesini durduruyor mu? Kaç seans gerekir? Kimler için uygun değildir? Uzman cevaplıyor.",
    doctorName: "Zeynep Arslan",
    doctorTitle: "Uzm. Dr.",
    date: "12 Şubat 2025",
    readTime: 5,
    category: "Saç Dökülmesi",
    categoryColor: "bg-violet-50 text-violet-600",
    coverGradient: "from-violet-400 to-purple-600",
    initials: "ZA",
  },
  {
    slug: "botoks-dogal-gorunum",
    title: "Botoks Sonrası Doğal Görünmek İçin Dikkat Edilmesi Gerekenler",
    excerpt: "\"Botoks yaptırdım belli oldu\" korkusu olmadan doğal ve taze bir görünüm elde etmek mümkün. Doğru teknik ve doz nasıl belirlenir?",
    doctorName: "Burak Çelik",
    doctorTitle: "Doç. Dr.",
    date: "10 Şubat 2025",
    readTime: 7,
    category: "Yaşlanma Karşıtı",
    categoryColor: "bg-teal-50 text-[#0F766E]",
    coverGradient: "from-teal-400 to-emerald-600",
    initials: "BÇ",
  },
  {
    slug: "lazer-epilasyon-rehberi",
    title: "Lazer Epilasyon Rehberi: Ten Rengine Göre Doğru Teknoloji",
    excerpt: "Diot, Alexandrite, Nd:YAG — hangi lazer sizin ten renginize uygun? Seans sayısı, ağrı seviyesi ve kalıcılık oranları karşılaştırması.",
    doctorName: "Hande Çelik",
    doctorTitle: "Uzm. Dr.",
    date: "8 Şubat 2025",
    readTime: 9,
    category: "Lazer",
    categoryColor: "bg-amber-50 text-amber-600",
    coverGradient: "from-amber-400 to-orange-500",
    initials: "HÇ",
  },
  {
    slug: "gunluk-cilt-bakimi-rutini",
    title: "Dermatolog Onaylı Günlük Cilt Bakım Rutini: Sabah ve Gece",
    excerpt: "Temizleyici, tonik, serum, nemlendirici, güneş kremi — hangi sırayla uygulanır? Her cilt tipine göre önerilen ürün kategorileri.",
    doctorName: "Lale Öztürk",
    doctorTitle: "Uzm. Dr.",
    date: "5 Şubat 2025",
    readTime: 6,
    category: "Cilt Bakımı",
    categoryColor: "bg-emerald-50 text-emerald-600",
    coverGradient: "from-emerald-400 to-teal-600",
    initials: "LÖ",
  },
  {
    slug: "gunes-hasari-ve-korunma",
    title: "UV Hasarı Geri Döndürülebilir mi? Güneş Lekelerinde Son Teknoloji",
    excerpt: "Yıllarca biriken güneş hasarı ne kadar giderilebilir? Fraxel lazer, IPL ve topikal retinoller ile tedavi protokolleri.",
    doctorName: "Ayşe Kaya",
    doctorTitle: "Uzm. Dr.",
    date: "3 Şubat 2025",
    readTime: 7,
    category: "Lazer",
    categoryColor: "bg-amber-50 text-amber-600",
    coverGradient: "from-yellow-400 to-amber-500",
    initials: "AK",
  },
  {
    slug: "dermatologa-ne-zaman-gidilmeli",
    title: "Dermatologa Ne Zaman Gitmelisiniz? 10 Uyarı İşareti",
    excerpt: "Ben kendim hallederim diye ertelemeyin. Ben Bu 10 belirtiden biri varsa derhal bir dermatologa görünün. Geç teşhis tedaviyi zorlaştırır.",
    doctorName: "Mehmet Yılmaz",
    doctorTitle: "Prof. Dr.",
    date: "1 Şubat 2025",
    readTime: 4,
    category: "Genel",
    categoryColor: "bg-blue-50 text-blue-600",
    coverGradient: "from-blue-400 to-indigo-500",
    initials: "MY",
  },
  {
    slug: "androgenetik-alopesi",
    title: "Erkeklerde ve Kadınlarda Androgenetik Alopesi: Farklar ve Tedaviler",
    excerpt: "Genetik saç dökülmesi her iki cinsiyette de farklı şekillerde görülür. Minoxidil, Finasteride ve FUE saç ekimi: ne zaman, kime?",
    doctorName: "Zeynep Arslan",
    doctorTitle: "Uzm. Dr.",
    date: "28 Ocak 2025",
    readTime: 10,
    category: "Saç Dökülmesi",
    categoryColor: "bg-violet-50 text-violet-600",
    coverGradient: "from-purple-400 to-violet-600",
    initials: "ZA",
  },
];

export function BlogList() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? MOCK_POSTS
    : MOCK_POSTS.filter((p) => p.category === activeCategory);

  const featured = MOCK_POSTS.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || activeCategory !== "all");
  const showFeatured = activeCategory === "all" && featured;

  return (
    <div className="space-y-10">

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              activeCategory === cat.value
                ? "bg-[#0F766E] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:border-teal-200 hover:text-[#0F766E]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Featured post */}
      {showFeatured && featured && (
        <Link href={`/blog/${featured.slug}`} className="group block">
          <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="grid md:grid-cols-[1fr_380px]">
              {/* Cover */}
              <div className={`relative h-60 md:h-auto bg-gradient-to-br ${featured.coverGradient} p-8 flex flex-col justify-end min-h-[280px]`}>
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "radial-gradient(circle at 30% 70%, white 0%, transparent 60%), radial-gradient(circle at 80% 20%, white 0%, transparent 50%)"
                  }}
                />
                <div className="relative">
                  <span className={`inline-block rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white border border-white/30 mb-3`}>
                    {featured.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <BookOpen className="size-4 text-white/80" />
                    <span className="text-xs text-white/80 font-medium">Öne Çıkan Yazı</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${featured.categoryColor} border border-current/10`}>
                      {featured.category}
                    </span>
                    <TrendingUp className="size-3.5 text-amber-500" />
                    <span className="text-xs font-medium text-amber-600">Popüler</span>
                  </div>

                  <h2 className="mb-3 text-xl font-extrabold text-slate-900 leading-snug group-hover:text-[#0F766E] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">{featured.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${featured.coverGradient} text-xs font-bold text-white`}>
                      {featured.initials}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{featured.doctorTitle} {featured.doctorName}</p>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <span>{featured.date}</span>
                        <span>·</span>
                        <Clock className="size-3" />
                        <span>{featured.readTime} dk okuma</span>
                      </div>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-semibold text-[#0F766E] group-hover:gap-2 transition-all">
                    Oku <ArrowRight className="size-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-teal-100">
              {/* Cover */}
              <div className={`relative h-44 bg-gradient-to-br ${post.coverGradient}`}>
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "radial-gradient(circle at 20% 80%, white 0%, transparent 50%), radial-gradient(circle at 80% 20%, white 0%, transparent 40%)"
                  }}
                />
                <div className="absolute bottom-4 left-4">
                  <span className="rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-2.5 py-0.5 text-xs font-semibold text-white">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-sm font-bold leading-snug text-slate-900 group-hover:text-[#0F766E] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="flex-1 text-xs text-slate-500 leading-relaxed line-clamp-3">{post.excerpt}</p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-4">
                  <div className="flex items-center gap-2">
                    <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${post.coverGradient} text-[9px] font-bold text-white`}>
                      {post.initials}
                    </div>
                    <span className="text-xs font-medium text-slate-600">{post.doctorTitle} {post.doctorName.split(" ")[0]}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="size-3" />
                    <span>{post.readTime} dk</span>
                  </div>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {/* Load more */}
      <div className="flex justify-center pt-4">
        <button className="group flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-600 shadow-sm hover:border-teal-200 hover:text-[#0F766E] transition-all">
          Daha Fazla Yazı
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}

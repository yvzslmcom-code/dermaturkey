"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getDoctorsFromFirestore } from "@/lib/firebase/doctors";
import { turkeyProvinces, provinceToSlug } from "@/lib/data/turkey";
import type { DoctorCardData } from "@/components/doctors/doctor-card";
import {
  Search,
  MapPin,
  ChevronDown,
  ChevronRight,
  Star,
  CheckCircle,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Clock,
  Microscope,
  Sparkles,
  Droplets,
  Scissors,
  Sun,
  Heart,
  ScanFace,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";

const POPULAR_SEARCHES = [
  { label: "Akne Tedavisi", href: "/tedavi/akne-tedavisi/istanbul" },
  { label: "Cilt Lekesi", href: "/tedavi/cilt-lekesi-tedavisi/istanbul" },
  { label: "Saç Dökülmesi", href: "/tedavi/sac-dokulmesi/istanbul" },
  { label: "Botoks", href: "/tedavi/botoks/istanbul" },
  { label: "Lazer Epilasyon", href: "/tedavi/lazer-epilasyon/istanbul" },
  { label: "PRP", href: "/tedavi/prp/istanbul" },
  { label: "Sedef Hastalığı", href: "/tedavi/sedef-hastaligi/istanbul" },
  { label: "Egzama", href: "/tedavi/egzama/istanbul" },
];

const TREATMENTS = [
  {
    icon: Zap,
    title: "Akne & Sivilce Tedavisi",
    desc: "Kalıcı çözümler, klinik onaylı protokoller",
    href: "/tedavi/akne-tedavisi/istanbul",
  },
  {
    icon: Sun,
    title: "Cilt Lekeleri & Melazma",
    desc: "Pigment düzenleyici ve lazer tedavileri",
    href: "/tedavi/cilt-lekesi-tedavisi/istanbul",
  },
  {
    icon: Droplets,
    title: "Saç Dökülmesi & PRP",
    desc: "PRP, mezoterapi ve saç ekimi danışmanlığı",
    href: "/tedavi/sac-dokulmesi/istanbul",
  },
  {
    icon: Sparkles,
    title: "Botoks & Dolgu",
    desc: "Doğal görünümlü estetik uygulamalar",
    href: "/tedavi/botoks/istanbul",
  },
  {
    icon: Scissors,
    title: "Lazer Epilasyon",
    desc: "Kalıcı tüy azaltma, tüm cilt tonları",
    href: "/tedavi/lazer-epilasyon/istanbul",
  },
  {
    icon: Microscope,
    title: "Sedef Hastalığı",
    desc: "Biyolojik ve topikal tedavi planlaması",
    href: "/tedavi/sedef-hastaligi/istanbul",
  },
  {
    icon: Heart,
    title: "Egzama & Dermatit",
    desc: "Uzun vadeli kontrol ve cilt bakımı",
    href: "/tedavi/egzama/istanbul",
  },
  {
    icon: ScanFace,
    title: "Cilt Kanseri Taraması",
    desc: "Dermoskopi ile erken tanı",
    href: "/tedavi/cilt-kanseri-taramasi/istanbul",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Search,
    title: "Sorununuzu Yazın",
    desc: "Cilt probleminizi veya istediğiniz tedaviyi arayın",
  },
  {
    step: "02",
    icon: Users,
    title: "Uzmanınızı Seçin",
    desc: "Yorumları okuyun, fiyatları karşılaştırın, size en uygun dermatoloğu seçin",
  },
  {
    step: "03",
    icon: Clock,
    title: "Randevunuzu Alın",
    desc: "Online veya yüz yüze randevunuzu anında oluşturun",
  },
];

// Featured doctors loaded from Firestore in component

const STATS = [
  { value: "200+", label: "Dermatolog" },
  { value: "15.000+", label: "Hasta Yorumu" },
  { value: "50.000+", label: "Randevu" },
  { value: "4.8", label: "Ortalama Puan" },
];

const TRUST_ITEMS = [
  {
    icon: CheckCircle,
    title: "Doğrulanmış Uzmanlar",
    desc: "Tüm doktorların diploma ve uzmanlık belgeleri ekibimiz tarafından kontrol edilir.",
  },
  {
    icon: Star,
    title: "Gerçek Hasta Yorumları",
    desc: "Sadece randevu almış ve tedaviyi tamamlamış hastalar yorum yazabilir.",
  },
  {
    icon: Shield,
    title: "Güvenli Platform",
    desc: "KVKK uyumlu altyapı. Kişisel verileriniz asla üçüncü taraflarla paylaşılmaz.",
  },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("İstanbul");
  const [featuredDoctors, setFeaturedDoctors] = useState<DoctorCardData[]>([]);

  useEffect(() => {
    getDoctorsFromFirestore().then((list) => {
      setFeaturedDoctors(list.slice(0, 8));
    });
  }, []);

  const searchHref =
    query.trim()
      ? `/ara?q=${encodeURIComponent(query.trim())}&il=${encodeURIComponent(provinceToSlug(city))}`
      : `/ara?il=${encodeURIComponent(provinceToSlug(city))}`;

  return (
    <div className="flex flex-col">

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F0FDFA] via-[#F0FDFA] to-white">
        {/* Background blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -right-32 h-[600px] w-[600px] rounded-full bg-[#14B8A6]/12 blur-3xl animate-blob" />
          <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-[#F59E0B]/8 blur-3xl animate-blob delay-300" />
          <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#14B8A6]/6 blur-3xl" />
        </div>

        <div className="container relative px-4 py-16 md:py-24 lg:py-32 md:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left content */}
            <div className="space-y-8">
              <div className="animate-fade-in-up">
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1.5 text-sm font-semibold text-[#0F766E]">
                  <span className="size-2 rounded-full bg-[#14B8A6] animate-pulse" />
                  Türkiye&apos;nin #1 Dermatoloji Platformu
                </span>
              </div>

              <div className="animate-fade-in-up delay-100">
                <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                  Cildiniz için{" "}
                  <span className="text-[#0F766E]">doğru uzmanı</span>{" "}
                  bulun
                </h1>
                <p className="mt-4 text-lg text-slate-600 max-w-xl">
                  İstanbul&apos;un en deneyimli dermatologları, doğrulanmış hasta yorumları
                  ve anında randevu — tek platformda.
                </p>
              </div>

              {/* Search box */}
              <div className="animate-fade-in-up delay-200">
                <div className="rounded-2xl bg-white p-2.5 shadow-xl shadow-teal-900/10 border border-teal-100 ring-1 ring-teal-100/50">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-slate-400" />
                      <Input
                        type="search"
                        placeholder="Ne arıyorsunuz? (akne, leke, saç dökülmesi...)"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && (window.location.href = searchHref)}
                        className="h-12 pl-10 border-0 bg-transparent text-base focus-visible:ring-0 placeholder:text-slate-400"
                        aria-label="Arama terimi"
                      />
                    </div>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          className="flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-2.5 sm:min-w-[160px] h-12 text-[#0F766E] font-medium hover:bg-teal-100"
                        >
                          <MapPin className="size-4 shrink-0" />
                          <span className="truncate">{city || "İl seçin"}</span>
                          <ChevronDown className="size-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[240px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder="İl ara..." />
                          <CommandList>
                            <CommandEmpty>İl bulunamadı.</CommandEmpty>
                            <CommandGroup>
                              {turkeyProvinces.map((p) => (
                                <CommandItem
                                  key={p}
                                  value={p}
                                  onSelect={() => setCity(p)}
                                  className="cursor-pointer"
                                >
                                  <Check className={cn("mr-2 size-4", city === p ? "opacity-100" : "opacity-0")} />
                                  {p}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <Button
                      size="lg"
                      className="h-12 shrink-0 bg-[#0F766E] text-white hover:bg-[#0D6862] font-semibold px-6 rounded-xl shadow-md shadow-teal-900/20"
                      asChild
                    >
                      <Link href={searchHref}>
                        Uzman Bul <ChevronRight className="ml-1 size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Popular tags */}
              <div className="animate-fade-in-up delay-300">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Popüler Aramalar
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="inline-flex items-center rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F766E] transition-all hover:bg-[#0F766E] hover:text-white hover:border-transparent hover:shadow-md"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative hidden lg:flex items-center justify-center animate-slide-in-right delay-400">
              <div className="relative w-full max-w-sm">
                {/* Main visual card */}
                <div className="animate-float rounded-3xl bg-white p-8 shadow-2xl shadow-teal-900/15 border border-teal-100">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F766E] text-white font-bold">
                      AK
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Uzm. Dr. Ayşe Kaya</p>
                      <p className="text-sm text-slate-500">Dermatoloji Uzmanı</p>
                    </div>
                  </div>
                  <div className="mb-4 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="size-4 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                    <span className="ml-2 text-sm font-semibold text-slate-700">4.9</span>
                    <span className="text-sm text-slate-400">(127 yorum)</span>
                  </div>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="size-3.5 text-[#0F766E]" />
                      Kadıköy, İstanbul
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="size-3.5 text-emerald-500" />
                      <span className="text-emerald-600 font-medium">Bu hafta müsait</span>
                    </div>
                  </div>
                  <Button className="mt-5 w-full bg-[#F59E0B] text-white hover:bg-[#D97706] font-semibold rounded-xl">
                    Randevu Al
                  </Button>
                </div>

                {/* Floating badge: verified */}
                <div className="absolute -top-4 -right-4 flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                  <CheckCircle className="size-3.5" />
                  Doğrulanmış Uzman
                </div>

                {/* Floating badge: rating */}
                <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white px-4 py-3 shadow-xl border border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="size-4 text-[#F59E0B]" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Ortalama Puan</p>
                      <p className="text-base font-bold text-slate-900">4.8 / 5.0</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TEDAVİLER ═══ */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="mb-12 text-center animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Popüler Dermatoloji Tedavileri
            </h2>
            <p className="mt-3 text-slate-500 text-lg max-w-xl mx-auto">
              Tüm dermatolojik sorunlarınız için uzman doktorlar ve kanıtlanmış tedaviler
            </p>
          </div>

          <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
            {TREATMENTS.map((treatment, i) => (
              <Link
                key={treatment.href}
                href={treatment.href}
                className={`card-hover group rounded-2xl border border-teal-100 bg-white p-5 shadow-sm animate-fade-in-up delay-${Math.min((i + 1) * 100, 800)}`}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E] transition-colors group-hover:bg-[#0F766E] group-hover:text-white">
                  <treatment.icon className="size-5" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm leading-snug mb-1.5">
                  {treatment.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{treatment.desc}</p>
                <div className="mt-3 flex items-center text-xs font-medium text-[#0F766E] opacity-0 transition-opacity group-hover:opacity-100">
                  Uzman Bul <ChevronRight className="size-3 ml-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NASIL ÇALIŞIR ═══ */}
      <section className="py-20 bg-[#F0FDFA]">
        <div className="container px-4 md:px-6">
          <div className="mb-12 text-center animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Nasıl Çalışır?
            </h2>
            <p className="mt-3 text-slate-500 text-lg">3 adımda randevunuzu alın</p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-3">
            {/* Connector line */}
            <div className="absolute top-10 left-[16.5%] right-[16.5%] hidden h-0.5 bg-gradient-to-r from-teal-200 via-teal-300 to-teal-200 md:block" />

            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={step.step}
                className={`relative flex flex-col items-center text-center animate-fade-in-up delay-${(i + 1) * 200}`}
              >
                <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-lg shadow-teal-900/10 border border-teal-100">
                  <step.icon className="size-8 text-[#0F766E]" />
                  <div className="absolute -top-3 -right-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#F59E0B] text-xs font-bold text-white shadow-md">
                    {step.step.slice(-1)}
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ÖNE ÇIKAN DOKTORLAR ═══ */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="mb-12 flex items-end justify-between animate-fade-in-up">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                İstanbul&apos;un Öne Çıkan Dermatologları
              </h2>
              <p className="mt-3 text-slate-500 text-lg">Doğrulanmış uzmanlar, gerçek yorumlar</p>
            </div>
            <Button variant="outline" asChild className="hidden md:flex border-[#0F766E] text-[#0F766E] hover:bg-[#0F766E] hover:text-white">
              <Link href="/ara">Tümünü Gör</Link>
            </Button>
          </div>

          {featuredDoctors.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-100 bg-white py-16 text-center">
              <p className="font-semibold text-slate-700">Henüz bu alanda doktor bulunmuyor.</p>
              <p className="text-sm text-slate-500">Doktor musunuz? Platformumuza katılın!</p>
              <Button asChild className="bg-[#0F766E] hover:bg-[#0D6862] text-white">
                <Link href="/doktor/kayit">Doktor Kaydı</Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {featuredDoctors.slice(0, 4).map((doc, i) => {
                  const initials = doc.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
                  return (
                    <div
                      key={doc.slug}
                      className={`card-hover rounded-2xl border border-slate-100 bg-white p-5 shadow-sm animate-fade-in-up delay-${(i + 1) * 150}`}
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-white font-bold text-sm">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900">{doc.name}</p>
                          <p className="text-xs text-slate-500">{doc.specialtyName}</p>
                        </div>
                      </div>
                      <div className="mb-3 flex items-center gap-1">
                        <Star className="size-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                        <span className="text-sm font-semibold text-slate-800">{doc.averageRating.toFixed(1)}</span>
                        <span className="text-xs text-slate-400">({doc.reviewCount} yorum)</span>
                      </div>
                      <div className="space-y-1.5 mb-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="size-3 shrink-0 text-slate-400" />
                          {doc.primaryDistrict}, {doc.primaryCity}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="text-slate-500">Muayene:</span>
                          <span className="font-semibold text-slate-800">
                            {(doc.consultationFee ?? 0).toLocaleString("tr-TR")} ₺
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="w-full text-xs border-teal-200 text-[#0F766E] hover:bg-[#0F766E] hover:text-white hover:border-transparent transition-all"
                      >
                        <Link href={`/dr/${doc.slug}`}>Profili Gör</Link>
                      </Button>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 text-center md:hidden">
                <Button variant="outline" asChild className="border-[#0F766E] text-[#0F766E]">
                  <Link href="/ara">Tüm Doktorları Gör</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ═══ İSTATİSTİK BANNER ═══ */}
      <section className="bg-[#0F766E] py-16 relative overflow-hidden">
        {/* Subtle pattern */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl" />
        </div>
        <div className="container relative px-4 md:px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <p className="text-4xl font-extrabold text-white md:text-5xl tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-teal-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DOKTOR CTA ═══ */}
      <section className="py-20 bg-gradient-to-br from-[#0F766E] to-[#0F172A] relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[#14B8A6]/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#F59E0B]/8 blur-3xl" />
        </div>

        <div className="container relative px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6 animate-fade-in-up">
            <Badge className="bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/30 font-semibold">
              Kurucu Doktor Programı
            </Badge>
            <h2 className="text-3xl font-extrabold text-white tracking-tight md:text-4xl lg:text-5xl">
              Dermatolog musunuz?
            </h2>
            <p className="text-lg text-teal-100 leading-relaxed">
              DermaTurkey&apos;e katılın, dijital varlığınızı güçlendirin ve
              yeni hastalarınıza ulaşın. Sadece dermatoloji uzmanlarına özel platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-[#F59E0B] text-white hover:bg-[#D97706] font-bold text-base px-8 rounded-xl shadow-xl shadow-amber-500/25"
              >
                <Link href="/doktor/kayit">
                  Ücretsiz Başlayın <ChevronRight className="ml-2 size-5" />
                </Link>
              </Button>
            </div>
            <p className="text-sm text-teal-200">
              ⭐ İlk 50 doktora Kurucu Doktor ayrıcalıkları — 6 ay ücretsiz Premium
            </p>
          </div>
        </div>
      </section>

      {/* ═══ GÜVEN ═══ */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="mb-12 text-center animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Neden DermaTurkey?
            </h2>
            <p className="mt-3 text-slate-500 text-lg">Güvenilir, şeffaf, hasta odaklı</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TRUST_ITEMS.map((item, i) => (
              <div
                key={item.title}
                className={`card-hover rounded-2xl border border-teal-100 bg-[#F0FDFA] p-7 animate-fade-in-up delay-${(i + 1) * 150}`}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F766E] text-white">
                  <item.icon className="size-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import {
  Search, MapPin, SlidersHorizontal, X, ChevronDown, ArrowUpDown, Check,
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { getDoctorsFromFirestore } from "@/lib/firebase/doctors";
import { turkeyData, turkeyProvinces, provinceToSlug, districtToSlug, slugToProvince, slugToDistrict } from "@/lib/data/turkey";
import type { DoctorCardData } from "@/components/doctors/doctor-card";
import { cn } from "@/lib/utils";

const TREATMENTS_LIST = ["Akne Tedavisi", "Cilt Lekesi", "Saç Dökülmesi", "Botoks", "Lazer Epilasyon", "PRP", "Sedef Hastalığı", "Egzama"];
const SORT_OPTIONS = [
  { value: "rating", label: "En Yüksek Puan" },
  { value: "reviews", label: "En Çok Yorum" },
  { value: "fee_asc", label: "En Uygun Fiyat" },
  { value: "fee_desc", label: "En Yüksek Fiyat" },
];
const MIN_RATING_OPTIONS = [
  { value: 0, label: "Tümü" },
  { value: 4, label: "4+ Yıldız" },
  { value: 4.5, label: "4.5+ Yıldız" },
  { value: 4.8, label: "4.8+ Yıldız" },
];
const EXP_OPTIONS = [
  { value: 0, label: "Farketmez" },
  { value: 5, label: "5+ Yıl" },
  { value: 10, label: "10+ Yıl" },
  { value: 15, label: "15+ Yıl" },
];

interface Filters {
  treatments: string[];
  gender: "all" | "female" | "male";
  availability: "all" | "thisweek" | "online";
  minRating: number;
  minExp: number;
}

const DEFAULT_FILTERS: Filters = {
  treatments: [],
  gender: "all",
  availability: "all",
  minRating: 0,
  minExp: 0,
};

function FilterPanel({
  filters,
  setFilters,
  onReset,
}: {
  filters: Filters;
  setFilters: (f: Filters) => void;
  onReset: () => void;
}) {
  function toggleTreatment(t: string) {
    setFilters({
      ...filters,
      treatments: filters.treatments.includes(t)
        ? filters.treatments.filter((x) => x !== t)
        : [...filters.treatments, t],
    });
  }

  const hasActiveFilters =
    filters.treatments.length > 0 ||
    filters.gender !== "all" ||
    filters.availability !== "all" ||
    filters.minRating > 0 ||
    filters.minExp > 0;

  return (
    <div className="space-y-6">
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2 text-xs font-medium text-red-500 hover:bg-red-100 transition-colors"
        >
          <X className="size-3.5" /> Filtreleri Temizle
        </button>
      )}

      {/* Tedavi Türü */}
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Tedavi Türü</p>
        <div className="flex flex-wrap gap-2">
          {TREATMENTS_LIST.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => toggleTreatment(t)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                filters.treatments.includes(t)
                  ? "border-[#0F766E] bg-[#0F766E] text-white"
                  : "border-teal-200 text-[#0F766E] hover:bg-teal-50"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Cinsiyet */}
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Cinsiyet</p>
        <div className="flex flex-col gap-2">
          {[
            { value: "all", label: "Farketmez" },
            { value: "female", label: "Kadın Doktor" },
            { value: "male", label: "Erkek Doktor" },
          ].map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="gender"
                value={opt.value}
                checked={filters.gender === opt.value}
                onChange={() => setFilters({ ...filters, gender: opt.value as Filters["gender"] })}
                className="size-4 accent-[#0F766E]"
              />
              <span className="text-sm text-slate-700">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Müsaitlik */}
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Müsaitlik</p>
        <div className="flex flex-col gap-2">
          {[
            { value: "all", label: "Tümü" },
            { value: "thisweek", label: "Bu hafta müsait" },
            { value: "online", label: "Online görüşme" },
          ].map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="avail"
                value={opt.value}
                checked={filters.availability === opt.value}
                onChange={() => setFilters({ ...filters, availability: opt.value as Filters["availability"] })}
                className="size-4 accent-[#0F766E]"
              />
              <span className="text-sm text-slate-700">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Puan */}
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Minimum Puan</p>
        <div className="flex flex-col gap-2">
          {MIN_RATING_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="rating"
                value={opt.value}
                checked={filters.minRating === opt.value}
                onChange={() => setFilters({ ...filters, minRating: opt.value })}
                className="size-4 accent-[#0F766E]"
              />
              <span className="text-sm text-slate-700">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Deneyim */}
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Deneyim</p>
        <div className="flex flex-col gap-2">
          {EXP_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="exp"
                value={opt.value}
                checked={filters.minExp === opt.value}
                onChange={() => setFilters({ ...filters, minExp: opt.value })}
                className="size-4 accent-[#0F766E]"
              />
              <span className="text-sm text-slate-700">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

interface SearchResultsProps {
  /** SEO sayfalarından (örn. /dermatoloji/istanbul) il slug'ı iletilir. */
  initialIl?: string;
  /** SEO sayfalarından (örn. /dermatoloji/istanbul/kadikoy) ilçe slug'ı iletilir. */
  initialIlce?: string;
}

export function SearchResults({ initialIl, initialIlce }: SearchResultsProps = {}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const qParam = searchParams.get("q") ?? "";
  const ilParam = initialIl ?? searchParams.get("il") ?? "istanbul";
  const ilceParam = initialIlce ?? searchParams.get("ilce") ?? "";

  const [doctors, setDoctors] = useState<DoctorCardData[]>([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [query, setQuery] = useState(qParam);
  const [city, setCity] = useState(() => slugToProvince(ilParam) ?? "İstanbul");
  const [district, setDistrict] = useState(() => {
    const prov = slugToProvince(ilParam) ?? "İstanbul";
    return ilceParam ? (slugToDistrict(ilParam, ilceParam) ?? ilceParam) : "";
  });
  const [cityOpen, setCityOpen] = useState(false);
  const [districtOpen, setDistrictOpen] = useState(false);
  const [sort, setSort] = useState("rating");
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const districtOptions = city ? (turkeyData[city] ?? []) : [];

  useEffect(() => {
    getDoctorsFromFirestore().then((list) => {
      setDoctors(list);
      setDoctorsLoading(false);
    }).catch(() => setDoctorsLoading(false));
  }, []);

  useEffect(() => {
    const prov = slugToProvince(ilParam) ?? "İstanbul";
    setCity(prov);
    setDistrict(ilceParam ? (slugToDistrict(ilParam, ilceParam) ?? "") : "");
  }, [ilParam, ilceParam]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    params.set("il", provinceToSlug(city));
    if (district.trim()) params.set("ilce", districtToSlug(district));
    router.push(`/ara?${params.toString()}`);
  }

  const filtered = useMemo(() => {
    let list = doctors.filter((d) => {
      // City filter
      if (city && d.primaryCity !== city) return false;
      // Query filter
      if (query.trim()) {
        const q = query.toLowerCase();
        if (
          !d.name.toLowerCase().includes(q) &&
          !d.specialtyName.toLowerCase().includes(q) &&
          !d.primaryDistrict.toLowerCase().includes(q)
        ) return false;
      }
      // District (from top bar)
      if (district.trim() && d.primaryDistrict !== district) return false;
      // Gender
      if (filters.gender !== "all" && d.gender !== filters.gender) return false;
      // Rating
      if (filters.minRating > 0 && d.averageRating < filters.minRating) return false;
      // Experience
      if (filters.minExp > 0 && (d.experienceYears ?? 0) < filters.minExp) return false;
      return true;
    });

    // Sort
    switch (sort) {
      case "rating":
        list = list.sort((a, b) => b.averageRating - a.averageRating);
        break;
      case "reviews":
        list = list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "fee_asc":
        list = list.sort((a, b) => (a.consultationFee ?? 9999) - (b.consultationFee ?? 9999));
        break;
      case "fee_desc":
        list = list.sort((a, b) => (b.consultationFee ?? 0) - (a.consultationFee ?? 0));
        break;
    }
    return list;
  }, [doctors, query, city, district, filters, sort]);

  const activeFilterCount =
    filters.treatments.length +
    (filters.gender !== "all" ? 1 : 0) +
    (filters.availability !== "all" ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.minExp > 0 ? 1 : 0);

  const currentSortLabel = SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Sırala";

  return (
    <div>
      {/* ── Search Bar ── */}
      <form
        onSubmit={handleSearch}
        className="mb-6 flex flex-col gap-2.5 rounded-2xl border border-teal-100 bg-white p-3 shadow-md shadow-teal-900/5 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            placeholder="İsim veya tedavi ara..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-11 border-0 bg-transparent pl-10 text-sm focus-visible:ring-0 placeholder:text-slate-400"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Popover open={cityOpen} onOpenChange={setCityOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="h-11 min-w-[140px] justify-between border-teal-200 text-[#0F766E] hover:bg-teal-50"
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
                        onSelect={() => {
                          setCity(p);
                          setDistrict("");
                          setCityOpen(false);
                        }}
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
          <Popover open={districtOpen} onOpenChange={setDistrictOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                disabled={!city}
                className="h-11 min-w-[140px] justify-between border-teal-200 text-[#0F766E] hover:bg-teal-50 disabled:opacity-60"
              >
                <span className="truncate">{district || "İlçe seçin"}</span>
                <ChevronDown className="size-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[240px] p-0" align="start">
              <Command>
                <CommandInput placeholder="İlçe ara..." />
                <CommandList>
                  <CommandEmpty>İlçe bulunamadı.</CommandEmpty>
                  <CommandGroup>
                    {districtOptions.map((d) => (
                      <CommandItem
                        key={d}
                        value={d}
                        onSelect={() => {
                          setDistrict(d);
                          setDistrictOpen(false);
                        }}
                      >
                        <Check className={cn("mr-2 size-4", district === d ? "opacity-100" : "opacity-0")} />
                        {d}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
        <Button
          type="submit"
          className="h-11 bg-[#0F766E] hover:bg-[#0D6862] text-white font-semibold px-6 rounded-xl"
        >
          Ara
        </Button>
      </form>

      <div className="flex gap-6">
        {/* ── Sidebar Filters (desktop) ── */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sticky top-20">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Filtreler</h2>
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[#0F766E] px-2 py-0.5 text-xs font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </div>
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              onReset={() => setFilters(DEFAULT_FILTERS)}
            />
          </div>
        </aside>

        {/* ── Main Results ── */}
        <div className="flex-1 min-w-0">
          {/* Sort + count bar */}
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              <span className="font-bold text-slate-800">{filtered.length}</span> dermatolog bulundu
            </p>

            <div className="flex items-center gap-2">
              {/* Mobile filter button */}
              <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="lg:hidden border-slate-200 text-slate-600 gap-1.5"
                  >
                    <SlidersHorizontal className="size-4" />
                    Filtre
                    {activeFilterCount > 0 && (
                      <span className="rounded-full bg-[#0F766E] px-1.5 text-xs text-white font-bold">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 overflow-y-auto pt-8">
                  <SheetHeader className="mb-5">
                    <SheetTitle className="text-left">Filtreler</SheetTitle>
                  </SheetHeader>
                  <FilterPanel
                    filters={filters}
                    setFilters={setFilters}
                    onReset={() => setFilters(DEFAULT_FILTERS)}
                  />
                </SheetContent>
              </Sheet>

              {/* Sort dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:border-teal-200 hover:text-[#0F766E] transition-colors"
                >
                  <ArrowUpDown className="size-4" />
                  {currentSortLabel}
                  <ChevronDown className={`size-4 transition-transform ${sortOpen ? "rotate-180" : ""}`} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full z-20 mt-1.5 w-48 rounded-xl border border-slate-100 bg-white py-1.5 shadow-lg">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => { setSort(opt.value); setSortOpen(false); }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                          sort === opt.value
                            ? "bg-teal-50 text-[#0F766E] font-semibold"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {(activeFilterCount > 0 || district) && (
            <div className="mb-4 flex flex-wrap gap-2">
              {district && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-medium text-[#0F766E]">
                  {city}, {district}
                  <button onClick={() => setDistrict("")}>
                    <X className="size-3" />
                  </button>
                </span>
              )}
              {filters.gender !== "all" && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-medium text-[#0F766E]">
                  {filters.gender === "female" ? "Kadın" : "Erkek"}
                  <button onClick={() => setFilters({ ...filters, gender: "all" })}><X className="size-3" /></button>
                </span>
              )}
              {filters.minRating > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-medium text-[#0F766E]">
                  {filters.minRating}+ Yıldız
                  <button onClick={() => setFilters({ ...filters, minRating: 0 })}><X className="size-3" /></button>
                </span>
              )}
              {filters.minExp > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-medium text-[#0F766E]">
                  {filters.minExp}+ Yıl Deneyim
                  <button onClick={() => setFilters({ ...filters, minExp: 0 })}><X className="size-3" /></button>
                </span>
              )}
            </div>
          )}

          {/* Doctor list */}
          {doctorsLoading ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-100 bg-white py-16 text-center text-slate-500">
              Yükleniyor...
            </div>
          ) : doctors.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-100 bg-white py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                <Search className="size-7 text-slate-400" />
              </div>
              <p className="font-semibold text-slate-700">Henüz bu alanda doktor bulunmuyor.</p>
              <p className="text-sm text-slate-500">Doktor musunuz? Platformumuza katılın!</p>
              <Button asChild className="bg-[#0F766E] hover:bg-[#0D6862] text-white">
                <Link href="/doktor/kayit">Doktor Kaydı</Link>
              </Button>
            </div>
          ) : filtered.length > 0 ? (
            <div className="space-y-3">
              {filtered.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-100 bg-white py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                <Search className="size-7 text-slate-400" />
              </div>
              <p className="font-semibold text-slate-700">Sonuç bulunamadı</p>
              <p className="mt-1 text-sm text-slate-400">Filtrelerinizi değiştirmeyi veya farklı bir arama yapmayı deneyin.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => { setFilters(DEFAULT_FILTERS); setQuery(""); }}
                className="border-[#0F766E] text-[#0F766E]"
              >
                Filtreleri Temizle
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { doc, updateDoc, increment } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import {
  MapPin,
  Star,
  Phone,
  Calendar,
  CheckCircle,
  MessageCircle,
  Clock,
  Award,
  Languages,
  GraduationCap,
  Car,
  Accessibility,
  Bus,
  ChevronRight,
  Video,
  Building2,
  Shield,
  Navigation,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface DoctorProfileData {
  slug: string;
  name: string;
  title?: string;
  specialtyName: string;
  bio?: string;
  experienceYears: number;
  primaryCity: string;
  primaryDistrict: string;
  averageRating: number;
  reviewCount: number;
  consultationFee?: number;
  onlineFee?: number;
  treatments: string[];
  isFounder?: boolean;
  address?: string;
  avatarUrl?: string | null;
  education?: Array<{ school: string; degree: string; year: number }>;
  languages?: string[];
  faqItems?: Array<{ question: string; answer: string }>;
}

export interface DoctorLocationDisplay {
  name: string;
  address: string;
  city: string;
  district: string;
  phone?: string;
  publicTransportInfo?: string;
  hasParking?: boolean;
  hasDisabilityAccess?: boolean;
  hasElevator?: boolean;
  hasWifi?: boolean;
  hasValet?: boolean;
  hasPlayground?: boolean;
  hasCafeteria?: boolean;
  pharmacyNearby?: boolean;
}

interface DoctorProfileProps {
  doctor: DoctorProfileData;
  locations?: DoctorLocationDisplay[];
  doctorId?: string;
}

const MOCK_REVIEWS = [
  {
    id: 1,
    patient: "Merve Y.",
    date: "Ocak 2025",
    rating: 5,
    comment: "Doktor hanım çok ilgili ve açıklayıcıydı. Akne tedavim çok kısa sürede sonuç verdi. Kesinlikle tavsiye ederim.",
    doctorReply: "Teşekkür edersiniz, iyileşmeniz beni çok mutlu etti.",
    subRatings: { punctuality: 5, attention: 5, explanation: 5, cleanliness: 5 },
  },
  {
    id: 2,
    patient: "Ahmet K.",
    date: "Aralık 2024",
    rating: 5,
    comment: "Cilt lekesi sorunum için 3 seans lazer yaptırdım. Fark inanılmaz. Muayenehane çok temiz, personel çok nazik.",
    doctorReply: null,
    subRatings: { punctuality: 4, attention: 5, explanation: 5, cleanliness: 5 },
  },
  {
    id: 3,
    patient: "Selin A.",
    date: "Kasım 2024",
    rating: 4,
    comment: "Randevu saatinde biraz bekleme oldu ama doktor sorularımı çok sabırla yanıtladı. Tedavi planı çok mantıklıydı.",
    doctorReply: null,
    subRatings: { punctuality: 3, attention: 5, explanation: 5, cleanliness: 5 },
  },
];

const AVAILABLE_TIMES = ["09:00", "09:30", "10:30", "14:00", "15:30", "16:00"];

function RatingBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 text-xs text-slate-500 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-slate-100">
        <div
          className="h-1.5 rounded-full bg-[#0F766E]"
          style={{ width: `${(value / 5) * 100}%` }}
        />
      </div>
      <span className="text-xs font-medium text-slate-700 w-6">{value}.0</span>
    </div>
  );
}

function StarRow({ count }: { count: 5 | 4 | 3 | 2 | 1 }) {
  const percentages: Record<number, number> = { 5: 78, 4: 15, 3: 5, 2: 1, 1: 1 };
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-500 w-4">{count}</span>
      <Star className="size-3 fill-amber-400 text-amber-400" />
      <div className="flex-1 h-1.5 rounded-full bg-slate-100">
        <div
          className="h-1.5 rounded-full bg-amber-400"
          style={{ width: `${percentages[count]}%` }}
        />
      </div>
      <span className="text-xs text-slate-400 w-6">{percentages[count]}%</span>
    </div>
  );
}

const FACILITY_LABELS: { key: keyof DoctorLocationDisplay; label: string }[] = [
  { key: "hasParking", label: "Otopark" },
  { key: "hasDisabilityAccess", label: "Engelli erişimi" },
  { key: "hasElevator", label: "Asansör" },
  { key: "hasWifi", label: "Wifi" },
  { key: "hasValet", label: "Vale" },
  { key: "hasPlayground", label: "Çocuk oyun alanı" },
  { key: "hasCafeteria", label: "Kafeterya" },
  { key: "pharmacyNearby", label: "Eczane yakınında" },
];

async function trackClick(doctorId: string | undefined, field: "phoneClickCount" | "whatsappClickCount" | "directionsClickCount" | "appointmentClickCount") {
  if (!doctorId || !isFirebaseConfigured()) return;
  const db = getFirestoreDb();
  await updateDoc(doc(db, "doctors", doctorId), { [field]: increment(1) });
}

export function DoctorProfile({ doctor, locations = [], doctorId }: DoctorProfileProps) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const initials = doctor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const fullName = doctor.title ? `${doctor.title} ${doctor.name}` : doctor.name;

  const getTomorrowDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0] ?? "";
  };

  return (
    <div className="min-h-screen">
      {/* ── COVER HERO ── */}
      <div className="bg-gradient-to-br from-[#F0FDFA] via-teal-50 to-white border-b border-teal-100">
        <div className="container px-4 py-10 md:px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
            {/* Avatar */}
            <div className="shrink-0">
              <div className="relative">
                <Avatar className="h-28 w-28 rounded-2xl shadow-xl shadow-teal-900/20 md:h-32 md:w-32">
                  <AvatarImage src={doctor.avatarUrl ?? undefined} alt={fullName} className="rounded-2xl object-cover" />
                  <AvatarFallback className="rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-3xl font-bold text-white">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                {doctor.isFounder && (
                  <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#F59E0B] shadow-md" title="Kurucu Doktor">
                    <Award className="size-4 text-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-2xl font-extrabold text-slate-900 md:text-3xl">{fullName}</h1>
                  {doctor.isFounder && (
                    <Badge className="bg-amber-100 text-amber-700 border-amber-200 font-semibold text-xs">
                      Kurucu Doktor
                    </Badge>
                  )}
                </div>
                <p className="text-[#0F766E] font-semibold">{doctor.specialtyName}</p>
              </div>

              {/* Rating */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1.5">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className={`size-4 ${i <= Math.round(doctor.averageRating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
                  ))}
                  <span className="ml-1 font-bold text-slate-800">{doctor.averageRating.toFixed(1)}</span>
                  <span className="text-slate-400">({doctor.reviewCount} yorum)</span>
                </div>
              </div>

              {/* Meta row */}
              <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="size-4 text-[#0F766E]" />
                  {doctor.primaryDistrict}, {doctor.primaryCity}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="size-4 text-[#0F766E]" />
                  {doctor.experienceYears} yıl deneyim
                </div>
                {doctor.consultationFee && (
                  <div className="flex items-center gap-1.5">
                    <Building2 className="size-4 text-[#0F766E]" />
                    Muayene: <span className="font-semibold text-slate-800">{doctor.consultationFee.toLocaleString("tr-TR")} ₺</span>
                  </div>
                )}
                {doctor.onlineFee && (
                  <div className="flex items-center gap-1.5">
                    <Video className="size-4 text-[#0F766E]" />
                    Online: <span className="font-semibold text-slate-800">{doctor.onlineFee.toLocaleString("tr-TR")} ₺</span>
                  </div>
                )}
              </div>

              {/* Availability + CTA buttons */}
              {(() => {
                const primaryLoc = locations?.[0];
                const phoneRaw = primaryLoc?.phone?.trim?.() ?? "";
                const phoneDigits = phoneRaw.replace(/\D/g, "");
                const whatsappNumber =
                  phoneDigits.length >= 10
                    ? (phoneDigits.startsWith("90") ? phoneDigits : phoneDigits.startsWith("0") ? "90" + phoneDigits.slice(1) : "90" + phoneDigits)
                    : "";
                const addressForMaps = primaryLoc
                  ? [primaryLoc.address, primaryLoc.district, primaryLoc.city].filter(Boolean).join(", ")
                  : "";
                return (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      Bu hafta müsait
                    </span>
                    <Button
                      size="sm"
                      className="bg-[#F59E0B] text-white hover:bg-[#D97706] font-semibold shadow-md shadow-amber-500/20"
                      onClick={async () => {
                        await trackClick(doctorId, "appointmentClickCount");
                        router.push(`/dr/${doctor.slug}/randevu`);
                      }}
                    >
                      <Calendar className="mr-1.5 size-3.5" />
                      Randevu Al
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-teal-200 text-[#0F766E] hover:bg-teal-50"
                      disabled={!phoneRaw}
                      onClick={async () => {
                        if (!phoneRaw) return;
                        await trackClick(doctorId, "phoneClickCount");
                        window.location.href = `tel:${phoneRaw}`;
                      }}
                    >
                      <Phone className="mr-1.5 size-3.5" />
                      Ara
                    </Button>
                    {whatsappNumber && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20"
                        onClick={async () => {
                          await trackClick(doctorId, "whatsappClickCount");
                          window.open(`https://wa.me/${whatsappNumber}`, "_blank", "noopener,noreferrer");
                        }}
                      >
                        <MessageCircle className="mr-1.5 size-3.5" />
                        WhatsApp
                      </Button>
                    )}
                    {addressForMaps && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-blue-200 text-blue-600 hover:bg-blue-50"
                        onClick={async () => {
                          await trackClick(doctorId, "directionsClickCount");
                          window.open(
                            `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressForMaps)}`,
                            "_blank",
                            "noopener,noreferrer"
                          );
                        }}
                      >
                        <Navigation className="mr-1.5 size-3.5" />
                        Yol Tarifi
                      </Button>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Verified badges */}
            <div className="shrink-0 hidden lg:flex flex-col gap-2">
              {[
                { icon: CheckCircle, text: "Diploma doğrulanmış" },
                { icon: Shield, text: `${doctor.reviewCount} doğrulanmış yorum` },
                { icon: Award, text: "Profil %100 tamamlanmış" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 rounded-lg bg-white border border-teal-100 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm">
                  <item.icon className="size-4 text-emerald-500 shrink-0" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="container px-4 py-8 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

          {/* Left: Tabs */}
          <div className="min-w-0">
            <Tabs defaultValue="hakkimda">
              <TabsList className="mb-6 h-auto w-full justify-start gap-1 rounded-xl bg-slate-100/80 p-1">
                {["hakkimda", "tedaviler", "yorumlar", "konum"].map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="rounded-lg px-4 py-2 text-sm font-medium capitalize data-[state=active]:bg-white data-[state=active]:text-[#0F766E] data-[state=active]:shadow-sm"
                  >
                    {tab === "hakkimda" ? "Hakkında" : tab === "tedaviler" ? "Tedaviler" : tab === "yorumlar" ? "Yorumlar" : "Konum"}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* ─ Hakkında ─ */}
              <TabsContent value="hakkimda" className="space-y-6">
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-bold text-slate-900">Hakkımda</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {doctor.bio ?? "Profil bilgisi henüz eklenmemiş."}
                  </p>
                </div>

                {(doctor.education?.length ?? 0) > 0 && (
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 font-bold text-slate-900 flex items-center gap-2">
                    <GraduationCap className="size-5 text-[#0F766E]" />
                    Eğitim
                  </h3>
                  <div className="space-y-4">
                    {(doctor.education ?? []).map((edu, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[#0F766E]">
                          <GraduationCap className="size-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-sm">{edu.degree}</p>
                          <p className="text-sm text-slate-500">{edu.school}</p>
                          <p className="text-xs text-slate-400">{edu.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                )}

                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 font-bold text-slate-900 flex items-center gap-2">
                    <Languages className="size-5 text-[#0F766E]" />
                    Diller
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(doctor.languages && doctor.languages.length > 0 ? doctor.languages : ["Türkçe"]).map((lang) => (
                      <span key={lang} className="rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-sm text-[#0F766E] font-medium">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* ─ Tedaviler ─ */}
              <TabsContent value="tedaviler" className="space-y-4">
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-bold text-slate-900">Tedaviler</h3>
                  <div className="flex flex-wrap gap-2">
                    {(doctor.treatments && doctor.treatments.length > 0 ? doctor.treatments : []).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-[#0F766E]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {(!doctor.treatments || doctor.treatments.length === 0) && (
                    <p className="text-sm text-slate-500">Henüz tedavi bilgisi eklenmemiş.</p>
                  )}
                </div>
              </TabsContent>

              {/* ─ Yorumlar ─ */}
              <TabsContent value="yorumlar" className="space-y-5">
                {/* Rating summary */}
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    <div className="text-center shrink-0">
                      <p className="text-6xl font-extrabold text-slate-900">{doctor.averageRating.toFixed(1)}</p>
                      <div className="mt-2 flex justify-center gap-0.5">
                        {[1,2,3,4,5].map((i) => (
                          <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{doctor.reviewCount} doğrulanmış yorum</p>
                    </div>
                    <div className="flex-1 space-y-2">
                      {([5,4,3,2,1] as const).map((n) => <StarRow key={n} count={n} />)}
                    </div>
                    <div className="space-y-2 shrink-0">
                      <RatingBar label="Dakiklik" value={4} />
                      <RatingBar label="İlgi" value={5} />
                      <RatingBar label="Bilgilendirme" value={5} />
                      <RatingBar label="Temizlik" value={5} />
                    </div>
                  </div>
                </div>

                {/* Review list */}
                {MOCK_REVIEWS.map((review) => (
                  <div key={review.id} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-[#0F766E]">
                          {review.patient[0]}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{review.patient}</p>
                          <p className="text-xs text-slate-400">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map((i) => (
                          <Star key={i} className={`size-3.5 ${i <= review.rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
                    {review.doctorReply && (
                      <div className="mt-4 rounded-xl bg-teal-50 border border-teal-100 p-4">
                        <p className="text-xs font-semibold text-[#0F766E] mb-1">Doktor Yanıtı</p>
                        <p className="text-sm text-slate-600">{review.doctorReply}</p>
                      </div>
                    )}
                  </div>
                ))}
              </TabsContent>

              {/* ─ Konum ─ */}
              <TabsContent value="konum" className="space-y-4">
                {locations.length === 0 ? (
                  <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center">
                    <MapPin className="mx-auto size-12 text-slate-300" />
                    <p className="mt-3 text-slate-500">Adres bilgisi henüz eklenmemiş.</p>
                    <p className="text-sm text-slate-400">{doctor.primaryDistrict}, {doctor.primaryCity}</p>
                  </div>
                ) : (
                  locations.map((loc, idx) => {
                    const activeFacilities = FACILITY_LABELS.filter((f) => loc[f.key]);
                    const mapQuery = [loc.address, loc.district, loc.city].filter(Boolean).join(", ");
                    return (
                      <div key={idx} className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                        <div className="p-6 space-y-4">
                          <div>
                            {loc.name && <p className="font-semibold text-slate-900">{loc.name}</p>}
                            <div className="flex items-start gap-3 mt-2">
                              <MapPin className="size-4 mt-0.5 shrink-0 text-[#0F766E]" />
                              <div>
                                {(loc.address || loc.district || loc.city) && (
                                  <p className="text-sm font-medium text-slate-800">
                                    {[loc.address, loc.district, loc.city].filter(Boolean).join(", ")}
                                  </p>
                                )}
                                {loc.phone && (
                                  <p className="text-sm text-slate-600 mt-1">Tel: {loc.phone}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          {mapQuery ? (
                            <div className="rounded-xl overflow-hidden border border-slate-100">
                              <iframe
                                title={`Harita: ${loc.name || mapQuery}`}
                                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                                width="100%"
                                height="300"
                                style={{ border: 0, borderRadius: 12 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full"
                              />
                            </div>
                          ) : (
                            <div className="rounded-xl border border-slate-100 bg-slate-50 p-6 text-center">
                              <MapPin className="mx-auto size-10 text-slate-300" />
                              <p className="mt-2 text-sm text-slate-500">Konum bilgisi henüz eklenmemiş.</p>
                            </div>
                          )}
                          {loc.publicTransportInfo && (
                            <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3">
                              <Bus className="size-4 shrink-0 text-[#0F766E] mt-0.5" />
                              <p className="text-sm text-slate-700">{loc.publicTransportInfo}</p>
                            </div>
                          )}
                          {activeFacilities.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                              {activeFacilities.map((f) => (
                                <div key={f.key} className="flex items-center gap-2 rounded-xl bg-teal-50 p-3">
                                  {f.key === "hasParking" && <Car className="size-4 text-[#0F766E]" />}
                                  {f.key === "hasDisabilityAccess" && <Accessibility className="size-4 text-[#0F766E]" />}
                                  {(f.key === "hasElevator" || f.key === "hasWifi" || f.key === "hasValet" || f.key === "hasPlayground" || f.key === "hasCafeteria" || f.key === "pharmacyNearby") && (
                                    <CheckCircle className="size-4 text-[#0F766E]" />
                                  )}
                                  <p className="text-xs font-medium text-slate-700">{f.label}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Right: Appointment Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-20 space-y-4">
              <div className="rounded-2xl border border-teal-100 bg-white p-5 shadow-lg shadow-teal-900/5">
                <h3 className="mb-4 font-bold text-slate-900">Hızlı Randevu</h3>

                <div className="space-y-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-500 uppercase tracking-wider">Tarih</label>
                    <input
                      type="date"
                      min={getTomorrowDate()}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-500 uppercase tracking-wider">Müsait Saatler</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {AVAILABLE_TIMES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTime(t)}
                          className={`rounded-lg border py-2 text-xs font-medium transition-all ${
                            selectedTime === t
                              ? "border-[#0F766E] bg-[#0F766E] text-white"
                              : "border-slate-200 text-slate-600 hover:border-teal-300 hover:text-[#0F766E]"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl shadow-md shadow-amber-500/20"
                    onClick={async () => {
                      await trackClick(doctorId, "appointmentClickCount");
                      router.push(`/dr/${doctor.slug}/randevu`);
                    }}
                  >
                    Randevu Al <ChevronRight className="ml-1 size-4" />
                  </Button>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-500">
                  <div className="flex justify-between">
                    <span>Yüz yüze muayene</span>
                    <span className="font-semibold text-slate-700">{doctor.consultationFee?.toLocaleString("tr-TR")} ₺</span>
                  </div>
                  {doctor.onlineFee && (
                    <div className="flex justify-between">
                      <span>Online görüşme</span>
                      <span className="font-semibold text-slate-700">{doctor.onlineFee.toLocaleString("tr-TR")} ₺</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Profile status card */}
              <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0F766E]">Profil Durumu</h4>
                <div className="space-y-2.5">
                  {[
                    "Diploma doğrulanmış",
                    `${doctor.reviewCount} doğrulanmış hasta yorumu`,
                    "Profil %100 tamamlanmış",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle className="size-4 shrink-0 text-emerald-500" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

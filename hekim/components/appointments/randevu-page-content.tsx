"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, query, where, getDocs } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { ChevronLeft, Star, MapPin, Clock, CheckCircle, Shield } from "lucide-react";
import { AppointmentBooking } from "@/components/appointments/appointment-booking";
import type { Doctor } from "@/types";

interface RandevuPageContentProps {
  slug: string;
}

export function RandevuPageContent({ slug }: RandevuPageContentProps) {
  const [doctor, setDoctor] = useState<(Doctor & { id: string }) | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    getDocs(query(collection(db, "doctors"), where("slug", "==", slug)))
      .then((snap) => {
        if (!snap.empty) {
          const d = snap.docs[0];
          setDoctor({ id: d.id, ...(d.data() as Doctor) });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center text-slate-500">
        Yükleniyor...
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-[300px] flex flex-col items-center justify-center gap-4 text-slate-500">
        <p>Doktor bulunamadı.</p>
        <Link href="/ara" className="text-[#0F766E] font-medium hover:underline">Doktor ara</Link>
      </div>
    );
  }

  const initials = doctor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white">
      <div className="container px-4 py-8 md:px-6">
        <Link
          href={`/dr/${slug}`}
          className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#0F766E] transition-colors"
        >
          <ChevronLeft className="size-4" />
          Doktor profiline dön
        </Link>

        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          {/* Sol: Doktor kartı — tümü tıklanabilir */}
          <div className="space-y-4">
            <Link
              href={`/dr/${slug}`}
              className="block rounded-2xl border border-teal-100 bg-white p-6 shadow-md shadow-teal-900/5 transition-shadow hover:shadow-lg"
            >
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-xl font-bold text-white shadow-md">
                  {initials}
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">{doctor.name}</h2>
                  <p className="text-sm font-medium text-[#0F766E]">{doctor.specialtyName}</p>
                </div>
              </div>
              <div className="space-y-2.5 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Star className="size-4 fill-amber-400 text-amber-400 shrink-0" />
                  <span className="font-semibold text-slate-800">{doctor.averageRating?.toFixed(1) ?? "0"}</span>
                  <span className="text-slate-400">({doctor.reviewCount ?? 0} yorum)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-[#0F766E] shrink-0" />
                  {doctor.primaryDistrict}, {doctor.primaryCity}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-[#0F766E] shrink-0" />
                  {doctor.experienceYears ?? 0} yıl deneyim
                </div>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Yüz yüze muayene</span>
                  <span className="font-bold text-slate-900">
                    {(doctor.consultationFee ?? 0).toLocaleString("tr-TR")} ₺
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Online görüşme</span>
                  <span className="font-bold text-slate-900">
                    {(doctor.onlineFee ?? 0).toLocaleString("tr-TR")} ₺
                  </span>
                </div>
              </div>
            </Link>

            <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 space-y-3">
              {[
                { icon: CheckCircle, text: "Randevunuz doktor onayından sonra kesinleşir" },
                { icon: Shield, text: "Kişisel bilgileriniz KVKK kapsamında korunur" },
                { icon: Clock, text: "Ücretsiz iptal — 24 saat öncesine kadar" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-2.5 text-xs text-slate-600">
                  <item.icon className="size-4 shrink-0 text-[#0F766E] mt-0.5" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-md shadow-teal-900/5 md:p-8">
            <AppointmentBooking
              doctorSlug={slug}
              doctorName={doctor.name}
              doctorId={doctor.id}
              consultationFee={doctor.consultationFee}
              onlineFee={doctor.onlineFee}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

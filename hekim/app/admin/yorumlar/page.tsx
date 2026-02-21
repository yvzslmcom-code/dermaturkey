"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Star, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

type ReviewStatus = "pending" | "approved" | "rejected";

const ALL_REVIEWS = [
  { id: 1, patient: "Merve Y.", doctor: "Uzm. Dr. Ayşe Kaya",    rating: 5, comment: "Çok ilgili ve açıklayıcıydı. Akne tedavim çok kısa sürede sonuç verdi. Kesinlikle tavsiye ederim.",         date: "2s önce",   status: "pending"  as ReviewStatus },
  { id: 2, patient: "Ahmet K.", doctor: "Prof. Dr. Mehmet Öz",    rating: 4, comment: "Muayene iyi geçti, biraz bekleme oldu ama değdi. Doktor çok bilgiliydi.",                                    date: "5s önce",   status: "pending"  as ReviewStatus },
  { id: 3, patient: "Selin A.", doctor: "Uzm. Dr. Zeynep Arslan", rating: 2, comment: "Beklentimi karşılamadı. Daha fazla ilgi bekliyordum. Randevu saatinde 45 dakika bekledim.",                  date: "1s önce",   status: "pending"  as ReviewStatus },
  { id: 4, patient: "Berk K.",  doctor: "Uzm. Dr. Ayşe Kaya",    rating: 5, comment: "Harika bir uzman, kesinlikle tavsiye ederim herkese. Cilt lekem tamamen geçti.",                              date: "3s önce",   status: "pending"  as ReviewStatus },
  { id: 5, patient: "Özge D.",  doctor: "Doç. Dr. Burak Çelik",  rating: 1, comment: "Çok kötü bir deneyimdi. Doktor ilgisizdi ve randevu iptali yapıldı. Para iadesi yapılmadı.",                  date: "4s önce",   status: "pending"  as ReviewStatus },
  { id: 6, patient: "Emre Ş.", doctor: "Uzm. Dr. Ayşe Kaya",     rating: 5, comment: "PRP tedavisi sonrası saçlarım çok dolgunlaştı. Süreç başından sonuna çok profesyoneldi.",                     date: "1 gün önce",status: "approved" as ReviewStatus },
  { id: 7, patient: "Ceren A.", doctor: "Prof. Dr. Mehmet Öz",   rating: 4, comment: "Botoks uygulaması çok doğal ve başarılı oldu. Tekrar gideceğim.",                                             date: "2 gün önce",status: "approved" as ReviewStatus },
  { id: 8, patient: "Volkan T.",doctor: "Uzm. Dr. Zeynep Arslan", rating: 1, comment: "Bu doktor berbat!!! Kimseye tavsiye etmiyorum. Saçmalık!!! Şikayet edeceğim.",                               date: "3 gün önce",status: "rejected" as ReviewStatus },
];

const STATUS_STYLE: Record<ReviewStatus, string> = {
  pending:  "bg-amber-50 text-amber-600 border-amber-200",
  approved: "bg-emerald-50 text-emerald-600 border-emerald-200",
  rejected: "bg-red-50 text-red-500 border-red-200",
};
const STATUS_LABEL: Record<ReviewStatus, string> = {
  pending: "Bekliyor", approved: "Onaylı", rejected: "Reddedildi",
};

export default function AdminYorumlarPage() {
  const [filter, setFilter] = useState<"all" | ReviewStatus>("all");

  const filtered = ALL_REVIEWS.filter((r) => filter === "all" || r.status === filter);
  const counts = {
    all: ALL_REVIEWS.length,
    pending: ALL_REVIEWS.filter((r) => r.status === "pending").length,
    approved: ALL_REVIEWS.filter((r) => r.status === "approved").length,
    rejected: ALL_REVIEWS.filter((r) => r.status === "rejected").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Yorum Moderasyonu</h1>
        <p className="mt-1 text-sm text-slate-400">Hasta yorumlarını inceleyin, onaylayın veya reddedin</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "approved", "rejected"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              filter === f
                ? "bg-[#0F766E] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:border-teal-200 hover:text-[#0F766E]"
            }`}
          >
            {f === "all" ? "Tümü" : STATUS_LABEL[f]}
            <span className={`ml-2 rounded-full px-1.5 py-0.5 text-xs font-bold ${filter === f ? "bg-white/20" : "bg-slate-100"}`}>
              {counts[f]}
            </span>
          </button>
        ))}
      </div>

      {/* Reviews list */}
      <div className="space-y-3">
        {filtered.map((review) => {
          const isLowRating = review.rating <= 2;
          return (
            <div
              key={review.id}
              className={`rounded-2xl border bg-white p-5 shadow-sm transition-colors ${
                isLowRating && review.status === "pending"
                  ? "border-red-200 bg-red-50/30"
                  : "border-slate-100"
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                {/* Left */}
                <div className="flex-1 min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-[#0F766E]">
                      {review.patient[0]}
                    </div>
                    <span className="text-sm font-bold text-slate-800">{review.patient}</span>
                    <span className="text-xs text-slate-400">→</span>
                    <span className="text-xs font-medium text-[#0F766E]">{review.doctor}</span>
                    <span className="ml-auto text-xs text-slate-400">{review.date}</span>
                  </div>

                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} className={`size-3.5 ${i <= review.rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-slate-600">{review.rating}/5</span>
                    {isLowRating && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 border border-red-200 px-2 py-0.5 text-xs font-semibold text-red-500">
                        <AlertTriangle className="size-3" /> Düşük puan
                      </span>
                    )}
                    <span className={`ml-auto rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[review.status]}`}>
                      {STATUS_LABEL[review.status]}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
                </div>

                {/* Actions */}
                {review.status === "pending" && (
                  <div className="flex shrink-0 gap-2 sm:flex-col">
                    <Button size="sm" className="flex-1 sm:flex-none bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs px-4">
                      <CheckCircle className="size-3.5 mr-1.5" /> Onayla
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none border-red-200 text-red-400 hover:bg-red-50 rounded-xl text-xs px-4">
                      <XCircle className="size-3.5 mr-1.5" /> Reddet
                    </Button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

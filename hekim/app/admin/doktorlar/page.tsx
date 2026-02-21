"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Eye, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Status = "pending" | "approved" | "rejected";

const ALL_DOCTORS = [
  { id: 1,  name: "Ayşe Kaya",    title: "Uzm. Dr.", city: "İstanbul", district: "Kadıköy",   date: "15 Şub", hasDiploma: true,  status: "approved" as Status, rating: 4.9, reviews: 127 },
  { id: 2,  name: "Mehmet Öztürk",title: "Prof. Dr.",city: "İstanbul", district: "Beşiktaş",  date: "14 Şub", hasDiploma: true,  status: "approved" as Status, rating: 4.8, reviews: 203 },
  { id: 3,  name: "Kemal Aydın",  title: "Uzm. Dr.", city: "İstanbul", district: "Şişli",     date: "20 Şub", hasDiploma: true,  status: "pending"  as Status, rating: 0,   reviews: 0   },
  { id: 4,  name: "Hande Çelik",  title: "Uzm. Dr.", city: "Ankara",   district: "Çankaya",   date: "19 Şub", hasDiploma: true,  status: "pending"  as Status, rating: 0,   reviews: 0   },
  { id: 5,  name: "Serhan Yıldız",title: "Doç. Dr.", city: "İstanbul", district: "Kadıköy",   date: "19 Şub", hasDiploma: false, status: "pending"  as Status, rating: 0,   reviews: 0   },
  { id: 6,  name: "Lale Öztürk",  title: "Uzm. Dr.", city: "İzmir",    district: "Karşıyaka", date: "18 Şub", hasDiploma: true,  status: "pending"  as Status, rating: 0,   reviews: 0   },
  { id: 7,  name: "Zeynep Arslan", title: "Uzm. Dr.",city: "İstanbul", district: "Şişli",     date: "10 Şub", hasDiploma: true,  status: "approved" as Status, rating: 4.9, reviews: 89  },
  { id: 8,  name: "Burak Çelik",  title: "Doç. Dr.", city: "İstanbul", district: "Ataşehir",  date: "8 Şub",  hasDiploma: true,  status: "approved" as Status, rating: 4.7, reviews: 156 },
  { id: 9,  name: "Deniz Kurt",   title: "Dr.",       city: "Ankara",   district: "Ümitköy",   date: "5 Şub",  hasDiploma: true,  status: "rejected" as Status, rating: 0,   reviews: 0   },
  { id: 10, name: "Selin Koç",    title: "Uzm. Dr.", city: "İzmir",    district: "Konak",     date: "3 Şub",  hasDiploma: false, status: "rejected" as Status, rating: 0,   reviews: 0   },
];

const STATUS_STYLE: Record<Status, string> = {
  pending:  "bg-amber-50 text-amber-600 border-amber-200",
  approved: "bg-emerald-50 text-emerald-600 border-emerald-200",
  rejected: "bg-red-50 text-red-500 border-red-200",
};
const STATUS_LABEL: Record<Status, string> = {
  pending: "Bekliyor", approved: "Onaylı", rejected: "Reddedildi",
};

export default function AdminDoktorlarPage() {
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [query, setQuery] = useState("");

  const filtered = ALL_DOCTORS.filter((d) => {
    if (filter !== "all" && d.status !== filter) return false;
    if (query && !d.name.toLowerCase().includes(query.toLowerCase()) && !d.city.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const counts = {
    all: ALL_DOCTORS.length,
    pending: ALL_DOCTORS.filter((d) => d.status === "pending").length,
    approved: ALL_DOCTORS.filter((d) => d.status === "approved").length,
    rejected: ALL_DOCTORS.filter((d) => d.status === "rejected").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Doktor Yönetimi</h1>
        <p className="mt-1 text-sm text-slate-400">Tüm doktor başvuruları ve aktif profiller</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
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

        <div className="relative ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="İsim veya şehir ara..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 pl-9 w-52 border-slate-200 text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-50">
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <Filter className="size-8 text-slate-300" />
              <p className="text-sm text-slate-400">Sonuç bulunamadı</p>
            </div>
          )}
          {filtered.map((doc) => (
            <div key={doc.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-sm font-bold text-white">
                {doc.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-slate-900">{doc.title} {doc.name}</p>
                  {!doc.hasDiploma && (
                    <span className="rounded-full bg-red-50 border border-red-200 px-2 py-0.5 text-xs text-red-500">Diploma eksik</span>
                  )}
                </div>
                <p className="text-xs text-slate-400">{doc.district}, {doc.city} · Başvuru: {doc.date}</p>
              </div>

              {doc.status === "approved" && doc.reviews > 0 && (
                <div className="hidden items-center gap-1 text-xs text-slate-500 sm:flex">
                  <span className="font-semibold text-amber-500">★ {doc.rating}</span>
                  <span>({doc.reviews})</span>
                </div>
              )}

              <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[doc.status]}`}>
                {STATUS_LABEL[doc.status]}
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <Button size="sm" variant="outline" className="h-7 px-2.5 text-xs border-slate-200 text-slate-500 hover:text-[#0F766E]">
                  <Eye className="size-3.5 mr-1" /> Gör
                </Button>
                {doc.status === "pending" && (
                  <>
                    <Button size="sm" className="h-7 px-2.5 rounded-lg bg-[#0F766E] hover:bg-[#0D6862] text-white text-xs">
                      <CheckCircle className="size-3.5 mr-1" /> Onayla
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 px-2.5 rounded-lg text-xs border-red-200 text-red-400 hover:bg-red-50">
                      <XCircle className="size-3.5 mr-1" /> Reddet
                    </Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

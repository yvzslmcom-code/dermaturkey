"use client";

import Link from "next/link";
import {
  Users, UserCheck, UserX, MessageSquare, Calendar,
  TrendingUp, ChevronRight, CheckCircle, XCircle,
  Clock, Star, ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const STATS = [
  { icon: Users,        label: "Toplam Kullanıcı",   value: "2.847",  sub: "+124 bu ay",   color: "bg-blue-50 text-blue-600",     trend: "+5%" },
  { icon: UserCheck,    label: "Onaylı Doktor",       value: "183",    sub: "Yayında",       color: "bg-teal-50 text-[#0F766E]",    trend: "+12" },
  { icon: UserX,        label: "Onay Bekleyen",       value: "7",      sub: "İnceleme gerekli", color: "bg-amber-50 text-amber-600", trend: "Acil" },
  { icon: MessageSquare,label: "Bekleyen Yorum",      value: "23",     sub: "Moderasyon",    color: "bg-purple-50 text-purple-600", trend: "23" },
  { icon: Calendar,     label: "Toplam Randevu",      value: "50.284", sub: "Tüm zamanlar",  color: "bg-emerald-50 text-emerald-600", trend: "+8%" },
  { icon: TrendingUp,   label: "Bu Ay Gelir",         value: "₺84.2K", sub: "Abonelik",      color: "bg-rose-50 text-rose-500",     trend: "+22%" },
];

const PENDING_DOCTORS = [
  { id: 1, name: "Dr. Kemal Aydın",    title: "Uzm. Dr.", city: "İstanbul", district: "Şişli",     date: "20 Şub", hasDiploma: true  },
  { id: 2, name: "Dr. Hande Çelik",    title: "Uzm. Dr.", city: "Ankara",   district: "Çankaya",   date: "19 Şub", hasDiploma: true  },
  { id: 3, name: "Dr. Serhan Yıldız",  title: "Doç. Dr.", city: "İstanbul", district: "Kadıköy",   date: "19 Şub", hasDiploma: false },
  { id: 4, name: "Dr. Lale Öztürk",    title: "Uzm. Dr.", city: "İzmir",    district: "Karşıyaka", date: "18 Şub", hasDiploma: true  },
];

const PENDING_REVIEWS = [
  { id: 1, patient: "A. Yılmaz", doctor: "Uzm. Dr. Ayşe Kaya",   rating: 5, comment: "Çok ilgili ve açıklayıcıydı. Tedavim başarılı oldu.",      date: "2s önce"  },
  { id: 2, patient: "M. Demir",  doctor: "Prof. Dr. Mehmet Öz",   rating: 4, comment: "Muayene iyi geçti, biraz bekleme oldu ama değdi.",          date: "5s önce"  },
  { id: 3, patient: "S. Arslan", doctor: "Uzm. Dr. Zeynep Arslan", rating: 2, comment: "Beklentimi karşılamadı, daha fazla ilgi bekliyordum.",      date: "1s önce"  },
  { id: 4, patient: "B. Koç",    doctor: "Uzm. Dr. Ayşe Kaya",   rating: 5, comment: "Harika bir uzman, kesinlikle tavsiye ederim herkese.",       date: "3s önce"  },
];

const ACTIVITY = [
  { icon: UserCheck,    text: "Dr. Fatma Demir onaylandı",           time: "10 dk önce", color: "text-emerald-500" },
  { icon: MessageSquare,text: "3 yeni yorum moderasyon bekliyor",    time: "25 dk önce", color: "text-purple-500"  },
  { icon: Users,        text: "Yeni hasta kaydı: Merve Yılmaz",      time: "1s önce",    color: "text-blue-500"    },
  { icon: Calendar,     text: "Bu gün 47 randevu oluşturuldu",       time: "2s önce",    color: "text-teal-500"    },
  { icon: UserX,        text: "Dr. Serhan Yıldız başvurusu beklyor", time: "3s önce",    color: "text-amber-500"   },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Genel Bakış</h1>
        <p className="mt-1 text-sm text-slate-400">DermaTurkey platform yönetimi</p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${s.color}`}>
                <s.icon className="size-4" />
              </div>
              <span className="text-xs font-semibold text-slate-400">{s.trend}</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
            <p className="mt-0.5 text-xs font-medium text-slate-600">{s.label}</p>
            <p className="text-xs text-slate-400">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-6">

          {/* Pending doctors */}
          <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-slate-900">Onay Bekleyen Doktorlar</h2>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-600">{PENDING_DOCTORS.length}</span>
              </div>
              <Button variant="ghost" size="sm" asChild className="text-xs text-[#0F766E]">
                <Link href="/admin/doktorlar" className="flex items-center gap-1">Tümü <ChevronRight className="size-3.5" /></Link>
              </Button>
            </div>
            <div className="divide-y divide-slate-50">
              {PENDING_DOCTORS.map((doc) => (
                <div key={doc.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50/50 transition-colors">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-xs font-bold text-white">
                    {doc.name.split(" ").slice(-1)[0]?.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800">{doc.name}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{doc.title}</span>
                      <span>·</span>
                      <span>{doc.district}, {doc.city}</span>
                      <span>·</span>
                      <span>{doc.date}</span>
                    </div>
                  </div>
                  <span className={`shrink-0 text-xs font-medium flex items-center gap-1 ${doc.hasDiploma ? "text-emerald-500" : "text-red-400"}`}>
                    {doc.hasDiploma ? <CheckCircle className="size-3.5" /> : <XCircle className="size-3.5" />}
                    {doc.hasDiploma ? "Diploma var" : "Diploma yok"}
                  </span>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" className="h-7 rounded-lg bg-[#0F766E] hover:bg-[#0D6862] text-white text-xs px-3">Onayla</Button>
                    <Button size="sm" variant="outline" className="h-7 rounded-lg text-xs px-3 border-red-200 text-red-400 hover:bg-red-50">Reddet</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending reviews */}
          <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-slate-900">Bekleyen Yorumlar</h2>
                <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs font-bold text-purple-600">{PENDING_REVIEWS.length}</span>
              </div>
              <Button variant="ghost" size="sm" asChild className="text-xs text-[#0F766E]">
                <Link href="/admin/yorumlar" className="flex items-center gap-1">Tümü <ChevronRight className="size-3.5" /></Link>
              </Button>
            </div>
            <div className="divide-y divide-slate-50">
              {PENDING_REVIEWS.map((r) => (
                <div key={r.id} className="flex items-start gap-4 px-6 py-4 hover:bg-slate-50/50 transition-colors">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                    {r.patient[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-slate-800">{r.patient}</span>
                      <span className="text-xs text-slate-400">→ {r.doctor}</span>
                      <span className="ml-auto text-xs text-slate-400 shrink-0">{r.date}</span>
                    </div>
                    <div className="mb-1.5 flex gap-0.5">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} className={`size-3 ${i <= r.rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
                      ))}
                      {r.rating <= 2 && (
                        <span className="ml-2 rounded-full bg-red-50 border border-red-200 px-2 py-0.5 text-xs text-red-500 font-medium">Düşük puan</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1">{r.comment}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" className="h-7 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs px-3">Onayla</Button>
                    <Button size="sm" variant="outline" className="h-7 rounded-lg text-xs px-3 border-red-200 text-red-400 hover:bg-red-50">Reddet</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity feed */}
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden h-fit">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-bold text-slate-900">Son Aktivite</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                <div className={`mt-0.5 shrink-0 ${a.color}`}>
                  <a.icon className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700 leading-relaxed">{a.text}</p>
                  <p className="mt-0.5 text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="size-3" />{a.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick links */}
          <div className="border-t border-slate-100 p-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Hızlı Erişim</p>
            {[
              { label: "Tüm doktorları gör", href: "/admin/doktorlar" },
              { label: "Yorum moderasyonu", href: "/admin/yorumlar" },
              { label: "Finans raporu", href: "/admin/finans" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0F766E] transition-colors"
              >
                {l.label}
                <ArrowUpRight className="size-3.5 text-slate-300" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

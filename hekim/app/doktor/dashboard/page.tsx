"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { removeUndefined } from "@/lib/utils";
import { useAuthContext } from "@/lib/firebase/auth-context";
import {
  LayoutDashboard,
  User,
  Calendar,
  ClipboardList,
  MessageSquare,
  CreditCard,
  Eye,
  Phone,
  Star,
  TrendingUp,
  CheckCircle,
  Clock,
  XCircle,
  ChevronRight,
  Loader2,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Appointment, Review } from "@/types";

const STATUS_CONFIG = {
  pending: {
    label: "Bekliyor",
    color: "bg-amber-50 text-amber-600 border-amber-200",
    icon: Clock,
  },
  confirmed: {
    label: "Onaylı",
    color: "bg-blue-50 text-blue-600 border-blue-200",
    icon: CheckCircle,
  },
  completed: {
    label: "Tamamlandı",
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    icon: CheckCircle,
  },
  cancelled: {
    label: "İptal",
    color: "bg-red-50 text-red-500 border-red-200",
    icon: XCircle,
  },
  no_show: {
    label: "Gelmedi",
    color: "bg-red-50 text-red-500 border-red-200",
    icon: XCircle,
  },
};

function formatDate(ts: { toDate: () => Date }) {
  return ts.toDate().toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });
}

export default function DoktorDashboardPage() {
  const { user, userProfile } = useAuthContext();
  const [stats, setStats] = useState({
    viewCount: 0,
    appointmentClickCount: 0,
    phoneClickCount: 0,
    whatsappClickCount: 0,
    directionsClickCount: 0,
    averageRating: 0,
    reviewCount: 0,
  });
  const [appointments, setAppointments] = useState<(Appointment & { id: string })[]>([]);
  const [reviews, setReviews] = useState<(Review & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const displayName =
    userProfile?.name ?? user?.displayName ?? user?.email?.split("@")[0] ?? "Doktor";
  const welcomeName = displayName.split(/\s+/).slice(0, 2).join(" ");

  useEffect(() => {
    if (!user?.uid || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    const uid = user.uid;

    Promise.all([
      getDoc(doc(db, "doctors", uid)),
      getDocs(
        query(
          collection(db, "appointments"),
          where("doctorId", "==", uid),
          orderBy("date", "desc")
        )
      ).catch(() => ({ forEach: () => {} })),
      getDocs(
        query(
          collection(db, "reviews"),
          where("doctorId", "==", uid),
          orderBy("createdAt", "desc")
        )
      ).catch(() => ({ forEach: () => {} })),
    ])
      .then(([doctorSnap, aptSnap, revSnap]) => {
        const doctorData = doctorSnap.exists() ? doctorSnap.data() : {};
        setStats({
          viewCount: doctorData.viewCount ?? 0,
          appointmentClickCount: doctorData.appointmentClickCount ?? 0,
          phoneClickCount: doctorData.phoneClickCount ?? 0,
          whatsappClickCount: doctorData.whatsappClickCount ?? 0,
          directionsClickCount: doctorData.directionsClickCount ?? 0,
          averageRating: doctorData.averageRating ?? 0,
          reviewCount: doctorData.reviewCount ?? 0,
        });

        const aptList: (Appointment & { id: string })[] = [];
        aptSnap.forEach((d) => aptList.push({ id: d.id, ...(d.data() as Appointment) }));
        setAppointments(aptList);

        const revList: (Review & { id: string })[] = [];
        revSnap.forEach((d) => revList.push({ id: d.id, ...(d.data() as Review) }));
        setReviews(revList);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user?.uid]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  async function updateAppointmentStatus(aptId: string, status: "confirmed" | "cancelled") {
    if (!isFirebaseConfigured()) return;
    setUpdatingId(aptId);
    try {
      const db = getFirestoreDb();
      await updateDoc(doc(db, "appointments", aptId), removeUndefined({
        status,
        updatedAt: serverTimestamp(),
      }));
      setAppointments((prev) =>
        prev.map((a) => (a.id === aptId ? { ...a, status } : a))
      );
      setToast({
        message: status === "confirmed" ? "Randevu onaylandı." : "Randevu reddedildi.",
        type: "success",
      });
    } catch {
      setToast({ message: "İşlem başarısız.", type: "error" });
    } finally {
      setUpdatingId(null);
    }
  }

  const STATS_CARDS_ROW1 = [
    {
      icon: Eye,
      label: "Profil Görüntülenme",
      value: String(stats.viewCount),
      sub: "Toplam",
      iconColor: "text-blue-600",
    },
    {
      icon: ClipboardList,
      label: "Randevu Tıklaması",
      value: String(stats.appointmentClickCount),
      sub: "Toplam",
      iconColor: "text-[#0F766E]",
    },
    {
      icon: Phone,
      label: "Telefon Tıklaması",
      value: String(stats.phoneClickCount),
      sub: "Toplam",
      iconColor: "text-purple-600",
    },
    {
      icon: MessageSquare,
      label: "WhatsApp Tıklaması",
      value: String(stats.whatsappClickCount),
      sub: "Toplam",
      iconColor: "text-emerald-600",
    },
  ];

  const STATS_CARDS_ROW2 = [
    {
      icon: Navigation,
      label: "Yol Tarifi Tıklaması",
      value: String(stats.directionsClickCount),
      sub: "Toplam",
      iconColor: "text-blue-600",
    },
    {
      icon: Star,
      label: "Ortalama Puan",
      value: stats.averageRating > 0 ? stats.averageRating.toFixed(1) : "0",
      sub: `${stats.reviewCount} yorum`,
      iconColor: "text-amber-600",
    },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-4 right-4 z-50 rounded-lg px-4 py-3 text-sm font-medium shadow-lg ${
            toast.type === "success" ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Profile completion banner */}
      <div className="flex items-center justify-between rounded-2xl border border-teal-100 bg-gradient-to-r from-[#F0FDFA] to-white px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white">
            <TrendingUp className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Profiliniz tamamlanmış</p>
            <p className="text-xs text-slate-500">Profiliniz arama sonuçlarında görünüyor.</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS_CARDS_ROW1.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100">
                <stat.icon className={`size-4 ${stat.iconColor}`} />
              </div>
              <p className="text-2xl font-extrabold text-slate-900">{stat.value}</p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="text-xs text-slate-400">{stat.sub}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-2">
          {STATS_CARDS_ROW2.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100">
                <stat.icon className={`size-4 ${stat.iconColor}`} />
              </div>
              <p className="text-2xl font-extrabold text-slate-900">{stat.value}</p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="text-xs text-slate-400">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent appointments + reviews */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-bold text-slate-900">Son Randevular</h2>
            <Button variant="ghost" size="sm" asChild className="text-xs text-[#0F766E] hover:text-[#0D6862]">
              <Link href="/doktor/randevular" className="flex items-center gap-1">
                Tümü <ChevronRight className="size-3.5" />
              </Link>
            </Button>
          </div>
          <div className="divide-y divide-slate-50">
            {loading ? (
              <div className="px-6 py-8 text-center text-slate-500">Yükleniyor...</div>
            ) : appointments.length === 0 ? (
              <div className="px-6 py-10 text-center text-slate-500">Henüz randevu yok</div>
            ) : (
              appointments.slice(0, 8).map((apt) => {
                const s = STATUS_CONFIG[apt.status as keyof typeof STATUS_CONFIG];
                const StatusIcon = s?.icon ?? Clock;
                return (
                  <div
                    key={apt.id}
                    className="flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-slate-50/50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-slate-600">
                      {apt.patientName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {apt.patientName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {apt.date && typeof apt.date.toDate === "function"
                          ? formatDate(apt.date)
                          : ""}{" "}
                        · {apt.timeSlot} · {apt.type === "online" ? "Online" : "Yüz yüze"}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${s?.color ?? ""}`}
                    >
                      {s?.label ?? apt.status}
                    </span>
                    {apt.status === "pending" && (
                      <div className="hidden items-center gap-1.5 sm:flex">
                        <Button
                          size="sm"
                          className="h-7 rounded-lg bg-[#0F766E] px-3 text-xs text-white hover:bg-[#0D6862]"
                          disabled={updatingId === apt.id}
                          onClick={() => updateAppointmentStatus(apt.id, "confirmed")}
                        >
                          {updatingId === apt.id ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            "Onayla"
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 rounded-lg border-red-200 px-3 text-xs text-red-400 hover:bg-red-50"
                          disabled={updatingId === apt.id}
                          onClick={() => updateAppointmentStatus(apt.id, "cancelled")}
                        >
                          Reddet
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-bold text-slate-900">Son Yorumlar</h2>
            <Button variant="ghost" size="sm" asChild className="text-xs text-[#0F766E]">
              <Link href="/doktor/yorumlar" className="flex items-center gap-1">
                Tümü <ChevronRight className="size-3.5" />
              </Link>
            </Button>
          </div>
          <div className="divide-y divide-slate-50">
            {loading ? (
              <div className="px-6 py-8 text-center text-slate-500">Yükleniyor...</div>
            ) : reviews.length === 0 ? (
              <div className="px-6 py-10 text-center text-slate-500">Henüz yorum yok</div>
            ) : (
              reviews.slice(0, 5).map((rev) => (
                <div
                  key={rev.id}
                  className="px-6 py-4 transition-colors hover:bg-slate-50/50"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-[#0F766E]">
                        {rev.patientName?.[0] ?? "?"}
                      </div>
                      <span className="text-sm font-semibold text-slate-800">
                        {rev.patientName}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {rev.createdAt && typeof rev.createdAt.toDate === "function"
                        ? rev.createdAt.toDate().toLocaleDateString("tr-TR")
                        : ""}
                    </span>
                  </div>
                  <div className="mb-1.5 flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`size-3 ${
                          i <= (rev.overallRating ?? 0)
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {rev.comment ?? ""}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: User,
            label: "Profili Düzenle",
            desc: "Biyografi, tedaviler, fiyatlar",
            href: "/doktor/profil",
            color: "text-[#0F766E]",
            bg: "bg-teal-50",
          },
          {
            icon: Calendar,
            label: "Takvim Ayarla",
            desc: "Çalışma saatleri ve müsaitlik",
            href: "/doktor/takvim",
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            icon: CreditCard,
            label: "Premium'a Geç",
            desc: "Daha fazla hasta, daha fazla görünürlük",
            href: "/doktor/abonelik",
            color: "text-amber-600",
            bg: "bg-amber-50",
          },
        ].map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="card-hover flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${action.bg} ${action.color}`}
            >
              <action.icon className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800">{action.label}</p>
              <p className="truncate text-xs text-slate-400">{action.desc}</p>
            </div>
            <ChevronRight className="ml-auto size-4 shrink-0 text-slate-300" />
          </Link>
        ))}
      </div>
    </div>
  );
}

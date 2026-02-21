"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  doc,
  getDoc,
} from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import {
  LayoutDashboard,
  User,
  Calendar,
  ClipboardList,
  MessageSquare,
  CreditCard,
  Leaf,
  Bell,
  Settings,
  LogOut,
  ArrowUpRight,
  Clock,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Appointment, Review } from "@/types";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/doktor/dashboard" },
  { icon: User, label: "Profilim", href: "/doktor/profil" },
  { icon: Calendar, label: "Takvim", href: "/doktor/takvim" },
  { icon: ClipboardList, label: "Randevular", href: "/doktor/randevular" },
  { icon: MessageSquare, label: "Yorumlar", href: "/doktor/yorumlar" },
  { icon: CreditCard, label: "Abonelik", href: "/doktor/abonelik" },
];

export default function DoktorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, userProfile, loading: authLoading, signOut } = useAuthContext();
  const [pendingCount, setPendingCount] = useState(0);
  const [notifications, setNotifications] = useState<{
    appointments: (Appointment & { id: string })[];
    reviews: (Review & { id: string })[];
  }>({ appointments: [], reviews: [] });
  const [notifOpen, setNotifOpen] = useState(false);
  const [doctorSlugState, setDoctorSlugState] = useState<string | null>(null);
  const [doctorAvatarUrl, setDoctorAvatarUrl] = useState<string | null>(null);
  const [isFounder, setIsFounder] = useState(false);

  const isDoctor = userProfile?.role === "doctor";
  const displayName =
    userProfile?.name ?? user?.displayName ?? user?.email?.split("@")[0] ?? "Doktor";
  const avatarUrl = isDoctor
    ? (doctorAvatarUrl ?? userProfile?.avatarUrl ?? user?.photoURL ?? null)
    : (userProfile?.avatarUrl ?? user?.photoURL ?? null);
  const initials = displayName
    .split(/\s+/)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (!authLoading && (!user || !isDoctor)) {
      router.replace("/doktor/giris");
      return;
    }
  }, [user, userProfile, authLoading, isDoctor, router]);

  useEffect(() => {
    if (!user || !isDoctor || !isFirebaseConfigured()) return;
    const db = getFirestoreDb();
    const uid = user.uid;

    Promise.all([
      getDocs(
        query(
          collection(db, "appointments"),
          where("doctorId", "==", uid),
          orderBy("createdAt", "desc"),
          limit(20)
        )
      ),
      getDocs(
        query(
          collection(db, "reviews"),
          where("doctorId", "==", uid),
          orderBy("createdAt", "desc"),
          limit(20)
        )
      ),
    ])
      .then(([aptSnap, revSnap]) => {
        const appointments: (Appointment & { id: string })[] = [];
        aptSnap.forEach((d) => {
          const data = d.data() as Appointment;
          if (data.status === "pending")
            appointments.push({ id: d.id, ...data });
        });
        const reviews: (Review & { id: string })[] = [];
        revSnap.forEach((d) => {
          const data = d.data() as Review;
          if (data.status === "pending")
            reviews.push({ id: d.id, ...data });
        });
        setNotifications({ appointments, reviews });
        setPendingCount(appointments.length + reviews.length);
      })
      .catch(() => {});
  }, [user, isDoctor]);

  const refetchDoctorSlug = useCallback(() => {
    if (!user?.uid || !isFirebaseConfigured()) return;
    getDoc(doc(getFirestoreDb(), "doctors", user.uid)).then((d) => {
      if (d.exists()) {
        const data = d.data();
        if (data?.slug) setDoctorSlugState(data.slug as string);
        if (data?.avatarUrl) setDoctorAvatarUrl(data.avatarUrl as string);
        else setDoctorAvatarUrl(null);
        if (data?.isFounder) setIsFounder(true);
      }
    });
  }, [user?.uid]);

  useEffect(() => {
    refetchDoctorSlug();
  }, [refetchDoctorSlug]);

  useEffect(() => {
    if (!user?.uid) return;
    const onProfileSaved = () => refetchDoctorSlug();
    window.addEventListener("doctor-profile-saved", onProfileSaved);
    return () => window.removeEventListener("doctor-profile-saved", onProfileSaved);
  }, [user?.uid, refetchDoctorSlug]);

  async function handleLogout() {
    await signOut();
    router.push("/");
  }

  if (authLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50">
        <p className="text-slate-500">Yükleniyor...</p>
      </div>
    );
  }

  if (!user || !isDoctor) {
    return null;
  }

  const slug = doctorSlugState;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-100 bg-white lg:flex">
        <div className="border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 rounded-xl">
              {avatarUrl && <AvatarImage src={avatarUrl} alt="" className="rounded-xl" />}
              <AvatarFallback className="rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-sm font-bold text-white">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">{displayName}</p>
              <p className="text-xs text-slate-400">{userProfile?.role === "doctor" ? "Dermatoloji" : "Doktor"}</p>
            </div>
          </div>
          {isFounder && (
            <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5">
              <Leaf className="size-3.5 text-amber-500" />
              <span className="text-xs font-semibold text-amber-700">Kurucu Doktor</span>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-0.5 p-3">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const badge =
              item.href === "/doktor/randevular" && pendingCount > 0 ? pendingCount : undefined;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#0F766E] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <item.icon className="size-4 shrink-0" />
                {item.label}
                {badge != null && (
                  <span
                    className={`ml-auto rounded-full px-1.5 py-0.5 text-xs font-bold ${
                      active ? "bg-white/20 text-white" : "bg-[#0F766E] text-white"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-0.5 border-t border-slate-100 p-3">
          <Link
            href="/doktor/ayarlar"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <Settings className="size-4" />
            Ayarlar
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-50 hover:text-red-500"
          >
            <LogOut className="size-4" />
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="min-w-0 flex-1">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3.5 md:px-6">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Hoş geldiniz, {displayName.split(/\s+/).slice(0, 2).join(" ")} 👋
            </h1>
            <p className="text-xs text-slate-400">
              {new Date().toLocaleDateString("tr-TR", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative text-slate-500">
                  <Bell className="size-4" />
                  {pendingCount > 0 && (
                    <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                      {pendingCount > 99 ? "99+" : pendingCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                {notifications.appointments.length === 0 && notifications.reviews.length === 0 ? (
                  <div className="px-3 py-6 text-center text-sm text-slate-500">
                    Yeni bildirim yok
                  </div>
                ) : (
                  <>
                    {notifications.appointments.map((apt) => (
                      <DropdownMenuItem key={apt.id} asChild>
                        <Link
                          href="/doktor/randevular"
                          className="flex gap-3 py-2.5"
                          onClick={() => setNotifOpen(false)}
                        >
                          <Clock className="mt-0.5 size-4 shrink-0 text-amber-500" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900">
                              Randevu talebi: {apt.patientName}
                            </p>
                            <p className="text-xs text-slate-500">
                              {apt.date?.toDate?.()
                                ? apt.date.toDate().toLocaleDateString("tr-TR")
                                : ""}{" "}
                              {apt.timeSlot}
                            </p>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    {notifications.reviews.map((rev) => (
                      <DropdownMenuItem key={rev.id} asChild>
                        <Link
                          href="/doktor/yorumlar"
                          className="flex gap-3 py-2.5"
                          onClick={() => setNotifOpen(false)}
                        >
                          <Star className="mt-0.5 size-4 shrink-0 text-amber-500" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900">
                              Yeni yorum: {rev.patientName}
                            </p>
                            <p className="text-xs text-slate-500 line-clamp-1">{rev.comment}</p>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            {slug && (
              <Button
                size="sm"
                asChild
                className="bg-[#F59E0B] text-xs font-semibold text-white hover:bg-[#D97706]"
              >
                <Link href={`/dr/${slug}`}>
                  Profilimi Gör <ArrowUpRight className="ml-1 size-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>

        {children}
      </div>
    </div>
  );
}

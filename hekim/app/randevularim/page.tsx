"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { collection, query, where, orderBy, getDocs, doc, getDoc, type Timestamp } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leaf, Calendar, Clock, MapPin, ChevronRight } from "lucide-react";
import type { Appointment, AppointmentStatus } from "@/types";

const STATUS_LABELS: Record<AppointmentStatus, string> = {
  pending: "Bekliyor",
  confirmed: "Onaylandı",
  completed: "Tamamlandı",
  cancelled: "İptal",
  no_show: "Gelmedi",
};

const STATUS_VARIANT: Record<AppointmentStatus, "secondary" | "default" | "outline" | "destructive"> = {
  pending: "secondary",
  confirmed: "default",
  completed: "outline",
  cancelled: "destructive",
  no_show: "destructive",
};

function formatDate(ts: Timestamp): string {
  const d = ts.toDate();
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

function formatTimeSlot(slot: string): string {
  return slot;
}

export default function RandevularimPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuthContext();
  const [appointments, setAppointments] = useState<(Appointment & { id: string })[]>([]);
  const [doctorSlugMap, setDoctorSlugMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/giris?redirect=/randevularim");
      return;
    }
    if (!user || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    const q = query(
      collection(db, "appointments"),
      where("patientId", "==", user.uid),
      orderBy("date", "desc")
    );
    getDocs(q)
      .then(async (snap) => {
        const list: (Appointment & { id: string })[] = [];
        const doctorIds = new Set<string>();
        snap.forEach((d) => {
          const data = d.data() as Appointment;
          list.push({ id: d.id, ...data });
          doctorIds.add(data.doctorId);
        });
        setAppointments(list);
        const slugMap: Record<string, string> = {};
        await Promise.all(
          Array.from(doctorIds).map(async (id) => {
            const docSnap = await getDoc(doc(db, "doctors", id));
            if (docSnap.exists() && docSnap.data()?.slug) {
              slugMap[id] = docSnap.data().slug as string;
            }
          })
        );
        setDoctorSlugMap(slugMap);
      })
      .catch(() => setAppointments([]))
      .finally(() => setLoading(false));
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Yükleniyor...</div>
      </div>
    );
  }

  if (!user) return null;

  const now = new Date();
  const upcoming = appointments.filter((a) => a.date.toDate() >= now && a.status !== "cancelled" && a.status !== "no_show");
  const past = appointments.filter((a) => a.date.toDate() < now || a.status === "cancelled" || a.status === "no_show");

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white">
      <div className="container px-4 py-10 md:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F766E]">
              <Leaf className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Randevularım</h1>
              <p className="text-slate-500">Geçmiş ve gelecek randevularınız.</p>
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-teal-100 bg-white p-8 text-center text-slate-500">
              Randevular yükleniyor...
            </div>
          ) : (
            <Tabs defaultValue="upcoming" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2 bg-teal-50">
                <TabsTrigger value="upcoming" className="data-[state=active]:bg-[#0F766E] data-[state=active]:text-white">
                  Gelecek ({upcoming.length})
                </TabsTrigger>
                <TabsTrigger value="past" className="data-[state=active]:bg-[#0F766E] data-[state=active]:text-white">
                  Geçmiş ({past.length})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="upcoming" className="space-y-4">
                {upcoming.length === 0 ? (
                  <Card className="border-teal-100">
                    <CardContent className="py-12 text-center text-slate-500">
                      <Calendar className="mx-auto mb-3 size-12 text-slate-300" />
                      <p>Henüz gelecek randevunuz yok.</p>
                      <Button asChild variant="outline" className="mt-4 border-[#0F766E] text-[#0F766E] hover:bg-teal-50">
                        <Link href="/ara">Doktor Ara</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  upcoming.map((apt) => (
                    <Card key={apt.id} className="border-teal-100">
                      <CardContent className="p-4 md:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <p className="font-semibold text-slate-900">{apt.doctorName}</p>
                            <p className="flex items-center gap-1.5 text-sm text-slate-600">
                              <Calendar className="size-4 shrink-0" />
                              {formatDate(apt.date)}
                            </p>
                            <p className="flex items-center gap-1.5 text-sm text-slate-600">
                              <Clock className="size-4 shrink-0" />
                              {formatTimeSlot(apt.timeSlot)}
                            </p>
                            {apt.type === "in_person" && (
                              <p className="flex items-center gap-1.5 text-sm text-slate-600">
                                <MapPin className="size-4 shrink-0" />
                                Yüz yüze
                              </p>
                            )}
                            {apt.type === "online" && (
                              <p className="flex items-center gap-1.5 text-sm text-slate-600">
                                <MapPin className="size-4 shrink-0" />
                                Online
                              </p>
                            )}
                          </div>
                            <div className="flex items-center gap-2">
                            <Badge variant={STATUS_VARIANT[apt.status]}>{STATUS_LABELS[apt.status]}</Badge>
                            {doctorSlugMap[apt.doctorId] && (
                              <Button size="sm" variant="ghost" asChild>
                                <Link href={`/dr/${doctorSlugMap[apt.doctorId]}/randevu`}>
                                  Randevu <ChevronRight className="size-4" />
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
              <TabsContent value="past" className="space-y-4">
                {past.length === 0 ? (
                  <Card className="border-teal-100">
                    <CardContent className="py-12 text-center text-slate-500">
                      <Calendar className="mx-auto mb-3 size-12 text-slate-300" />
                      <p>Geçmiş randevu kaydınız yok.</p>
                    </CardContent>
                  </Card>
                ) : (
                  past.map((apt) => (
                    <Card key={apt.id} className="border-teal-100 bg-slate-50/50">
                      <CardContent className="p-4 md:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <p className="font-semibold text-slate-900">{apt.doctorName}</p>
                            <p className="flex items-center gap-1.5 text-sm text-slate-600">
                              <Calendar className="size-4 shrink-0" />
                              {formatDate(apt.date)}
                            </p>
                            <p className="flex items-center gap-1.5 text-sm text-slate-600">
                              <Clock className="size-4 shrink-0" />
                              {formatTimeSlot(apt.timeSlot)}
                            </p>
                          </div>
                          <Badge variant={STATUS_VARIANT[apt.status]}>{STATUS_LABELS[apt.status]}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            </Tabs>
          )}
        </div>
      </div>
    </div>
  );
}

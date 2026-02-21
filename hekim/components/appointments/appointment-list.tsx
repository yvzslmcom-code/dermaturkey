"use client";

import { useEffect, useState } from "react";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { Calendar, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Appointment } from "@/types";

function statusVariant(
  status: string
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "pending":
      return "secondary";
    case "confirmed":
      return "default";
    case "cancelled":
    case "no_show":
      return "destructive";
    default:
      return "outline";
  }
}

const STATUS_LABELS: Record<string, string> = {
  pending: "Beklemede",
  confirmed: "Onaylandı",
  completed: "Tamamlandı",
  cancelled: "İptal",
  no_show: "Gelmedi",
};

function formatDate(ts: { toDate?: () => Date } | unknown) {
  if (ts && typeof (ts as { toDate: () => Date }).toDate === "function") {
    return (ts as { toDate: () => Date }).toDate().toLocaleDateString("tr-TR");
  }
  return "";
}

export function AppointmentList() {
  const { user } = useAuthContext();
  const [appointments, setAppointments] = useState<(Appointment & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    getDocs(
      query(
        collection(db, "appointments"),
        where("doctorId", "==", user.uid),
        orderBy("date", "desc")
      )
    )
      .then((snap) => {
        const list: (Appointment & { id: string })[] = [];
        snap.forEach((d) => list.push({ id: d.id, ...(d.data() as Appointment) }));
        setAppointments(list);
      })
      .catch(() => setAppointments([]))
      .finally(() => setLoading(false));
  }, [user?.uid]);

  const pending = appointments.filter((a) => a.status === "pending");
  const confirmed = appointments.filter((a) => a.status === "confirmed");
  const completed = appointments.filter((a) => a.status === "completed" || a.status === "no_show");

  if (loading) {
    return (
      <div className="py-8 text-center text-slate-500">Randevular yükleniyor...</div>
    );
  }

  return (
    <Tabs defaultValue="bekleyen" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="bekleyen">Bekleyen ({pending.length})</TabsTrigger>
        <TabsTrigger value="onaylanan">Onaylanan ({confirmed.length})</TabsTrigger>
        <TabsTrigger value="tamamlanan">Tamamlanan ({completed.length})</TabsTrigger>
      </TabsList>
      <TabsContent value="bekleyen" className="mt-4 space-y-3">
        {pending.length === 0 ? (
          <p className="py-6 text-center text-slate-500">Bekleyen randevu yok.</p>
        ) : (
          pending.map((apt) => (
            <AppointmentCard key={apt.id} item={apt} />
          ))
        )}
      </TabsContent>
      <TabsContent value="onaylanan" className="mt-4 space-y-3">
        {confirmed.length === 0 ? (
          <p className="py-6 text-center text-slate-500">Onaylanan randevu yok.</p>
        ) : (
          confirmed.map((apt) => (
            <AppointmentCard key={apt.id} item={apt} />
          ))
        )}
      </TabsContent>
      <TabsContent value="tamamlanan" className="mt-4 space-y-3">
        {completed.length === 0 ? (
          <p className="py-6 text-center text-slate-500">Tamamlanan randevu yok.</p>
        ) : (
          completed.map((apt) => (
            <AppointmentCard key={apt.id} item={apt} />
          ))
        )}
      </TabsContent>
    </Tabs>
  );
}

function AppointmentCard({ item }: { item: Appointment & { id: string } }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <span className="flex items-center gap-2 text-sm font-medium">
          <User className="size-4 text-slate-400" />
          {item.patientName}
        </span>
        <Badge variant={statusVariant(item.status)}>
          {STATUS_LABELS[item.status] ?? item.status}
        </Badge>
      </CardHeader>
      <CardContent className="text-sm text-slate-500">
        <span className="flex items-center gap-2">
          <Calendar className="size-4" />
          {formatDate(item.date)} · {item.timeSlot} · {item.type === "online" ? "Online" : "Yüz yüze"}
        </span>
      </CardContent>
    </Card>
  );
}

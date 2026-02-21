"use client";

import { useEffect, useState } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { removeUndefined } from "@/lib/utils";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

const DAYS = [
  { key: "monday", label: "Pazartesi" },
  { key: "tuesday", label: "Salı" },
  { key: "wednesday", label: "Çarşamba" },
  { key: "thursday", label: "Perşembe" },
  { key: "friday", label: "Cuma" },
  { key: "saturday", label: "Cumartesi" },
  { key: "sunday", label: "Pazar" },
] as const;

const DURATIONS = [15, 20, 30, 45, 60];

const DEFAULT_WORKING: Record<string, { start: string; end: string } | null> = {
  monday: { start: "09:00", end: "17:00" },
  tuesday: { start: "09:00", end: "17:00" },
  wednesday: { start: "09:00", end: "17:00" },
  thursday: { start: "09:00", end: "17:00" },
  friday: { start: "09:00", end: "17:00" },
  saturday: { start: "09:00", end: "17:00" },
  sunday: null,
};

export default function DoktorTakvimPage() {
  const { user, userProfile } = useAuthContext();
  const [workingHours, setWorkingHours] = useState<
    Record<string, { start: string; end: string } | null>
  >(DEFAULT_WORKING);
  const [enabledDays, setEnabledDays] = useState<Record<string, boolean>>({
    monday: true,
    tuesday: true,
    wednesday: true,
    thursday: true,
    friday: true,
    saturday: true,
    sunday: false,
  });
  const [appointmentDuration, setAppointmentDuration] = useState(30);
  const [breakStart, setBreakStart] = useState("");
  const [breakEnd, setBreakEnd] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user?.uid || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    getDoc(doc(db, "doctors", user.uid, "locations", "default"))
      .then((snap) => {
        if (snap.exists()) {
          const d = snap.data();
          const wh = d.workingHours as Record<string, { start: string; end: string } | null> | undefined;
          if (wh) setWorkingHours((prev) => ({ ...prev, ...wh }));
          if (typeof d.appointmentDuration === "number") setAppointmentDuration(d.appointmentDuration);
          if (d.breakStart) setBreakStart(d.breakStart as string);
          if (d.breakEnd) setBreakEnd(d.breakEnd as string);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user?.uid]);

  function toggleDay(day: string) {
    setEnabledDays((prev) => ({ ...prev, [day]: !prev[day] }));
    setWorkingHours((prev) => ({
      ...prev,
      [day]: prev[day] ? null : { start: "09:00", end: "17:00" },
    }));
  }

  function setDayHours(day: string, field: "start" | "end", value: string) {
    setWorkingHours((prev) => {
      const current = prev[day] ?? { start: "09:00", end: "17:00" };
      return { ...prev, [day]: { ...current, [field]: value } };
    });
  }

  async function handleSave() {
    if (!user?.uid || !isFirebaseConfigured()) return;
    setSaving(true);
    setSaved(false);
    try {
      const db = getFirestoreDb();
      const doctorSnap = await getDoc(doc(db, "doctors", user.uid));
      const doctorData = doctorSnap.exists() ? doctorSnap.data() : {};
      const city = (doctorData.primaryCity as string) ?? "İstanbul";
      const district = (doctorData.primaryDistrict as string) ?? "";

      const wh: Record<string, { start: string; end: string } | null> = {};
      DAYS.forEach(({ key }) => {
        wh[key] = enabledDays[key] ? workingHours[key] ?? null : null;
      });

      await setDoc(doc(db, "doctors", user.uid, "locations", "default"), removeUndefined({
        name: "Ana Muayenehane",
        address: "",
        city,
        district: district || null,
        workingHours: wh,
        appointmentDuration,
        isPrimary: true,
        hasParking: false,
        hasDisabilityAccess: false,
        breakStart: breakStart || null,
        breakEnd: breakEnd || null,
        updatedAt: serverTimestamp(),
      }));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      // show error
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Takvim Yönetimi</h1>

        <Card className="border-teal-100">
          <CardHeader>
            <CardTitle>Çalışma Saatleri</CardTitle>
            <CardDescription>
              Hangi günlerde çalışıyorsunuz ve mesai saatlerinizi girin. Randevu süresi ve mola saati ayarlayın.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Günler */}
            <div className="space-y-3">
              <Label>Çalışma günleri</Label>
              <div className="flex flex-wrap gap-4">
                {DAYS.map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={enabledDays[key] ?? false}
                      onChange={() => toggleDay(key)}
                      className="size-4 rounded accent-[#0F766E]"
                    />
                    <span className="text-sm font-medium text-slate-700">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Saatler */}
            <div className="space-y-3">
              <Label>Günlük mesai saatleri</Label>
              <div className="space-y-3 rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                {DAYS.map(({ key, label }) => (
                  <div key={key} className="flex flex-wrap items-center gap-3">
                    <label className="flex w-28 items-center gap-2">
                      <input
                        type="checkbox"
                        checked={enabledDays[key] ?? false}
                        onChange={() => toggleDay(key)}
                        className="size-4 rounded accent-[#0F766E]"
                      />
                      <span className="text-sm text-slate-700">{label}</span>
                    </label>
                    {enabledDays[key] ? (
                      <>
                        <Input
                          type="time"
                          value={workingHours[key]?.start ?? "09:00"}
                          onChange={(e) => setDayHours(key, "start", e.target.value)}
                          className="h-9 w-28"
                        />
                        <span className="text-slate-400">–</span>
                        <Input
                          type="time"
                          value={workingHours[key]?.end ?? "17:00"}
                          onChange={(e) => setDayHours(key, "end", e.target.value)}
                          className="h-9 w-28"
                        />
                      </>
                    ) : (
                      <span className="text-sm text-slate-400">Kapalı</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Randevu süresi */}
            <div className="space-y-2">
              <Label>Randevu süresi (dakika)</Label>
              <div className="flex flex-wrap gap-2">
                {DURATIONS.map((d) => (
                  <Button
                    key={d}
                    type="button"
                    variant={appointmentDuration === d ? "default" : "outline"}
                    size="sm"
                    className={appointmentDuration === d ? "bg-[#0F766E] text-white hover:bg-[#0D6862]" : ""}
                    onClick={() => setAppointmentDuration(d)}
                  >
                    {d} dk
                  </Button>
                ))}
              </div>
            </div>

            {/* Mola */}
            <div className="space-y-2">
              <Label>Mola saati (isteğe bağlı)</Label>
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  type="time"
                  value={breakStart}
                  onChange={(e) => setBreakStart(e.target.value)}
                  placeholder="Başlangıç"
                  className="h-9 w-32"
                />
                <span className="text-slate-400">–</span>
                <Input
                  type="time"
                  value={breakEnd}
                  onChange={(e) => setBreakEnd(e.target.value)}
                  placeholder="Bitiş"
                  className="h-9 w-32"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-[#0F766E] text-white hover:bg-[#0D6862]"
              >
                {saving ? (
                  <>
                    <Loader2 className="size-4 animate-spin mr-2" />
                    Kaydediliyor...
                  </>
                ) : (
                  "Kaydet"
                )}
              </Button>
              {saved && (
                <span className="text-sm font-medium text-emerald-600">Ayarlar kaydedildi.</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

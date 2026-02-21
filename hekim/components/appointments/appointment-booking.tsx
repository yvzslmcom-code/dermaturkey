"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { collection, addDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import { getFirestoreDb } from "@/lib/firebase/config";
import { removeUndefined } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, Calendar, Clock, Loader2 } from "lucide-react";

interface AppointmentBookingProps {
  doctorSlug: string;
  doctorName: string;
  doctorId?: string;
  consultationFee?: number;
  onlineFee?: number;
}

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00",
];

function getTomorrowDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0] ?? "";
}

export function AppointmentBooking({ doctorSlug, doctorName, doctorId, consultationFee = 0, onlineFee = 0 }: AppointmentBookingProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [type, setType] = useState<"in_person" | "online">("in_person");
  const [date, setDate] = useState(getTomorrowDate());
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!time) { setError("Lütfen bir saat seçin."); return; }
    if (!name.trim()) { setError("Ad Soyad alanı zorunludur."); return; }
    if (!phone.trim()) { setError("Telefon alanı zorunludur."); return; }

    setError(null);
    setLoading(true);
    try {
      const db = getFirestoreDb();
      await addDoc(collection(db, "appointments"), removeUndefined({
        patientName: name.trim(),
        patientPhone: phone.trim(),
        patientNote: note.trim() || null,
        doctorId: doctorId ?? doctorSlug,
        doctorSlug,
        doctorName,
        date: Timestamp.fromDate(new Date(date + "T00:00:00")),
        timeSlot: time,
        type,
        status: "pending",
        referralSource: "web",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }));
      setSuccess(true);
    } catch {
      setError("Randevu gönderilemedi. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-10 text-center animate-scale-in">
        {/* Animated checkmark */}
        <div className="relative flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-emerald-100 animate-ping opacity-30" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle className="size-9 text-emerald-500" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-900">Randevu Talebiniz Alındı!</h3>
          <p className="text-sm text-slate-500 max-w-xs">
            <strong>{doctorName}</strong> en kısa sürede talebinizi onaylayacak.
            Size SMS ve e-posta ile bilgi gönderilecektir.
          </p>
        </div>

        <div className="w-full rounded-xl border border-teal-100 bg-teal-50 p-4 text-sm space-y-2">
          <div className="flex items-center gap-2 text-slate-700">
            <Calendar className="size-4 text-[#0F766E]" />
            <span>Tarih: <strong>{new Date(date + "T00:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Clock className="size-4 text-[#0F766E]" />
            <span>Saat: <strong>{time}</strong></span>
          </div>
        </div>

        <Button
          variant="outline"
          onClick={() => router.push(`/dr/${doctorSlug}`)}
          className="border-[#0F766E] text-[#0F766E] hover:bg-[#0F766E] hover:text-white"
        >
          Doktor Profiline Dön
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Randevu Talebi</h2>
        <p className="mt-1 text-sm text-slate-500">
          {doctorName} ile randevu almak için formu doldurun.
        </p>
      </div>

      {/* Progress steps */}
      <div className="flex gap-2">
        {([1, 2, 3] as const).map((s) => (
          <div
            key={s}
            className={`h-1 flex-1 rounded-full transition-colors ${step >= s ? "bg-[#0F766E]" : "bg-slate-200"}`}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* ── Step 1: Tarih & Tür ── */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Randevu Türü</Label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "in_person" as const, label: "Yüz Yüze", icon: "🏥", fee: consultationFee },
                  { value: "online" as const, label: "Online", icon: "💻", fee: onlineFee },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setType(opt.value)}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border-2 p-4 text-sm font-medium transition-all ${
                      type === opt.value
                        ? "border-[#0F766E] bg-teal-50 text-[#0F766E]"
                        : "border-slate-200 bg-white text-slate-600 hover:border-teal-200"
                    }`}
                  >
                    <span className="text-2xl">{opt.icon}</span>
                    {opt.label}
                    {opt.fee != null && opt.fee > 0 && (
                      <span className="text-xs font-semibold">{opt.fee.toLocaleString("tr-TR")} ₺</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="apt-date">Tarih</Label>
              <Input
                id="apt-date"
                type="date"
                value={date}
                min={getTomorrowDate()}
                onChange={(e) => setDate(e.target.value)}
                required
                className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
              />
            </div>

            <div className="space-y-2">
              <Label>Saat Seçin</Label>
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`rounded-lg border py-2 text-xs font-medium transition-all ${
                      time === slot
                        ? "border-[#0F766E] bg-[#0F766E] text-white"
                        : "border-slate-200 text-slate-600 hover:border-teal-300 hover:text-[#0F766E]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <Button
              type="button"
              onClick={() => {
                if (!time) { setError("Lütfen bir saat seçin."); return; }
                setError(null);
                setStep(2);
              }}
              className="w-full bg-[#0F766E] hover:bg-[#0D6862] text-white font-semibold"
            >
              Devam Et
            </Button>
          </div>
        )}

        {/* ── Step 2: Hasta Bilgileri ── */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="apt-name">Ad Soyad *</Label>
              <Input
                id="apt-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Adınız Soyadınız"
                className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apt-phone">Telefon *</Label>
              <Input
                id="apt-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="05XX XXX XX XX"
                className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apt-note">Şikayet / Not <span className="text-slate-400 font-normal">(opsiyonel)</span></Label>
              <Textarea
                id="apt-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Randevu sebebinizi kısaca yazabilirsiniz."
                rows={3}
                className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E] resize-none"
              />
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                Geri
              </Button>
              <Button
                type="button"
                onClick={() => {
                  if (!name.trim() || !phone.trim()) {
                    setError("Ad Soyad ve Telefon zorunludur.");
                    return;
                  }
                  setError(null);
                  setStep(3);
                }}
                className="flex-1 bg-[#0F766E] hover:bg-[#0D6862] text-white font-semibold"
              >
                Devam Et
              </Button>
            </div>
          </div>
        )}

        {/* ── Step 3: Özet ── */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-teal-100 bg-teal-50 p-4 space-y-3 text-sm">
              <h4 className="font-semibold text-slate-800">Randevu Özeti</h4>
              <div className="space-y-2 text-slate-600">
                <div className="flex justify-between">
                  <span>Doktor</span>
                  <span className="font-medium text-slate-800">{doctorName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tür</span>
                  <span className="font-medium text-slate-800">
                    {type === "in_person" ? "Yüz Yüze" : "Online"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Ücret</span>
                  <span className="font-medium text-slate-800">
                    {(type === "online" ? onlineFee : consultationFee).toLocaleString("tr-TR")} ₺
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tarih</span>
                  <span className="font-medium text-slate-800">
                    {new Date(date + "T00:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Saat</span>
                  <span className="font-medium text-slate-800">{time}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hasta</span>
                  <span className="font-medium text-slate-800">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Telefon</span>
                  <span className="font-medium text-slate-800">{phone}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Randevu talebiniz doktora iletilecek. Onay sonrasında size bildirim yapılacaktır.
            </p>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(2)} disabled={loading} className="flex-1">
                Geri
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    Gönderiliyor...
                  </span>
                ) : "Randevu Talebini Gönder"}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

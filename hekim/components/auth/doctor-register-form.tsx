"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirebaseAuth, getFirestoreDb, getFirebaseStorage } from "@/lib/firebase/config";
import { doctorRegisterSchema, type DoctorRegisterValues } from "@/lib/validations/doctor";
import { slugify, removeUndefined } from "@/lib/utils";
import { turkeyData, turkeyProvinces } from "@/lib/data/turkey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, Upload, Loader2, Star } from "lucide-react";

const TITLE_OPTIONS = [
  { value: "prof_dr", label: "Prof. Dr." },
  { value: "doc_dr", label: "Doç. Dr." },
  { value: "uzm_dr", label: "Uzm. Dr." },
  { value: "dr", label: "Dr." },
];

const FOUNDER_BENEFITS = [
  "6 ay ücretsiz Premium üyelik",
  "Kalıcı 'Kurucu Doktor' rozeti",
  "Arama sonuçlarında öncelikli sıralama",
  "Özel onboarding desteği",
];

type FormStep = 1 | 2 | 3;

export function DoctorRegisterForm() {
  const router = useRouter();
  const [step, setStep] = useState<FormStep>(1);
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [diplomaFile, setDiplomaFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    trigger,
  } = useForm<DoctorRegisterValues>({
    resolver: zodResolver(doctorRegisterSchema),
    defaultValues: {
      specialtyId: "dermatoloji",
      kvkkConsent: false,
      termsConsent: false,
    },
  });

  async function goToStep2() {
    const valid = await trigger(["name", "email", "password", "phone"]);
    if (valid) setStep(2);
  }

  async function goToStep3() {
    if (!title) { setServerError("Lütfen unvanınızı seçin."); return; }
    if (!city) { setServerError("Lütfen şehir seçin."); return; }
    if (!district) { setServerError("Lütfen ilçe seçin."); return; }
    setServerError(null);
    setStep(3);
  }

  async function onSubmit(data: DoctorRegisterValues) {
    setServerError(null);
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      const db = getFirestoreDb();
      const storage = getFirebaseStorage();

      // Create Firebase Auth user
      const userCred = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const uid = userCred.user.uid;

      const fullName = `${title === "prof_dr" ? "Prof. Dr." : title === "doc_dr" ? "Doç. Dr." : title === "uzm_dr" ? "Uzm. Dr." : "Dr."} ${data.name}`;
      await updateProfile(userCred.user, { displayName: fullName });

      // Upload diploma if provided
      let diplomaUrl = "";
      if (diplomaFile) {
        const storageRef = ref(storage, `diplomas/${uid}/${diplomaFile.name}`);
        await uploadBytes(storageRef, diplomaFile);
        diplomaUrl = await getDownloadURL(storageRef);
      }

      const slug = slugify(`${city}-dermatolog-${data.name}`);

      // Write users doc
      await setDoc(doc(db, "users", uid), removeUndefined({
        name: fullName,
        email: data.email,
        phone: data.phone ?? null,
        role: "doctor",
        isVerified: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }));

      // Write doctors doc
      await setDoc(doc(db, "doctors", uid), removeUndefined({
        userId: uid,
        name: fullName,
        title,
        slug,
        bio: "",
        experienceYears: parseInt(experienceYears || "0", 10),
        specialtyId: "dermatoloji",
        specialtyName: "Dermatoloji",
        treatments: [],
        languages: ["Türkçe"],
        primaryCity: city,
        primaryDistrict: district,
        consultationFee: 0,
        onlineFee: 0,
        isVerified: false,
        isFounder: true,
        isFeatured: false,
        subscriptionTier: "premium",
        viewCount: 0,
        phoneClickCount: 0,
        reviewCount: 0,
        averageRating: 0,
        diplomaUrl: diplomaUrl || null,
        kvkkConsent: data.kvkkConsent,
        termsConsent: data.termsConsent,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }));

      setSuccess(true);
      setTimeout(() => router.push("/doktor/dashboard"), 2000);
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? "";
      if (code === "auth/email-already-in-use") {
        setServerError("Bu e-posta adresi zaten kullanımda.");
      } else if (code === "auth/weak-password") {
        setServerError("Şifre çok zayıf. En az 8 karakter, büyük harf ve rakam kullanın.");
      } else {
        setServerError("Kayıt tamamlanamadı. Lütfen tekrar deneyin.");
      }
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center animate-scale-in">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle className="size-8 text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Başvurunuz Alındı!</h2>
        <p className="text-slate-500 max-w-sm">
          Belgeniz incelendikten sonra profiliniz yayınlanacak. Dashboard&apos;a yönlendiriliyorsunuz...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Founder badge */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Star className="size-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-bold text-amber-800">Kurucu Doktor Programı</span>
        </div>
        <ul className="space-y-1">
          {FOUNDER_BENEFITS.map((b) => (
            <li key={b} className="flex items-center gap-2 text-xs text-amber-700">
              <CheckCircle className="size-3 text-amber-500 shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      {/* Progress */}
      <div className="flex gap-2">
        {([1, 2, 3] as FormStep[]).map((s) => (
          <div
            key={s}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              step >= s ? "bg-[#0F766E]" : "bg-slate-200"
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-slate-400">Adım {step} / 3</p>

      {serverError && (
        <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {serverError}
        </div>
      )}

      {/* ── Step 1: Hesap Bilgileri ── */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900">Hesap Bilgileri</h3>

          <div className="space-y-2">
            <Label htmlFor="dr-name">Ad Soyad *</Label>
            <Input
              id="dr-name"
              placeholder="Adınız Soyadınız (unvan hariç)"
              {...register("name")}
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dr-email">E-posta *</Label>
            <Input
              id="dr-email"
              type="email"
              placeholder="doktor@email.com"
              {...register("email")}
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dr-phone">Telefon *</Label>
            <Input
              id="dr-phone"
              type="tel"
              placeholder="05XX XXX XX XX"
              {...register("phone")}
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dr-password">Şifre *</Label>
            <Input
              id="dr-password"
              type="password"
              placeholder="En az 8 karakter, büyük harf ve rakam"
              {...register("password")}
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
            {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
          </div>

          <Button
            type="button"
            onClick={goToStep2}
            className="w-full bg-[#0F766E] hover:bg-[#0D6862] text-white font-semibold"
          >
            Devam Et
          </Button>
        </div>
      )}

      {/* ── Step 2: Mesleki Bilgiler ── */}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900">Mesleki Bilgiler</h3>

          <div className="space-y-2">
            <Label>Unvan *</Label>
            <Select value={title} onValueChange={setTitle}>
              <SelectTrigger className="border-slate-200">
                <SelectValue placeholder="Unvanınızı seçin" />
              </SelectTrigger>
              <SelectContent>
                {TITLE_OPTIONS.map((t) => (
                  <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dr-experience">Deneyim Yılı *</Label>
            <Input
              id="dr-experience"
              type="number"
              min={0}
              max={60}
              placeholder="Kaç yıldır çalışıyorsunuz?"
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
          </div>

          <div className="space-y-2">
            <Label>Şehir *</Label>
            <Select value={city} onValueChange={(v) => { setCity(v); setDistrict(""); }}>
              <SelectTrigger className="border-slate-200">
                <SelectValue placeholder="Şehir seçin" />
              </SelectTrigger>
              <SelectContent>
                {turkeyProvinces.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {city && (
            <div className="space-y-2">
              <Label>İlçe *</Label>
              <Select value={district} onValueChange={setDistrict}>
                <SelectTrigger className="border-slate-200">
                  <SelectValue placeholder="İlçe seçin" />
                </SelectTrigger>
                <SelectContent>
                  {(turkeyData[city] ?? []).map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
              Geri
            </Button>
            <Button type="button" onClick={goToStep3} className="flex-1 bg-[#0F766E] hover:bg-[#0D6862] text-white font-semibold">
              Devam Et
            </Button>
          </div>
        </div>
      )}

      {/* ── Step 3: Diploma + Onay ── */}
      {step === 3 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900">Diploma & Onay</h3>

          {/* Diploma upload */}
          <div className="space-y-2">
            <Label>Diploma / Uzmanlık Belgesi</Label>
            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-teal-200 bg-teal-50/50 p-6 cursor-pointer hover:bg-teal-50 transition-colors">
              <Upload className="size-6 text-[#0F766E]" />
              <span className="text-sm text-slate-600">
                {diplomaFile ? diplomaFile.name : "Dosya seçin veya sürükleyin"}
              </span>
              <span className="text-xs text-slate-400">PDF, JPG, PNG (maks. 10MB)</span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setDiplomaFile(e.target.files?.[0] ?? null)}
                className="hidden"
              />
            </label>
          </div>

          {/* Consents */}
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 size-4 rounded accent-[#0F766E]"
                {...register("kvkkConsent")}
              />
              <span className="text-sm text-slate-600">
                <a href="/kvkk" target="_blank" className="text-[#0F766E] underline">KVKK</a> kapsamında kişisel verilerimin işlenmesine onay veriyorum. *
              </span>
            </label>
            {errors.kvkkConsent && (
              <p className="text-xs text-destructive">{errors.kvkkConsent.message}</p>
            )}

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 size-4 rounded accent-[#0F766E]"
                {...register("termsConsent")}
              />
              <span className="text-sm text-slate-600">
                <a href="/kullanim-sartlari" target="_blank" className="text-[#0F766E] underline">Kullanım şartlarını</a> okudum ve kabul ediyorum. *
              </span>
            </label>
            {errors.termsConsent && (
              <p className="text-xs text-destructive">{errors.termsConsent.message}</p>
            )}
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1" disabled={loading}>
              Geri
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Kaydediliyor...
                </span>
              ) : "Başvuruyu Tamamla"}
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}

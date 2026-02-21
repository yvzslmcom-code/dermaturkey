"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { doc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirestoreDb, getFirebaseStorage, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { slugify, removeUndefined } from "@/lib/utils";
import { turkeyData, turkeyProvinces } from "@/lib/data/turkey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Upload } from "lucide-react";
import type { DoctorTitle } from "@/types";

const TITLE_OPTIONS: { value: DoctorTitle; label: string }[] = [
  { value: "prof_dr", label: "Prof. Dr." },
  { value: "doc_dr", label: "Doç. Dr." },
  { value: "uzm_dr", label: "Uzm. Dr." },
  { value: "dr", label: "Dr." },
];

interface BecomeDoctorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BecomeDoctorDialog({ open, onOpenChange }: BecomeDoctorDialogProps) {
  const router = useRouter();
  const { user, userProfile, refreshUserProfile } = useAuthContext();
  const [title, setTitle] = useState<DoctorTitle | "">("");
  const [experienceYears, setExperienceYears] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [diplomaFile, setDiplomaFile] = useState<File | null>(null);
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [termsConsent, setTermsConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !userProfile || !isFirebaseConfigured()) return;
    if (!title) {
      setError("Lütfen unvanınızı seçin.");
      return;
    }
    if (!city) {
      setError("Lütfen şehir seçin.");
      return;
    }
    if (!district) {
      setError("Lütfen ilçe seçin.");
      return;
    }
    const exp = parseInt(experienceYears || "0", 10);
    if (Number.isNaN(exp) || exp < 0 || exp > 60) {
      setError("Geçerli bir deneyim yılı girin (0–60).");
      return;
    }
    if (!kvkkConsent || !termsConsent) {
      setError("KVKK ve kullanım şartları onayı gereklidir.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const db = getFirestoreDb();
      const storage = getFirebaseStorage();
      const uid = user.uid;
      const fullName = userProfile.name; // keep existing name or could prefix with title
      const titleLabel =
        title === "prof_dr" ? "Prof. Dr." : title === "doc_dr" ? "Doç. Dr." : title === "uzm_dr" ? "Uzm. Dr." : "Dr.";
      const displayName = fullName.startsWith("Dr.") || fullName.startsWith("Prof.") ? fullName : `${titleLabel} ${fullName}`;
      const slug = slugify(`${city}-dermatolog-${fullName.replace(/^(Prof\. Dr\.|Doç\. Dr\.|Uzm\. Dr\.|Dr\.)\s*/i, "").trim()}`);

      let diplomaUrl = "";
      if (diplomaFile) {
        const storageRef = ref(storage, `diplomas/${uid}/${diplomaFile.name}`);
        await uploadBytes(storageRef, diplomaFile);
        diplomaUrl = await getDownloadURL(storageRef);
      }

      await updateDoc(doc(db, "users", uid), removeUndefined({
        name: displayName,
        role: "doctor",
        updatedAt: serverTimestamp(),
      }));

      await setDoc(doc(db, "doctors", uid), removeUndefined({
        userId: uid,
        title,
        slug,
        name: displayName,
        bio: "",
        experienceYears: exp,
        gender: "male",
        specialtyId: "dermatoloji",
        specialtyName: "Dermatoloji",
        subSpecialties: [],
        treatments: [],
        languages: ["Türkçe"],
        education: [],
        certificates: [],
        consultationFee: 0,
        onlineFee: 0,
        acceptsInsurance: false,
        insuranceNames: [],
        sgkAgreement: false,
        isFounder: false,
        isFeatured: false,
        subscriptionTier: "free",
        viewCount: 0,
        phoneClickCount: 0,
        reviewCount: 0,
        averageRating: 0,
        primaryCity: city,
        primaryDistrict: district,
        diplomaUrl: diplomaUrl || null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }));

      await refreshUserProfile();
      onOpenChange(false);
      router.push("/doktor/dashboard");
    } catch (err: unknown) {
      setError("Başvuru kaydedilemedi. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" showCloseButton={!loading}>
        <DialogHeader>
          <DialogTitle>Doktor Hesabına Geç</DialogTitle>
          <DialogDescription>
            Mevcut hasta hesabınızı doktor hesabına dönüştürün. Bilgileriniz incelendikten sonra profiliniz yayınlanacaktır.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div>
          )}
          <div className="space-y-2">
            <Label>Unvan *</Label>
            <Select value={title} onValueChange={(v) => setTitle(v as DoctorTitle)}>
              <SelectTrigger className="border-slate-200">
                <SelectValue placeholder="Unvanınızı seçin" />
              </SelectTrigger>
              <SelectContent>
                {TITLE_OPTIONS.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="become-exp">Deneyim yılı *</Label>
            <Input
              id="become-exp"
              type="number"
              min={0}
              max={60}
              placeholder="Kaç yıldır çalışıyorsunuz?"
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              className="border-slate-200"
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
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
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
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="space-y-2">
            <Label>Diploma / Uzmanlık belgesi</Label>
            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-teal-200 bg-teal-50/50 p-4 cursor-pointer hover:bg-teal-50 transition-colors">
              <Upload className="size-5 text-[#0F766E]" />
              <span className="text-sm text-slate-600">
                {diplomaFile ? diplomaFile.name : "Dosya seçin veya sürükleyin"}
              </span>
              <span className="text-xs text-slate-400">PDF, JPG, PNG (maks. 10MB)</span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => setDiplomaFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={kvkkConsent}
                onChange={(e) => setKvkkConsent(e.target.checked)}
                className="mt-0.5 size-4 rounded accent-[#0F766E]"
              />
              <span className="text-sm text-slate-600">
                <a href="/kvkk" target="_blank" rel="noopener noreferrer" className="text-[#0F766E] underline">
                  KVKK
                </a>{" "}
                kapsamında kişisel verilerimin işlenmesine onay veriyorum. *
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={termsConsent}
                onChange={(e) => setTermsConsent(e.target.checked)}
                className="mt-0.5 size-4 rounded accent-[#0F766E]"
              />
              <span className="text-sm text-slate-600">
                <a href="/kullanim-sartlari" target="_blank" rel="noopener noreferrer" className="text-[#0F766E] underline">
                  Kullanım şartlarını
                </a>{" "}
                okudum ve kabul ediyorum. *
              </span>
            </label>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              İptal
            </Button>
            <Button type="submit" disabled={loading} className="bg-[#0F766E] hover:bg-[#0D6862] text-white">
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Gönderiliyor...
                </>
              ) : (
                "Başvuruyu Gönder"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  collection,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { updateProfile } from "firebase/auth";
import { getFirestoreDb, getFirebaseAuth, getFirebaseStorage, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { slugify, removeUndefined } from "@/lib/utils";
import { turkeyData, turkeyProvinces } from "@/lib/data/turkey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, Upload, Plus, X } from "lucide-react";
import type { DoctorTitle } from "@/types";

const TITLE_OPTIONS: { value: DoctorTitle; label: string }[] = [
  { value: "prof_dr", label: "Prof. Dr." },
  { value: "doc_dr", label: "Doç. Dr." },
  { value: "uzm_dr", label: "Uzm. Dr." },
  { value: "dr", label: "Dr." },
];

const LANGUAGES = [
  { id: "tr", label: "Türkçe" },
  { id: "en", label: "İngilizce" },
  { id: "ar", label: "Arapça" },
  { id: "de", label: "Almanca" },
  { id: "ru", label: "Rusça" },
];

const FACILITY_LABELS: { key: keyof typeof DEFAULT_FACILITIES; label: string }[] = [
  { key: "hasParking", label: "Otopark" },
  { key: "hasDisabilityAccess", label: "Engelli erişimi" },
  { key: "hasElevator", label: "Asansör" },
  { key: "hasWifi", label: "Wifi" },
  { key: "hasValet", label: "Vale" },
  { key: "hasPlayground", label: "Çocuk oyun alanı" },
  { key: "hasCafeteria", label: "Kafeterya" },
  { key: "pharmacyNearby", label: "Eczane yakınında" },
];

const DEFAULT_FACILITIES = {
  hasParking: false,
  hasDisabilityAccess: false,
  hasElevator: false,
  hasWifi: false,
  hasValet: false,
  hasPlayground: false,
  hasCafeteria: false,
  pharmacyNearby: false,
};

export function DoctorProfileForm() {
  const { user } = useAuthContext();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [avatarUploadFailed, setAvatarUploadFailed] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [loadedAvatarUrl, setLoadedAvatarUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [title, setTitle] = useState<DoctorTitle>("uzm_dr");
  const [bio, setBio] = useState("");
  const [treatments, setTreatments] = useState<string[]>([]);
  const [treatmentInput, setTreatmentInput] = useState("");
  const [consultationFee, setConsultationFee] = useState("");
  const [onlineFee, setOnlineFee] = useState("");
  const [education, setEducation] = useState<Array<{ school: string; degree: string; year: number }>>([]);
  const [certificates, setCertificates] = useState<Array<{ name: string; institution: string; year: number }>>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [faqItems, setFaqItems] = useState<Array<{ question: string; answer: string }>>([]);

  const [locName, setLocName] = useState("");
  const [locAddress, setLocAddress] = useState("");
  const [locCity, setLocCity] = useState("İstanbul");
  const [locDistrict, setLocDistrict] = useState("");
  const [locPhone, setLocPhone] = useState("");
  const [locFacilities, setLocFacilities] = useState(DEFAULT_FACILITIES);
  const [locPublicTransport, setLocPublicTransport] = useState("");

  useEffect(() => {
    if (!user?.uid || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    Promise.all([
      getDoc(doc(db, "doctors", user.uid)),
      getDoc(doc(db, "doctors", user.uid, "locations", "default")),
    ])
      .then(([docSnap, locSnap]) => {
        if (docSnap.exists()) {
          const d = docSnap.data();
          setName((d.name as string)?.replace(/^(Prof\. Dr\.|Doç\. Dr\.|Uzm\. Dr\.|Dr\.)\s*/i, "") ?? "");
          setTitle((d.title as DoctorTitle) ?? "uzm_dr");
          setBio((d.bio as string) ?? "");
          setTreatments((d.treatments as string[]) ?? []);
          setConsultationFee(String((d.consultationFee as number) ?? ""));
          setOnlineFee(String((d.onlineFee as number) ?? ""));
          setEducation((d.education as typeof education) ?? []);
          setCertificates((d.certificates as typeof certificates) ?? []);
          setLanguages((d.languages as string[]) ?? []);
          setFaqItems((d.faqItems as typeof faqItems) ?? []);
          setLoadedAvatarUrl((d.avatarUrl as string) ?? null);
        }
        if (locSnap.exists()) {
          const loc = locSnap.data();
          setLocName((loc?.name as string) ?? "");
          setLocAddress((loc?.address as string) ?? "");
          setLocCity((loc?.city as string) ?? "İstanbul");
          setLocDistrict((loc?.district as string) ?? "");
          setLocPhone((loc?.phone as string) ?? "");
          setLocPublicTransport((loc?.publicTransportInfo as string) ?? "");
          setLocFacilities({
            hasParking: !!loc?.hasParking,
            hasDisabilityAccess: !!loc?.hasDisabilityAccess,
            hasElevator: !!loc?.hasElevator,
            hasWifi: !!loc?.hasWifi,
            hasValet: !!loc?.hasValet,
            hasPlayground: !!loc?.hasPlayground,
            hasCafeteria: !!loc?.hasCafeteria,
            pharmacyNearby: !!loc?.pharmacyNearby,
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user?.uid]);

  function addTreatment() {
    const t = treatmentInput.trim();
    if (t && !treatments.includes(t)) {
      setTreatments([...treatments, t]);
      setTreatmentInput("");
    }
  }

  function removeTreatment(t: string) {
    setTreatments(treatments.filter((x) => x !== t));
  }

  function addEducation() {
    setEducation([...education, { school: "", degree: "", year: new Date().getFullYear() }]);
  }

  function updateEducation(i: number, field: "school" | "degree" | "year", value: string | number) {
    const next = [...education];
    next[i] = { ...next[i], [field]: value };
    setEducation(next);
  }

  function removeEducation(i: number) {
    setEducation(education.filter((_, idx) => idx !== i));
  }

  function addCertificate() {
    setCertificates([...certificates, { name: "", institution: "", year: new Date().getFullYear() }]);
  }

  function updateCertificate(i: number, field: "name" | "institution" | "year", value: string | number) {
    const next = [...certificates];
    next[i] = { ...next[i], [field]: value };
    setCertificates(next);
  }

  function removeCertificate(i: number) {
    setCertificates(certificates.filter((_, idx) => idx !== i));
  }

  function addFaq() {
    setFaqItems([...faqItems, { question: "", answer: "" }]);
  }

  function updateFaq(i: number, field: "question" | "answer", value: string) {
    const next = [...faqItems];
    next[i] = { ...next[i], [field]: value };
    setFaqItems(next);
  }

  function removeFaq(i: number) {
    setFaqItems(faqItems.filter((_, idx) => idx !== i));
  }

  function toggleLanguage(id: string) {
    setLanguages((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  }

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file?.type.startsWith("image/")) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user?.uid || !isFirebaseConfigured()) return;
    setSaving(true);
    setSaved(false);
    setSubmitError(null);
    setAvatarUploadFailed(false);
    try {
      const db = getFirestoreDb();
      const auth = getFirebaseAuth();
      const storage = getFirebaseStorage();
      const titleLabel = TITLE_OPTIONS.find((t) => t.value === title)?.label ?? "Dr.";
      const fullName = `${titleLabel} ${name.trim()}`;
      const slug = slugify(`${locCity}-dermatolog-${name.trim()}`);

      let avatarUrl: string | undefined;
      if (avatarFile) {
        try {
          const storageRef = ref(storage, `avatars/${user.uid}/${avatarFile.name}`);
          await uploadBytes(storageRef, avatarFile);
          avatarUrl = await getDownloadURL(storageRef);
          await updateProfile(auth.currentUser!, { photoURL: avatarUrl });
        } catch (avatarErr) {
          console.warn("Avatar upload failed, saving profile without new photo:", avatarErr);
          setAvatarUploadFailed(true);
        }
      }

      const doctorPayload = removeUndefined({
        userId: user.uid,
        title,
        slug,
        name: fullName,
        bio: bio.trim() || null,
        treatments,
        consultationFee: consultationFee ? parseInt(consultationFee, 10) : undefined,
        onlineFee: onlineFee ? parseInt(onlineFee, 10) : undefined,
        education,
        certificates,
        languages: languages.length ? languages : ["Türkçe"],
        faqItems: faqItems.filter((f) => f.question.trim()),
        primaryCity: locCity,
        primaryDistrict: locDistrict.trim() || null,
        updatedAt: serverTimestamp(),
        avatarUrl: avatarUrl ?? loadedAvatarUrl ?? undefined,
      });
      await setDoc(
        doc(db, "doctors", user.uid),
        doctorPayload,
        { merge: true }
      );

      const existingLoc = await getDoc(doc(db, "doctors", user.uid, "locations", "default"));
      const existingData = existingLoc.exists() ? existingLoc.data() : {};
      await setDoc(
        doc(db, "doctors", user.uid, "locations", "default"),
        removeUndefined({
          name: locName.trim() || "Ana Muayenehane",
          address: locAddress.trim(),
          city: locCity,
          district: locDistrict.trim() || null,
          phone: locPhone.trim() || null,
          publicTransportInfo: locPublicTransport.trim() || null,
          ...locFacilities,
          workingHours: existingData.workingHours ?? {},
          appointmentDuration: existingData.appointmentDuration ?? 30,
          isPrimary: true,
          updatedAt: serverTimestamp(),
        }),
        { merge: true }
      );

      if (avatarUrl) setLoadedAvatarUrl(avatarUrl);
      setSaved(true);
      setTimeout(() => { setSaved(false); setAvatarUploadFailed(false); }, 5000);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("doctor-profile-saved"));
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Profil kaydedilirken bir hata oluştu.";
      setSubmitError(message);
      console.error("Doctor profile save error:", err);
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
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Avatar */}
      <Card>
        <CardHeader>
          <CardTitle>Profil Fotoğrafı</CardTitle>
          <CardDescription>JPG, PNG veya WebP, max 5 MB</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Avatar className="h-24 w-24 rounded-xl">
            <AvatarImage src={avatarPreview ?? loadedAvatarUrl ?? undefined} className="rounded-xl" />
            <AvatarFallback className="rounded-xl bg-[#0F766E]/10 text-[#0F766E] text-2xl">
              {name.slice(0, 2).toUpperCase() || "DR"}
            </AvatarFallback>
          </Avatar>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
            <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
              <Upload className="size-4 mr-2" />
              Fotoğraf Yükle
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Ad, Unvan */}
      <Card>
        <CardHeader>
          <CardTitle>Kimlik Bilgileri</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Ad Soyad</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Ad Soyad (unvan hariç)" />
            </div>
            <div className="space-y-2">
              <Label>Unvan</Label>
              <Select value={title} onValueChange={(v) => setTitle(v as DoctorTitle)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TITLE_OPTIONS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Biyografi</Label>
            <Textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={5} placeholder="Kendinizi ve uzmanlık alanlarınızı tanıtın..." />
          </div>
        </CardContent>
      </Card>

      {/* Tedaviler */}
      <Card>
        <CardHeader>
          <CardTitle>Tedaviler</CardTitle>
          <CardDescription>Akne, Botoks, PRP, Lazer gibi ekleyin</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex gap-2">
            <Input
              value={treatmentInput}
              onChange={(e) => setTreatmentInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTreatment())}
              placeholder="Tedavi adı yazıp Enter veya Ekle"
            />
            <Button type="button" variant="outline" onClick={addTreatment}>Ekle</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {treatments.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-sm">
                {t}
                <button type="button" onClick={() => removeTreatment(t)}><X className="size-3.5" /></button>
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Ücretler */}
      <Card>
        <CardHeader>
          <CardTitle>Muayene Ücretleri (₺)</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Yüz yüze muayene</Label>
            <Input type="number" min={0} value={consultationFee} onChange={(e) => setConsultationFee(e.target.value)} placeholder="1200" />
          </div>
          <div className="space-y-2">
            <Label>Online görüşme</Label>
            <Input type="number" min={0} value={onlineFee} onChange={(e) => setOnlineFee(e.target.value)} placeholder="900" />
          </div>
        </CardContent>
      </Card>

      {/* Eğitim */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Eğitim</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addEducation}><Plus className="size-4 mr-1" /> Ekle</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {education.map((edu, i) => (
            <div key={i} className="flex flex-wrap gap-2 rounded-lg border p-3">
              <Input placeholder="Okul" value={edu.school} onChange={(e) => updateEducation(i, "school", e.target.value)} className="flex-1 min-w-[120px]" />
              <Input placeholder="Bölüm / Derece" value={edu.degree} onChange={(e) => updateEducation(i, "degree", e.target.value)} className="flex-1 min-w-[120px]" />
              <Input type="number" placeholder="Yıl" value={edu.year || ""} onChange={(e) => updateEducation(i, "year", parseInt(e.target.value, 10) || 0)} className="w-20" />
              <Button type="button" variant="ghost" size="sm" onClick={() => removeEducation(i)}><X className="size-4" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Sertifikalar */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Sertifikalar</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addCertificate}><Plus className="size-4 mr-1" /> Ekle</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {certificates.map((cert, i) => (
            <div key={i} className="flex flex-wrap gap-2 rounded-lg border p-3">
              <Input placeholder="Sertifika adı" value={cert.name} onChange={(e) => updateCertificate(i, "name", e.target.value)} className="flex-1 min-w-[120px]" />
              <Input placeholder="Kurum" value={cert.institution} onChange={(e) => updateCertificate(i, "institution", e.target.value)} className="flex-1 min-w-[120px]" />
              <Input type="number" placeholder="Yıl" value={cert.year || ""} onChange={(e) => updateCertificate(i, "year", parseInt(e.target.value, 10) || 0)} className="w-20" />
              <Button type="button" variant="ghost" size="sm" onClick={() => removeCertificate(i)}><X className="size-4" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Diller */}
      <Card>
        <CardHeader>
          <CardTitle>Diller</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {LANGUAGES.map((lang) => (
              <label key={lang.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={languages.includes(lang.id)}
                  onChange={() => toggleLanguage(lang.id)}
                  className="size-4 rounded accent-[#0F766E]"
                />
                <span className="text-sm">{lang.label}</span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* SSS */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Sıkça Sorulan Sorular</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addFaq}><Plus className="size-4 mr-1" /> Ekle</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {faqItems.map((faq, i) => (
            <div key={i} className="rounded-lg border p-3 space-y-2">
              <Input placeholder="Soru" value={faq.question} onChange={(e) => updateFaq(i, "question", e.target.value)} />
              <Textarea placeholder="Cevap" value={faq.answer} onChange={(e) => updateFaq(i, "answer", e.target.value)} rows={2} />
              <Button type="button" variant="ghost" size="sm" onClick={() => removeFaq(i)}><X className="size-4 mr-1" /> Kaldır</Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Lokasyon */}
      <Card>
        <CardHeader>
          <CardTitle>Lokasyon Bilgileri</CardTitle>
          <CardDescription>Klinik adı, adres, il, ilçe, telefon</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Klinik / Muayenehane adı</Label>
              <Input value={locName} onChange={(e) => setLocName(e.target.value)} placeholder="Örn. XYZ Dermatoloji" />
            </div>
            <div className="space-y-2">
              <Label>Telefon</Label>
              <Input type="tel" value={locPhone} onChange={(e) => setLocPhone(e.target.value)} placeholder="05XX XXX XX XX" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Adres</Label>
            <Input value={locAddress} onChange={(e) => setLocAddress(e.target.value)} placeholder="Cadde, no, bina" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>İl</Label>
              <Select value={locCity} onValueChange={(v) => { setLocCity(v); setLocDistrict(""); }}>
                <SelectTrigger><SelectValue placeholder="İl seçin" /></SelectTrigger>
                <SelectContent>
                  {turkeyProvinces.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>İlçe</Label>
              <Select value={locDistrict} onValueChange={setLocDistrict}>
                <SelectTrigger><SelectValue placeholder="İlçe seçin" /></SelectTrigger>
                <SelectContent>
                  {(turkeyData[locCity] ?? []).map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Toplu taşıma bilgisi</Label>
            <Input value={locPublicTransport} onChange={(e) => setLocPublicTransport(e.target.value)} placeholder="Kadıköy metro 3 dk" />
          </div>
          <div>
            <Label className="mb-2 block">Tesis özellikleri</Label>
            <div className="flex flex-wrap gap-4">
              {FACILITY_LABELS.map(({ key, label }) => (
                <label key={key} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={!!locFacilities[key]}
                    onChange={(e) => setLocFacilities((prev) => ({ ...prev, [key]: e.target.checked }))}
                    className="size-4 rounded accent-[#0F766E]"
                  />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={saving} className="bg-[#0F766E] hover:bg-[#0D6862] text-white">
          {saving ? <><Loader2 className="size-4 animate-spin mr-2" /> Kaydediliyor...</> : "Değişiklikleri Kaydet"}
        </Button>
        {saved && <span className="text-sm font-medium text-emerald-600">Profil güncellendi.</span>}
        {avatarUploadFailed && <span className="text-sm font-medium text-amber-600">Profil kaydedildi; fotoğraf yüklenemedi (Storage izinlerini kontrol edin).</span>}
        {submitError && <span className="text-sm font-medium text-red-600">{submitError}</span>}
      </div>
    </form>
  );
}

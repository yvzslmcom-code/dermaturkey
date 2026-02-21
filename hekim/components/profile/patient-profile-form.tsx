"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateProfile } from "firebase/auth";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { getFirebaseAuth, getFirestoreDb, getFirebaseStorage, isFirebaseConfigured } from "@/lib/firebase/config";
import { patientProfileSchema, changePasswordSchema, type PatientProfileValues, type ChangePasswordValues } from "@/lib/validations/profile";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { removeUndefined } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Upload, User } from "lucide-react";

export function PatientProfileForm() {
  const { user, userProfile, refreshUserProfile } = useAuthContext();
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const displayName = userProfile?.name ?? user?.displayName ?? user?.email?.split("@")[0] ?? "";
  const avatarUrl = userProfile?.avatarUrl ?? user?.photoURL ?? null;

  const profileForm = useForm<PatientProfileValues>({
    resolver: zodResolver(patientProfileSchema),
    defaultValues: {
      name: displayName || "",
      phone: userProfile?.phone ?? "",
    },
  });

  const passwordForm = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  useEffect(() => {
    if (userProfile) {
      profileForm.reset({ name: userProfile.name, phone: userProfile.phone ?? "" });
    }
  }, [userProfile?.name, userProfile?.phone]);

  async function onAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !user || !isFirebaseConfigured()) return;
    if (!file.type.startsWith("image/")) {
      setProfileError("Lütfen bir resim dosyası seçin (JPG, PNG, WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProfileError("Dosya boyutu 5 MB'dan küçük olmalıdır.");
      return;
    }
    setProfileError(null);
    setAvatarLoading(true);
    try {
      const storage = getFirebaseStorage();
      const storageRef = ref(storage, `avatars/${user.uid}/${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      const db = getFirestoreDb();
      await updateDoc(doc(db, "users", user.uid), removeUndefined({
        avatarUrl: url,
        updatedAt: serverTimestamp(),
      }));
      await updateProfile(user, { photoURL: url });
      await refreshUserProfile();
    } catch {
      setProfileError("Avatar yüklenemedi. Lütfen tekrar deneyin.");
    } finally {
      setAvatarLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function onProfileSubmit(data: PatientProfileValues) {
    if (!user || !isFirebaseConfigured()) return;
    setProfileError(null);
    setProfileSuccess(false);
    setProfileLoading(true);
    try {
      const db = getFirestoreDb();
      await updateDoc(doc(db, "users", user.uid), removeUndefined({
        name: data.name,
        phone: data.phone || null,
        updatedAt: serverTimestamp(),
      }));
      await updateProfile(user, { displayName: data.name });
      await refreshUserProfile();
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch {
      setProfileError("Profil güncellenemedi. Lütfen tekrar deneyin.");
    } finally {
      setProfileLoading(false);
    }
  }

  async function onPasswordSubmit(data: ChangePasswordValues) {
    if (!user || !user.email || !isFirebaseConfigured()) return;
    setPasswordError(null);
    setPasswordSuccess(false);
    setPasswordLoading(true);
    try {
      const auth = getFirebaseAuth();
      const cred = EmailAuthProvider.credential(user.email, data.currentPassword);
      await reauthenticateWithCredential(auth.currentUser!, cred);
      await updatePassword(auth.currentUser!, data.newPassword);
      setPasswordSuccess(true);
      passwordForm.reset({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setPasswordSuccess(false), 3000);
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? "";
      if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setPasswordError("Mevcut şifre hatalı.");
      } else if (code === "auth/requires-recent-login") {
        setPasswordError("Şifre değiştirmek için lütfen tekrar giriş yapın.");
      } else {
        setPasswordError("Şifre güncellenemedi. Lütfen tekrar deneyin.");
      }
    } finally {
      setPasswordLoading(false);
    }
  }

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* Profil bilgileri */}
      <Card className="border-teal-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#0F766E]">
            <User className="size-5" />
            Profil Bilgileri
          </CardTitle>
          <CardDescription>Ad, e-posta ve telefonunuzu görüntüleyin ve düzenleyin.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 rounded-full">
              {avatarUrl && <AvatarImage src={avatarUrl} alt="" className="rounded-full" />}
              <AvatarFallback className="rounded-full bg-[#0F766E]/10 text-[#0F766E] text-xl font-medium">
                {(displayName || "K").slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onAvatarChange}
                disabled={avatarLoading}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={avatarLoading}
                className="gap-2"
              >
                {avatarLoading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Upload className="size-4" />
                )}
                {avatarLoading ? "Yükleniyor..." : "Fotoğraf yükle"}
              </Button>
              <p className="mt-1 text-xs text-slate-500">JPG, PNG veya WebP, max 5 MB</p>
            </div>
          </div>

          {profileError && (
            <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {profileError}
            </div>
          )}
          {profileSuccess && (
            <div className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              Profil kaydedildi.
            </div>
          )}

          <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profile-name">Ad Soyad</Label>
              <Input
                id="profile-name"
                {...profileForm.register("name")}
                className="border-slate-200 focus-visible:ring-[#0F766E]/30"
              />
              {profileForm.formState.errors.name && (
                <p className="text-xs text-destructive">{profileForm.formState.errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-email">E-posta</Label>
              <Input
                id="profile-email"
                type="email"
                value={user.email ?? ""}
                readOnly
                disabled
                className="bg-slate-50 text-slate-500"
              />
              <p className="text-xs text-slate-500">E-posta değiştirmek için destek ile iletişime geçin.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-phone">Telefon</Label>
              <Input
                id="profile-phone"
                type="tel"
                placeholder="05XX XXX XX XX"
                {...profileForm.register("phone")}
                className="border-slate-200 focus-visible:ring-[#0F766E]/30"
              />
              {profileForm.formState.errors.phone && (
                <p className="text-xs text-destructive">{profileForm.formState.errors.phone.message}</p>
              )}
            </div>
            <Button
              type="submit"
              disabled={profileLoading}
              className="bg-[#0F766E] hover:bg-[#0D6862] text-white"
            >
              {profileLoading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Kaydediliyor...
                </>
              ) : (
                "Kaydet"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Şifre değiştir */}
      <Card className="border-teal-100">
        <CardHeader>
          <CardTitle className="text-[#0F766E]">Şifre Değiştir</CardTitle>
          <CardDescription>Hesap güvenliğiniz için güçlü bir şifre kullanın.</CardDescription>
        </CardHeader>
        <CardContent>
          {passwordError && (
            <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {passwordError}
            </div>
          )}
          {passwordSuccess && (
            <div className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              Şifre güncellendi.
            </div>
          )}
          <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Mevcut şifre</Label>
              <Input
                id="current-password"
                type="password"
                {...passwordForm.register("currentPassword")}
                className="border-slate-200 focus-visible:ring-[#0F766E]/30"
              />
              {passwordForm.formState.errors.currentPassword && (
                <p className="text-xs text-destructive">{passwordForm.formState.errors.currentPassword.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Yeni şifre</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="En az 8 karakter, büyük harf ve rakam"
                {...passwordForm.register("newPassword")}
                className="border-slate-200 focus-visible:ring-[#0F766E]/30"
              />
              {passwordForm.formState.errors.newPassword && (
                <p className="text-xs text-destructive">{passwordForm.formState.errors.newPassword.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Yeni şifre (tekrar)</Label>
              <Input
                id="confirm-password"
                type="password"
                {...passwordForm.register("confirmPassword")}
                className="border-slate-200 focus-visible:ring-[#0F766E]/30"
              />
              {passwordForm.formState.errors.confirmPassword && (
                <p className="text-xs text-destructive">{passwordForm.formState.errors.confirmPassword.message}</p>
              )}
            </div>
            <Button
              type="submit"
              variant="outline"
              disabled={passwordLoading}
              className="border-[#0F766E] text-[#0F766E] hover:bg-teal-50"
            >
              {passwordLoading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Güncelleniyor...
                </>
              ) : (
                "Şifreyi Güncelle"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

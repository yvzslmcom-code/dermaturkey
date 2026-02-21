"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  updateEmail,
  deleteUser,
} from "firebase/auth";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { getFirebaseAuth, getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { useRouter } from "next/navigation";
import { changePasswordSchema, type ChangePasswordValues } from "@/lib/validations/profile";
import { removeUndefined } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, Key, Mail, Bell, Trash2, AlertTriangle } from "lucide-react";
import { z } from "zod";

const emailChangeSchema = z.object({
  newEmail: z.string().email("Geçerli bir e-posta adresi girin"),
  password: z.string().min(1, "Şifre gerekli"),
});

type EmailChangeValues = z.infer<typeof emailChangeSchema>;

export default function DoktorAyarlarPage() {
  const { user, signOut } = useAuthContext();
  const router = useRouter();
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailSuccess, setEmailSuccess] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [notifLoading, setNotifLoading] = useState(false);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const passwordForm = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const emailForm = useForm<EmailChangeValues>({
    resolver: zodResolver(emailChangeSchema),
    defaultValues: { newEmail: user?.email ?? "", password: "" },
  });

  useEffect(() => {
    if (user?.email) emailForm.setValue("newEmail", user.email);
  }, [user?.email]);

  useEffect(() => {
    if (!user?.uid || !isFirebaseConfigured()) return;
    getDoc(doc(getFirestoreDb(), "users", user.uid)).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setEmailNotif(d.emailNotifications !== false);
        setSmsNotif(d.smsNotifications === true);
      }
    });
  }, [user?.uid]);

  async function onPasswordSubmit(data: ChangePasswordValues) {
    if (!user?.email || !isFirebaseConfigured()) return;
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

  async function onEmailSubmit(data: EmailChangeValues) {
    if (!user?.email || !isFirebaseConfigured()) return;
    setEmailError(null);
    setEmailSuccess(false);
    setEmailLoading(true);
    try {
      const auth = getFirebaseAuth();
      const cred = EmailAuthProvider.credential(user.email, data.password);
      await reauthenticateWithCredential(auth.currentUser!, cred);
      await updateEmail(auth.currentUser!, data.newEmail);
      setEmailSuccess(true);
      emailForm.setValue("password", "");
      setTimeout(() => setEmailSuccess(false), 3000);
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? "";
      if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setEmailError("Şifre hatalı.");
      } else if (code === "auth/email-already-in-use") {
        setEmailError("Bu e-posta adresi zaten kullanımda.");
      } else {
        setEmailError("E-posta güncellenemedi. Lütfen tekrar deneyin.");
      }
    } finally {
      setEmailLoading(false);
    }
  }

  async function onNotifSave() {
    if (!user?.uid || !isFirebaseConfigured()) return;
    setNotifLoading(true);
    try {
      await updateDoc(
        doc(getFirestoreDb(), "users", user.uid),
        removeUndefined({
          emailNotifications: emailNotif,
          smsNotifications: smsNotif,
          updatedAt: serverTimestamp(),
        })
      );
    } finally {
      setNotifLoading(false);
    }
  }

  async function onDeleteAccount() {
    if (deleteConfirm !== "HESABIMI SİL" || !user || !isFirebaseConfigured()) return;
    setDeleteError(null);
    setDeleteLoading(true);
    try {
      const auth = getFirebaseAuth();
      await deleteUser(auth.currentUser!);
      await signOut();
      router.replace("/");
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? "";
      if (code === "auth/requires-recent-login") {
        setDeleteError("Hesap silmek için lütfen tekrar giriş yapın.");
      } else {
        setDeleteError("Hesap silinemedi. Lütfen tekrar deneyin veya destek ile iletişime geçin.");
      }
    } finally {
      setDeleteLoading(false);
    }
  }

  return (
    <div className="p-4 md:p-6">
      <div className="mx-auto max-w-2xl space-y-8">
        <h1 className="text-2xl font-bold text-slate-900">Ayarlar</h1>

        {/* Şifre değiştirme */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="size-5 text-[#0F766E]" />
              Şifre Değiştir
            </CardTitle>
            <CardDescription>Hesap güvenliğiniz için güçlü bir şifre kullanın.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="currentPassword">Mevcut şifre</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  {...passwordForm.register("currentPassword")}
                  className="mt-1"
                />
                {passwordForm.formState.errors.currentPassword && (
                  <p className="mt-1 text-sm text-red-600">{passwordForm.formState.errors.currentPassword.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="newPassword">Yeni şifre</Label>
                <Input id="newPassword" type="password" {...passwordForm.register("newPassword")} className="mt-1" />
                {passwordForm.formState.errors.newPassword && (
                  <p className="mt-1 text-sm text-red-600">{passwordForm.formState.errors.newPassword.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="confirmPassword">Yeni şifre (tekrar)</Label>
                <Input id="confirmPassword" type="password" {...passwordForm.register("confirmPassword")} className="mt-1" />
                {passwordForm.formState.errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-600">{passwordForm.formState.errors.confirmPassword.message}</p>
                )}
              </div>
              {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
              {passwordSuccess && <p className="text-sm text-emerald-600">Şifre güncellendi.</p>}
              <Button type="submit" disabled={passwordLoading} className="bg-[#0F766E] hover:bg-[#0D6862]">
                {passwordLoading ? <Loader2 className="size-4 animate-spin" /> : "Şifreyi Güncelle"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* E-posta değiştirme */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="size-5 text-[#0F766E]" />
              E-posta Değiştir
            </CardTitle>
            <CardDescription>Giriş ve bildirimler için kullanılan e-posta adresiniz.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="newEmail">Yeni e-posta</Label>
                <Input id="newEmail" type="email" {...emailForm.register("newEmail")} className="mt-1" />
                {emailForm.formState.errors.newEmail && (
                  <p className="mt-1 text-sm text-red-600">{emailForm.formState.errors.newEmail.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="emailPassword">Mevcut şifre (doğrulama)</Label>
                <Input id="emailPassword" type="password" {...emailForm.register("password")} className="mt-1" />
                {emailForm.formState.errors.password && (
                  <p className="mt-1 text-sm text-red-600">{emailForm.formState.errors.password.message}</p>
                )}
              </div>
              {emailError && <p className="text-sm text-red-600">{emailError}</p>}
              {emailSuccess && <p className="text-sm text-emerald-600">E-posta güncellendi.</p>}
              <Button type="submit" disabled={emailLoading} className="bg-[#0F766E] hover:bg-[#0D6862]">
                {emailLoading ? <Loader2 className="size-4 animate-spin" /> : "E-postayı Güncelle"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Bildirim tercihleri */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="size-5 text-[#0F766E]" />
              Bildirim Tercihleri
            </CardTitle>
            <CardDescription>Randevu ve hatırlatmalar için bildirim türlerini seçin.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={emailNotif}
                onChange={(e) => setEmailNotif(e.target.checked)}
                className="size-4 rounded accent-[#0F766E]"
              />
              <span className="text-sm font-medium text-slate-700">E-posta bildirimleri</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={smsNotif}
                onChange={(e) => setSmsNotif(e.target.checked)}
                className="size-4 rounded accent-[#0F766E]"
              />
              <span className="text-sm font-medium text-slate-700">SMS bildirimleri</span>
            </label>
            <Button onClick={onNotifSave} disabled={notifLoading} className="bg-[#0F766E] hover:bg-[#0D6862]">
              {notifLoading ? <Loader2 className="size-4 animate-spin" /> : "Tercihleri Kaydet"}
            </Button>
          </CardContent>
        </Card>

        {/* Hesap silme */}
        <Card className="border-red-200 bg-red-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <Trash2 className="size-5" />
              Hesabı Sil
            </CardTitle>
            <CardDescription>
              Bu işlem geri alınamaz. Tüm profil, randevu ve verileriniz kalıcı olarak silinecektir.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive" onClick={() => setDeleteModalOpen(true)}>
              Hesabımı Sil
            </Button>
          </CardContent>
        </Card>
      </div>

      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="size-5" />
              Hesabı Silmek İstediğinize Emin misiniz?
            </DialogTitle>
            <DialogDescription>
              Bu işlem geri alınamaz. Tüm verileriniz silinecektir. Onaylamak için aşağıya{" "}
              <strong>HESABIMI SİL</strong> yazın.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="deleteConfirm">Onay metni</Label>
            <Input
              id="deleteConfirm"
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              placeholder="HESABIMI SİL"
              className="border-red-200 focus:ring-red-500"
            />
          </div>
          {deleteError && <p className="text-sm text-red-600">{deleteError}</p>}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              İptal
            </Button>
            <Button
              variant="destructive"
              disabled={deleteConfirm !== "HESABIMI SİL" || deleteLoading}
              onClick={onDeleteAccount}
            >
              {deleteLoading ? <Loader2 className="size-4 animate-spin" /> : "Hesabı Kalıcı Olarak Sil"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

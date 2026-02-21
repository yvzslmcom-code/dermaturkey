"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { getFirebaseAuth, getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { removeUndefined } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function getFirebaseErrorMessage(code: string): string {
  switch (code) {
    case "auth/email-already-in-use":
      return "Bu e-posta adresi zaten kullanımda.";
    case "auth/weak-password":
      return "Şifre çok zayıf. En az 6 karakter kullanın.";
    case "auth/invalid-email":
      return "Geçersiz e-posta adresi.";
    case "auth/network-request-failed":
      return "Bağlantı hatası. İnternet bağlantınızı kontrol edin.";
    default:
      return "Kayıt oluşturulamadı. Lütfen tekrar deneyin.";
  }
}

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function createUserDoc(uid: string, data: { name: string; email: string; phone?: string }) {
    const db = getFirestoreDb();
    await setDoc(doc(db, "users", uid), removeUndefined({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      role: "patient",
      isVerified: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!isFirebaseConfigured()) {
      setError(
        "Kayıt şu an kullanılamıyor: Firebase yapılandırılmamış. .env.local dosyasına NEXT_PUBLIC_FIREBASE_* değişkenlerini ekleyin. .env.example dosyasına bakın."
      );
      return;
    }
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCred.user, { displayName: name });
      await createUserDoc(userCred.user.uid, { name, email, phone });
      router.push("/");
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? "";
      setError(getFirebaseErrorMessage(code));
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setError(null);
    if (!isFirebaseConfigured()) {
      setError(
        "Google ile kayıt için Firebase yapılandırması gerekli. .env.local dosyasını kontrol edin."
      );
      return;
    }
    setGoogleLoading(true);
    try {
      const auth = getFirebaseAuth();
      const db = getFirestoreDb();
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const { getDoc } = await import("firebase/firestore");
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await createUserDoc(user.uid, {
          name: user.displayName ?? "",
          email: user.email ?? "",
        });
      }
      router.push("/");
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? "";
      if (code !== "auth/popup-closed-by-user") {
        setError(getFirebaseErrorMessage(code));
      }
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <Card className="w-full border-teal-100 shadow-lg shadow-teal-900/5">
      <CardHeader>
        <CardTitle className="text-slate-900">Kayıt Ol</CardTitle>
        <CardDescription>HekimBul&apos;a hasta olarak ücretsiz kayıt olun.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
              {error}
            </div>
          )}

          {/* Google Sign Up */}
          <Button
            type="button"
            variant="outline"
            className="w-full border-slate-200 hover:bg-slate-50"
            onClick={handleGoogleSignIn}
            disabled={googleLoading || loading}
          >
            <svg className="mr-2 size-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            {googleLoading ? "Yükleniyor..." : "Google ile Kayıt Ol"}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs text-slate-400">
              <span className="bg-white px-3">veya e-posta ile</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reg-name">Ad Soyad</Label>
            <Input
              id="reg-name"
              type="text"
              placeholder="Adınız Soyadınız"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-email">E-posta</Label>
            <Input
              id="reg-email"
              type="email"
              placeholder="ornek@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-phone">Telefon <span className="text-slate-400 font-normal">(opsiyonel)</span></Label>
            <Input
              id="reg-phone"
              type="tel"
              placeholder="05XX XXX XX XX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reg-password">Şifre</Label>
            <Input
              id="reg-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              className="border-slate-200 focus-visible:ring-[#0F766E]/30 focus-visible:border-[#0F766E]"
            />
            <p className="text-xs text-muted-foreground">En az 6 karakter</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button
            type="submit"
            className="w-full bg-[#0F766E] hover:bg-[#0D6862] text-white font-semibold"
            disabled={loading || googleLoading}
          >
            {loading ? "Kayıt yapılıyor..." : "Kayıt Ol"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Zaten hesabınız var mı?{" "}
            <Link href="/giris" className="font-medium text-[#0F766E] underline-offset-4 hover:underline">
              Giriş yapın
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}

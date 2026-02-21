import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Giriş Yap",
  description: "HekimBul hasta hesabınıza giriş yapın.",
  robots: { index: false },
};

export default async function GirisPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const params = await searchParams;
  const redirectTo = params.redirect && params.redirect.startsWith("/") ? params.redirect : "/";
  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-br from-[#F0FDFA] via-white to-white">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#14B8A6]/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#F59E0B]/8 blur-3xl" />
      </div>

      <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          {/* Brand header */}
          <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0F766E]">
                <Leaf className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold">
                <span className="text-[#0F766E]">Derma</span>
                <span className="text-[#F59E0B]">Turkey</span>
              </span>
            </Link>
            <h1 className="text-2xl font-bold text-slate-900">Tekrar hoş geldiniz</h1>
            <p className="mt-1 text-sm text-slate-500">
              DermaTurkey hasta hesabınıza giriş yapın
            </p>
          </div>

          <LoginForm
            redirect={redirectTo}
            title="Giriş Yap"
            description="E-posta ve şifrenizle devam edin"
          />

          <p className="text-center text-xs text-slate-400">
            Doktor musunuz?{" "}
            <Link href="/doktor/giris" className="font-medium text-[#0F766E] hover:underline underline-offset-4">
              Doktor girişi
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

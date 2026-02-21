import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Kayıt Ol",
  description: "HekimBul'a hasta olarak ücretsiz kayıt olun.",
  robots: { index: false },
};

export default function KayitPage() {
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
            <h1 className="text-2xl font-bold text-slate-900">Ücretsiz hesap oluşturun</h1>
            <p className="mt-1 text-sm text-slate-500">
              Türkiye&apos;nin dermatoloji platformuna katılın
            </p>
          </div>

          <RegisterForm />

          <p className="text-center text-xs text-slate-400">
            Doktor musunuz?{" "}
            <Link href="/doktor/kayit" className="font-medium text-[#0F766E] hover:underline underline-offset-4">
              Doktor olarak katılın
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

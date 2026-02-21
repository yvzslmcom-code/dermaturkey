import type { Metadata } from "next";
import { DoctorRegisterForm } from "@/components/auth/doctor-register-form";
import { Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "Doktor Kayıt — Kurucu Doktor Programı",
  description:
    "DermaTurkey Kurucu Doktor Programına katılın. İlk 50 doktora özel: 6 ay ücretsiz Premium + kalıcı Kurucu Doktor rozeti.",
  robots: { index: false },
};

export default function DoktorKayitPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white">
      <div className="container px-4 py-16 md:px-6">
        <div className="mx-auto max-w-lg">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F766E]">
              <Leaf className="size-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Doktor Kaydı</h1>
            <p className="mt-2 text-slate-500">
              Kurucu Doktor Programı ile DermaTurkey&apos;e katılın
            </p>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-teal-100 bg-white p-6 shadow-lg shadow-teal-900/5 md:p-8">
            <DoctorRegisterForm />
          </div>

          <p className="mt-6 text-center text-sm text-slate-400">
            Zaten hesabınız var mı?{" "}
            <a href="/doktor/giris" className="font-medium text-[#0F766E] underline-offset-4 hover:underline">
              Giriş yapın
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Doktor Girişi",
  description: "HekimBul doktor panelinize giriş yapın.",
  robots: { index: false },
};

export default function DoktorGirisPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <LoginForm
          redirect="/doktor/dashboard"
          title="Doktor Girişi"
          description="Doktor panelinize giriş yapın."
          isDoctorLogin
        />
      </div>
    </div>
  );
}

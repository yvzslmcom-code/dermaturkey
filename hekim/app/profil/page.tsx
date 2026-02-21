"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { PatientProfileForm } from "@/components/profile/patient-profile-form";
import { BecomeDoctorDialog } from "@/components/profile/become-doctor-dialog";
import { Button } from "@/components/ui/button";
import { Leaf, Stethoscope } from "lucide-react";

export default function ProfilPage() {
  const router = useRouter();
  const { user, userProfile, loading } = useAuthContext();
  const [becomeDoctorOpen, setBecomeDoctorOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/giris?redirect=/profil");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Yükleniyor...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const isDoctor = userProfile?.role === "doctor";

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white">
      <div className="container px-4 py-10 md:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F766E]">
              <Leaf className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Profilim</h1>
              <p className="text-slate-500">Bilgilerinizi görüntüleyin ve düzenleyin.</p>
            </div>
          </div>

          <PatientProfileForm />

          {!isDoctor && (
            <div className="mt-10 rounded-2xl border border-teal-100 bg-white p-6 shadow-lg shadow-teal-900/5">
              <h2 className="text-lg font-semibold text-slate-900">Doktor Hesabına Geç</h2>
              <p className="mt-2 text-sm text-slate-600">
                Mevcut hasta hesabınızı doktor hesabına dönüştürebilirsiniz. Unvan, deneyim yılı, lokasyon ve diploma bilgilerinizi girerek başvurunuzu tamamlayın. Onay sonrası doktor panelinize erişebilirsiniz.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-4 gap-2 border-[#0F766E] text-[#0F766E] hover:bg-teal-50"
                onClick={() => setBecomeDoctorOpen(true)}
              >
                <Stethoscope className="size-4" />
                Doktor Hesabına Geç
              </Button>
            </div>
          )}

          {isDoctor && (
            <div className="mt-10 rounded-2xl border border-teal-100 bg-teal-50/50 p-6">
              <p className="text-sm text-slate-600">
                Doktor hesabınızla giriş yaptınız.{" "}
                <Link href="/doktor/dashboard" className="font-medium text-[#0F766E] hover:underline">
                  Doktor paneline git
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>

      <BecomeDoctorDialog open={becomeDoctorOpen} onOpenChange={setBecomeDoctorOpen} />
    </div>
  );
}

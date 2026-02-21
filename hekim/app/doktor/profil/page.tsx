"use client";

import { DoctorProfileForm } from "@/components/doctors/doctor-profile-form";

export default function DoktorProfilDuzenlemePage() {
  // TODO: Firebase Auth ile oturum kontrolü
  return (
    <div className="container max-w-3xl px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold">Profili Düzenle</h1>
      <DoctorProfileForm />
    </div>
  );
}

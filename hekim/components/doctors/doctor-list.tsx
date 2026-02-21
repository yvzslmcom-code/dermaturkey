"use client";

import { DoctorCard, type DoctorCardData } from "@/components/doctors/doctor-card";

interface DoctorListProps {
  doctors: DoctorCardData[];
  emptyMessage?: string;
}

export function DoctorList({ doctors, emptyMessage = "Bu kriterlere uygun doktor bulunamadı." }: DoctorListProps) {
  if (doctors.length === 0) {
    return (
      <p className="py-8 text-center text-muted-foreground">{emptyMessage}</p>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {doctors.map((doctor) => (
        <li key={doctor.id}>
          <DoctorCard doctor={doctor} />
        </li>
      ))}
    </ul>
  );
}

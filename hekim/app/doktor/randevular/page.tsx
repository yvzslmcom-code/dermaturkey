"use client";

import { AppointmentList } from "@/components/appointments/appointment-list";

export default function DoktorRandevularPage() {
  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold">Randevularım</h1>
      <AppointmentList />
    </div>
  );
}

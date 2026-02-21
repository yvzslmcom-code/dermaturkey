"use client";

import { collection, getDocs } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "./config";
import type { Doctor } from "@/types";
import type { DoctorCardData } from "@/components/doctors/doctor-card";

export async function getDoctorsFromFirestore(): Promise<DoctorCardData[]> {
  if (!isFirebaseConfigured()) return [];
  const db = getFirestoreDb();
  const snap = await getDocs(collection(db, "doctors"));
  const list: DoctorCardData[] = [];
  snap.forEach((d) => {
    const data = d.data() as Doctor;
    list.push({
      id: d.id,
      slug: data.slug ?? "",
      name: data.name ?? "",
      title: data.title,
      specialtyName: data.specialtyName ?? "Dermatoloji",
      primaryCity: data.primaryCity ?? "",
      primaryDistrict: data.primaryDistrict ?? "",
      averageRating: data.averageRating ?? 0,
      reviewCount: data.reviewCount ?? 0,
      consultationFee: data.consultationFee,
      onlineFee: data.onlineFee,
      experienceYears: data.experienceYears,
      isFounder: data.isFounder,
      avatarUrl: data.avatarUrl ?? null,
      treatments: data.treatments,
      gender: data.gender,
    });
  });
  return list;
}

"use client";

import { useEffect, useState, useRef } from "react";
import { collection, query, where, getDocs, doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { DoctorProfile, type DoctorProfileData, type DoctorLocationDisplay } from "@/components/doctors/doctor-profile";
import type { Doctor } from "@/types";

const VIEW_STORAGE_KEY = "doctor_profile_views";
const VIEW_COOLDOWN_MS = 30 * 60 * 1000; // 30 dakika

function shouldCountView(slug: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = sessionStorage.getItem(VIEW_STORAGE_KEY);
    const list: { slug: string; ts: number }[] = raw ? JSON.parse(raw) : [];
    const cutoff = Date.now() - VIEW_COOLDOWN_MS;
    const recent = list.filter((x) => x.ts > cutoff);
    if (recent.some((x) => x.slug === slug)) return false;
    recent.push({ slug, ts: Date.now() });
    sessionStorage.setItem(VIEW_STORAGE_KEY, JSON.stringify(recent));
    return true;
  } catch {
    return true;
  }
}

interface DoctorProfileClientProps {
  slug: string;
}

export function DoctorProfileClient({ slug }: DoctorProfileClientProps) {
  const [doctor, setDoctor] = useState<DoctorProfileData | null>(null);
  const [doctorId, setDoctorId] = useState<string | null>(null);
  const [locations, setLocations] = useState<DoctorLocationDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const viewCounted = useRef(false);

  useEffect(() => {
    if (!slug || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    getDocs(query(collection(db, "doctors"), where("slug", "==", slug)))
      .then(async (snap) => {
        if (snap.empty) return;
        const d = snap.docs[0];
        const data = d.data() as Doctor;
        const id = d.id;
        setDoctorId(id);
        const titleLabel = data.title === "prof_dr" ? "Prof. Dr." : data.title === "doc_dr" ? "Doç. Dr." : data.title === "uzm_dr" ? "Uzm. Dr." : "Dr.";
        const nameWithoutTitle = (data.name ?? "").replace(/^(Prof\. Dr\.|Doç\. Dr\.|Uzm\. Dr\.|Dr\.)\s*/i, "").trim() || (data.name ?? "");
        setDoctor({
          slug: data.slug,
          name: nameWithoutTitle,
          title: titleLabel,
          specialtyName: data.specialtyName ?? "Dermatoloji",
          bio: data.bio,
          experienceYears: data.experienceYears ?? 0,
          primaryCity: data.primaryCity ?? "",
          primaryDistrict: data.primaryDistrict ?? "",
          averageRating: data.averageRating ?? 0,
          reviewCount: data.reviewCount ?? 0,
          consultationFee: data.consultationFee,
          onlineFee: data.onlineFee,
          treatments: data.treatments ?? [],
          isFounder: data.isFounder,
          address: undefined,
          avatarUrl: data.avatarUrl ?? null,
          education: data.education,
          languages: data.languages,
          faqItems: data.faqItems,
        });
        const locSnap = await getDoc(doc(db, "doctors", id, "locations", "default"));
        if (locSnap.exists()) {
          const loc = locSnap.data();
          setLocations([
            {
              name: loc.name ?? "",
              address: loc.address ?? "",
              city: loc.city ?? "",
              district: loc.district ?? "",
              phone: loc.phone,
              publicTransportInfo: loc.publicTransportInfo,
              hasParking: loc.hasParking,
              hasDisabilityAccess: loc.hasDisabilityAccess,
              hasElevator: loc.hasElevator,
              hasWifi: loc.hasWifi,
              hasValet: loc.hasValet,
              hasPlayground: loc.hasPlayground,
              hasCafeteria: loc.hasCafeteria,
              pharmacyNearby: loc.pharmacyNearby,
            },
          ]);
        }
        if (!viewCounted.current && shouldCountView(slug)) {
          viewCounted.current = true;
          updateDoc(doc(db, "doctors", id), { viewCount: increment(1) }).catch(() => {});
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container px-4 py-16 md:px-6 text-center text-slate-500">
        Yükleniyor...
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="container px-4 py-16 md:px-6 text-center">
        <p className="text-slate-600">Doktor bulunamadı.</p>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8 md:px-6">
      <DoctorProfile doctor={doctor} locations={locations} doctorId={doctorId ?? undefined} />
    </div>
  );
}

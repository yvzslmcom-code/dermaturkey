/**
 * HekimBul — Firestore ve uygulama tipleri
 * Strateji dokümanındaki collection yapısına göre.
 */

import type { Timestamp } from "firebase/firestore";

// ─── Ortak ─────────────────────────────────────────────────────────────

export type UserRole = "patient" | "doctor" | "admin";

export type DoctorTitle =
  | "prof_dr"
  | "doc_dr"
  | "uzm_dr"
  | "dr"
  | "dt"
  | "kl_psk"
  | "psk"
  | "dyt";

export type AppointmentType = "in_person" | "online";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

export type ReviewStatus = "pending" | "approved" | "rejected" | "flagged";

export type SubscriptionTier = "free" | "premium" | "elite";

export type SubscriptionStatus =
  | "active"
  | "cancelled"
  | "past_due"
  | "trialing";

export type BlogPostStatus = "draft" | "published";

// ─── users (collection) ─────────────────────────────────────────────────

export interface User {
  email: string;
  phone?: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ─── doctors (collection) ───────────────────────────────────────────────

export interface Doctor {
  userId: string;
  title: DoctorTitle;
  slug: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  experienceYears: number;
  gender: "male" | "female";

  specialtyId: string;
  specialtyName: string;
  subSpecialties: string[];
  treatments: string[];

  languages: string[];
  education: Array<{ school: string; degree: string; year: number }>;
  certificates: Array<{ name: string; institution: string; year: number }>;
  faqItems?: Array<{ question: string; answer: string }>;

  consultationFee?: number;
  onlineFee?: number;
  acceptsInsurance: boolean;
  insuranceNames: string[];
  sgkAgreement: boolean;

  videoUrl?: string;
  referralCode?: string;

  isFounder: boolean;
  isFeatured: boolean;
  subscriptionTier: SubscriptionTier;

  viewCount: number;
  phoneClickCount: number;
  whatsappClickCount?: number;
  directionsClickCount?: number;
  appointmentClickCount?: number;
  reviewCount: number;
  averageRating: number;

  primaryCity: string;
  primaryDistrict: string;

  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface DoctorLocation {
  name: string;
  address: string;
  city: string;
  district: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  hasParking: boolean;
  hasDisabilityAccess: boolean;
  /** Otopark, Engelli erişimi, Asansör, Wifi, Vale, Çocuk oyun alanı, Kafeterya, Eczane yakınında */
  hasElevator?: boolean;
  hasWifi?: boolean;
  hasValet?: boolean;
  hasPlayground?: boolean;
  hasCafeteria?: boolean;
  pharmacyNearby?: boolean;
  publicTransportInfo?: string;
  workingHours: {
    [day: string]: { start: string; end: string } | null;
  };
  appointmentDuration: number;
  isPrimary: boolean;
}

// ─── specialties (collection) ───────────────────────────────────────────

export interface Specialty {
  name: string;
  slug: string;
  icon?: string;
  parentId?: string;
}

// ─── treatments (collection) ───────────────────────────────────────────

export interface Treatment {
  name: string;
  slug: string;
  specialtyId: string;
  specialtyName: string;
  description?: string;
  symptoms: string[];
}

// ─── appointments (collection) ──────────────────────────────────────────

export interface Appointment {
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  locationId?: string;
  date: Timestamp;
  timeSlot: string;
  type: AppointmentType;
  status: AppointmentStatus;
  patientNote?: string;
  doctorNote?: string;
  referralSource?: "organic" | "doctor_own" | "search" | "social";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ─── reviews (collection) ───────────────────────────────────────────────

export interface Review {
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  overallRating: number;
  punctualityRating?: number;
  attentionRating?: number;
  explanationRating?: number;
  cleanlinessRating?: number;
  waitingMinutes?: number;
  comment?: string;
  doctorReply?: string;
  status: ReviewStatus;
  toxicityScore?: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ─── favorites (collection) ─────────────────────────────────────────────

export interface Favorite {
  patientId: string;
  doctorId: string;
  createdAt: Timestamp;
}

// ─── blogPosts (collection) ─────────────────────────────────────────────

export interface BlogPost {
  doctorId: string;
  doctorName: string;
  title: string;
  slug: string;
  content: string;
  coverImage?: string;
  status: BlogPostStatus;
  viewCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ─── subscriptions (collection) ────────────────────────────────────────

export interface Subscription {
  doctorId: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  currentPeriodStart: Timestamp;
  currentPeriodEnd: Timestamp;
  paymentProvider?: string;
  paymentReference?: string;
  createdAt: Timestamp;
}

// ─── WithId (Firestore doc ID ile) ──────────────────────────────────────

export type WithId<T> = T & { id: string };

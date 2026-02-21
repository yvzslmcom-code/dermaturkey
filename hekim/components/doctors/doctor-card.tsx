"use client";

import Link from "next/link";
import { MapPin, Star, Clock, Video, Building2, Award, CheckCircle, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface DoctorCardData {
  id: string;
  slug: string;
  name: string;
  title?: string;
  specialtyName: string;
  primaryCity: string;
  primaryDistrict: string;
  averageRating: number;
  reviewCount: number;
  consultationFee?: number;
  onlineFee?: number;
  experienceYears?: number;
  isFounder?: boolean;
  isAvailableThisWeek?: boolean;
  imageUrl?: string;
  avatarUrl?: string | null;
  treatments?: string[];
  gender?: "male" | "female";
}

interface DoctorCardProps {
  doctor: DoctorCardData;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const initials = doctor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const fullName = doctor.title ? `${doctor.title} ${doctor.name}` : doctor.name;
  const displayTreatments = (doctor.treatments ?? []).slice(0, 3);

  return (
    <div className="group card-hover flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:gap-5">
      {/* Avatar */}
      <div className="shrink-0">
        <div className="relative">
          <Avatar className="h-16 w-16 rounded-xl shadow-md md:h-20 md:w-20">
            <AvatarImage src={(doctor.avatarUrl ?? doctor.imageUrl) ?? undefined} alt={fullName} className="rounded-xl object-cover" />
            <AvatarFallback className="rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] text-lg font-bold text-white">
              {initials}
            </AvatarFallback>
          </Avatar>
          {doctor.isFounder && (
            <div className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E0B] shadow" title="Kurucu Doktor">
              <Award className="size-3 text-white" />
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <Link
              href={`/dr/${doctor.slug}`}
              className="text-base font-bold text-slate-900 hover:text-[#0F766E] transition-colors leading-tight"
            >
              {fullName}
            </Link>
            <p className="text-sm text-[#0F766E] font-medium">{doctor.specialtyName}</p>
          </div>
          {doctor.isFounder && (
            <Badge className="shrink-0 bg-amber-50 text-amber-700 border-amber-200 text-xs font-semibold">
              Kurucu Doktor
            </Badge>
          )}
        </div>

        {/* Rating */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map((i) => (
              <Star key={i} className={`size-3.5 ${i <= Math.round(doctor.averageRating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} />
            ))}
            <span className="ml-1 font-bold text-slate-800">{doctor.averageRating.toFixed(1)}</span>
            <span className="text-slate-400 text-xs">({doctor.reviewCount} yorum)</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <CheckCircle className="size-3.5 text-emerald-500" />
            Doğrulanmış
          </div>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5 shrink-0 text-slate-400" />
            {doctor.primaryDistrict}, {doctor.primaryCity}
          </span>
          {doctor.experienceYears && (
            <span className="flex items-center gap-1">
              <Clock className="size-3.5 shrink-0 text-slate-400" />
              {doctor.experienceYears} yıl deneyim
            </span>
          )}
          {doctor.consultationFee && (
            <span className="flex items-center gap-1">
              <Building2 className="size-3.5 shrink-0 text-slate-400" />
              <span className="font-semibold text-slate-700">{doctor.consultationFee.toLocaleString("tr-TR")} ₺</span>
            </span>
          )}
          {doctor.onlineFee && (
            <span className="flex items-center gap-1">
              <Video className="size-3.5 shrink-0 text-slate-400" />
              Online <span className="font-semibold text-slate-700">{doctor.onlineFee.toLocaleString("tr-TR")} ₺</span>
            </span>
          )}
        </div>

        {/* Treatments + availability */}
        <div className="flex flex-wrap items-center gap-2">
          {doctor.isAvailableThisWeek !== false && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-600">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Bu hafta müsait
            </span>
          )}
          {displayTreatments.map((t) => (
            <span key={t} className="rounded-full bg-teal-50 border border-teal-100 px-2.5 py-0.5 text-xs text-[#0F766E]">
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-1">
          <Button
            size="sm"
            asChild
            className="bg-[#F59E0B] text-white hover:bg-[#D97706] font-semibold shadow-sm shadow-amber-500/20 text-xs"
          >
            <Link href={`/dr/${doctor.slug}/randevu`}>Randevu Al</Link>
          </Button>
          <Button
            size="sm"
            variant="outline"
            asChild
            className="border-teal-200 text-[#0F766E] hover:bg-[#0F766E] hover:text-white hover:border-transparent text-xs transition-all"
          >
            <Link href={`/dr/${doctor.slug}`} className="flex items-center gap-1">
              Profili Gör <ChevronRight className="size-3" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Leaf, Heart, Star, MapPin, User } from "lucide-react";
import type { Favorite } from "@/types";
import type { Doctor } from "@/types";

interface FavoriteDoctor {
  favoriteId: string;
  doctorId: string;
  doctor: Doctor & { id: string };
}

export default function FavorilerimPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuthContext();
  const [favorites, setFavorites] = useState<FavoriteDoctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/giris?redirect=/favorilerim");
      return;
    }
    if (!user || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    const q = query(
      collection(db, "favorites"),
      where("patientId", "==", user.uid)
    );
    getDocs(q)
      .then(async (snap) => {
        const list: FavoriteDoctor[] = [];
        for (const d of snap.docs) {
          const data = d.data() as Favorite;
          const doctorSnap = await getDoc(doc(db, "doctors", data.doctorId));
          if (doctorSnap.exists()) {
            const doctorData = doctorSnap.data() as Doctor;
            list.push({
              favoriteId: d.id,
              doctorId: data.doctorId,
              doctor: { id: doctorSnap.id, ...doctorData },
            });
          }
        }
        setFavorites(list);
      })
      .catch(() => setFavorites([]))
      .finally(() => setLoading(false));
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Yükleniyor...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#F0FDFA] to-white">
      <div className="container px-4 py-10 md:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F766E]">
              <Leaf className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Favorilerim</h1>
              <p className="text-slate-500">Favori doktorlarınız ve randevu alın.</p>
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-teal-100 bg-white p-8 text-center text-slate-500">
              Favoriler yükleniyor...
            </div>
          ) : favorites.length === 0 ? (
            <Card className="border-teal-100">
              <CardContent className="py-12 text-center text-slate-500">
                <Heart className="mx-auto mb-3 size-12 text-slate-300" />
                <p>Henüz favori doktorunuz yok.</p>
                <Button asChild variant="outline" className="mt-4 border-[#0F766E] text-[#0F766E] hover:bg-teal-50">
                  <Link href="/ara">Doktor Ara</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <ul className="space-y-4">
              {favorites.map(({ doctorId, doctor }) => (
                <li key={doctorId}>
                  <Card className="border-teal-100 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 md:p-5">
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <Avatar className="h-14 w-14 shrink-0 rounded-xl">
                            <AvatarImage src={undefined} alt={doctor.name} className="rounded-xl" />
                            <AvatarFallback className="rounded-xl bg-[#0F766E]/10 text-[#0F766E] text-lg font-semibold">
                              {doctor.name.slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate">{doctor.name}</p>
                            <p className="text-sm text-[#0F766E] font-medium">{doctor.specialtyName}</p>
                            <p className="flex items-center gap-1 text-sm text-slate-600 mt-0.5">
                              <MapPin className="size-3.5 shrink-0" />
                              {doctor.primaryDistrict}, {doctor.primaryCity}
                            </p>
                            {doctor.averageRating > 0 && (
                              <p className="flex items-center gap-1 text-sm text-slate-600">
                                <Star className="size-3.5 fill-amber-400 text-amber-400 shrink-0" />
                                {doctor.averageRating.toFixed(1)} ({doctor.reviewCount} yorum)
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 sm:shrink-0">
                          <Button variant="outline" size="sm" asChild className="border-[#0F766E] text-[#0F766E] hover:bg-teal-50">
                            <Link href={`/dr/${doctor.slug}`}>
                              <User className="size-4 mr-1.5" />
                              Profili Gör
                            </Link>
                          </Button>
                          <Button size="sm" asChild className="bg-[#F59E0B] text-white hover:bg-[#D97706]">
                            <Link href={`/dr/${doctor.slug}/randevu`}>Randevu Al</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";
import type { Review } from "@/types";

export default function DoktorYorumlarPage() {
  const { user } = useAuthContext();
  const [reviews, setReviews] = useState<(Review & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid || !isFirebaseConfigured()) {
      setLoading(false);
      return;
    }
    const db = getFirestoreDb();
    getDocs(
      query(
        collection(db, "reviews"),
        where("doctorId", "==", user.uid),
        orderBy("createdAt", "desc")
      )
    )
      .then((snap) => {
        const list: (Review & { id: string })[] = [];
        snap.forEach((d) => list.push({ id: d.id, ...(d.data() as Review) }));
        setReviews(list);
      })
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, [user?.uid]);

  return (
    <div className="p-4 md:p-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Yorumlarım</h1>
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-slate-900">Onaylı Yorumlar</h2>
          <p className="text-sm text-slate-500">
            Hastalarınızdan gelen doğrulanmış yorumlar ve yanıtlarınız.
          </p>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="py-6 text-center text-slate-500">Yorumlar yükleniyor...</p>
          ) : reviews.length === 0 ? (
            <p className="py-6 text-center text-slate-500">
              Henüz yorum yok. Randevu tamamlandıktan sonra hastalar yorum bırakabilir.
            </p>
          ) : (
            <ul className="space-y-4">
              {reviews.map((rev) => (
                <li
                  key={rev.id}
                  className="rounded-lg border border-slate-100 bg-slate-50/50 p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-slate-900">{rev.patientName}</span>
                    <span className="text-xs text-slate-400">
                      {rev.createdAt && typeof rev.createdAt.toDate === "function"
                        ? rev.createdAt.toDate().toLocaleDateString("tr-TR")
                        : ""}
                    </span>
                  </div>
                  <div className="mb-2 flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`size-4 ${
                          i <= (rev.overallRating ?? 0)
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">{rev.comment ?? "—"}</p>
                  {rev.doctorReply && (
                    <p className="mt-2 border-l-2 border-[#0F766E] pl-3 text-sm italic text-slate-600">
                      Yanıt: {rev.doctorReply}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

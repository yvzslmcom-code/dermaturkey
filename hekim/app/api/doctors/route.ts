import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase/admin";

/**
 * GET /api/doctors
 * Doktor listesi — filtrelenmiş sorgu.
 * Query params: specialtyId, city, district, gender, minRating, tier, limit, cursor
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get("city");
    const specialtyId = searchParams.get("specialtyId");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "20", 10), 50);

    const db = getAdminFirestore();
    let query = db
      .collection("doctors")
      .where("isVerified", "==", true)
      .limit(limit);

    if (city) query = query.where("primaryCity", "==", city) as typeof query;
    if (specialtyId)
      query = query.where("specialtyId", "==", specialtyId) as typeof query;

    const snapshot = await query.get();
    const doctors = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    return NextResponse.json({ doctors });
  } catch (error) {
    console.error("GET /api/doctors error:", error);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

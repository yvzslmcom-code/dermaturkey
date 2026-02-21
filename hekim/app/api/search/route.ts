import { NextRequest, NextResponse } from "next/server";
import { getAdminFirestore } from "@/lib/firebase/admin";

/**
 * GET /api/search
 * Doktor + tedavi + uzmanlık bazlı arama.
 * Query params: q (query), city, limit
 * Faz 1: Firestore composite queries. Faz 2: Algolia/Meilisearch.
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.toLowerCase().trim();
    const city = searchParams.get("city");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "10", 10), 20);

    if (!q || q.length < 2) {
      return NextResponse.json({ results: [] });
    }

    const db = getAdminFirestore();

    // Treatments'tan eşleşme ara
    const treatmentsSnapshot = await db
      .collection("treatments")
      .limit(limit)
      .get();

    const treatments = treatmentsSnapshot.docs
      .filter(
        (doc) =>
          doc.data().name.toLowerCase().includes(q) ||
          (doc.data().symptoms as string[]).some((s: string) =>
            s.toLowerCase().includes(q)
          )
      )
      .map((doc) => ({ id: doc.id, type: "treatment", ...doc.data() }));

    // Specialties'ten eşleşme ara
    const specialtiesSnapshot = await db
      .collection("specialties")
      .limit(10)
      .get();

    const specialties = specialtiesSnapshot.docs
      .filter((doc) => doc.data().name.toLowerCase().includes(q))
      .map((doc) => ({ id: doc.id, type: "specialty", ...doc.data() }));

    // Doktor adı araması (Faz 2'de Algolia ile geliştirilecek)
    const doctorsSnapshot = await db
      .collection("doctors")
      .where("isVerified", "==", true)
      .limit(50)
      .get();

    const doctors = doctorsSnapshot.docs
      .filter(
        (doc) =>
          doc.data().name.toLowerCase().includes(q) &&
          (!city || doc.data().primaryCity === city)
      )
      .slice(0, 5)
      .map((doc) => ({ id: doc.id, type: "doctor", ...doc.data() }));

    return NextResponse.json({
      results: [...treatments, ...specialties, ...doctors],
    });
  } catch (error) {
    console.error("GET /api/search error:", error);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

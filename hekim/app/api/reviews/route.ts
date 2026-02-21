import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminFirestore } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

const reviewSchema = z.object({
  appointmentId: z.string().min(1),
  doctorId: z.string().min(1),
  overallRating: z.number().int().min(1).max(5),
  punctualityRating: z.number().int().min(1).max(5).optional(),
  attentionRating: z.number().int().min(1).max(5).optional(),
  explanationRating: z.number().int().min(1).max(5).optional(),
  cleanlinessRating: z.number().int().min(1).max(5).optional(),
  waitingMinutes: z.number().int().min(0).max(300).optional(),
  comment: z.string().min(20).max(1000).optional(),
});

/**
 * POST /api/reviews
 * Yeni yorum oluştur. Sadece randevusu "completed" olan hastalar.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = reviewSchema.parse(body);

    // TODO: Firebase Auth token ile patientId doğrula
    // TODO: Appointment'ın completed ve bu hastaya ait olduğunu doğrula

    const review = {
      ...data,
      patientId: "anonymous", // TODO: Auth token'dan al
      patientName: "Anonim", // TODO: Firestore'dan çek
      status: "pending",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    const ref = await getAdminFirestore().collection("reviews").add(review);

    return NextResponse.json({ id: ref.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("POST /api/reviews error:", error);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

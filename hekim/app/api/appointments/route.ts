import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminFirestore } from "@/lib/firebase/admin";
import { removeUndefined } from "@/lib/utils";
import { FieldValue } from "firebase-admin/firestore";

const appointmentSchema = z.object({
  doctorId: z.string().min(1),
  patientName: z.string().min(2).max(100),
  patientPhone: z.string().regex(/^(\+90|0)?5\d{9}$/, "Geçersiz telefon numarası"),
  date: z.string().datetime(),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/),
  type: z.enum(["in_person", "online"]),
  patientNote: z.string().max(500).optional(),
});

/**
 * POST /api/appointments
 * Yeni randevu talebi oluştur.
 * Kimlik doğrulama: Firebase ID token (Authorization: Bearer <token>)
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = appointmentSchema.parse(body);

    const appointment = removeUndefined({
      ...data,
      patientNote: data.patientNote ?? null,
      patientId: "anonymous", // TODO: Firebase Auth token doğrulama ekle
      doctorName: "", // TODO: Firestore'dan çek
      status: "pending",
      referralSource: "search",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    const ref = await getAdminFirestore().collection("appointments").add(appointment);

    return NextResponse.json({ id: ref.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("POST /api/appointments error:", error);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

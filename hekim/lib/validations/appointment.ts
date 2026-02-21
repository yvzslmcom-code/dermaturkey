import { z } from "zod";

export const appointmentFormSchema = z.object({
  patientName: z
    .string()
    .min(2, "Ad en az 2 karakter olmalıdır")
    .max(100, "Ad çok uzun"),
  patientPhone: z
    .string()
    .regex(
      /^(\+90|0)?5\d{9}$/,
      "Geçerli bir Türkiye cep telefonu numarası girin"
    ),
  date: z.string().min(1, "Tarih seçin"),
  timeSlot: z.string().min(1, "Saat seçin"),
  type: z.enum(["in_person", "online"]),
  patientNote: z
    .string()
    .max(500, "Not en fazla 500 karakter olabilir")
    .optional(),
  kvkkConsent: z.boolean().refine((v) => v === true, {
    message: "KVKK onayı gereklidir",
  }),
});

export type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

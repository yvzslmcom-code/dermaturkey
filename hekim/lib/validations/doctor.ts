import { z } from "zod";

export const doctorRegisterSchema = z.object({
  name: z.string().min(2, "Ad en az 2 karakter olmalıdır").max(100),
  email: z.string().email("Geçerli bir email adresi girin"),
  password: z
    .string()
    .min(8, "Şifre en az 8 karakter olmalıdır")
    .regex(/[A-Z]/, "En az bir büyük harf içermelidir")
    .regex(/[0-9]/, "En az bir rakam içermelidir"),
  phone: z.string().regex(/^(\+90|0)?5\d{9}$/, "Geçerli telefon numarası girin"),
  title: z.enum(["prof_dr", "doc_dr", "uzm_dr", "dr", "dt", "kl_psk", "psk", "dyt"]),
  specialtyId: z.string().min(1, "Uzmanlık seçin"),
  kvkkConsent: z.boolean().refine((v) => v === true, {
    message: "KVKK onayı gereklidir",
  }),
  termsConsent: z.boolean().refine((v) => v === true, {
    message: "Kullanım şartları onayı gereklidir",
  }),
});

export type DoctorRegisterValues = z.infer<typeof doctorRegisterSchema>;

export const doctorProfileSchema = z.object({
  bio: z.string().max(2000, "Biyografi en fazla 2000 karakter olabilir").optional(),
  experienceYears: z.number().int().min(0).max(60),
  gender: z.enum(["male", "female"]),
  treatments: z.array(z.string()).min(1, "En az bir tedavi ekleyin"),
  languages: z.array(z.string()).min(1, "En az bir dil seçin"),
  consultationFee: z.number().min(0).optional(),
  onlineFee: z.number().min(0).optional(),
  acceptsInsurance: z.boolean(),
  sgkAgreement: z.boolean(),
});

export type DoctorProfileValues = z.infer<typeof doctorProfileSchema>;

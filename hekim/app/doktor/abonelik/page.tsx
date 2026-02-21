"use client";

import { useEffect, useState } from "react";
import { collection, query, where, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/config";
import { useAuthContext } from "@/lib/firebase/auth-context";
import { removeUndefined } from "@/lib/utils";
import { Check, MessageCircle, Mail, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const FREE_MONTHLY_LIMIT = 10;
const WHATSAPP_PLACEHOLDER = "905XXXXXXXXX";
const SUPPORT_EMAIL = "info@dermaturkey.com";

const PLANS = [
  {
    id: "free",
    name: "Ücretsiz",
    price: "0",
    description: "Temel profil, 1 lokasyon, ayda 10 randevu limiti.",
    features: [
      "Temel profil sayfası",
      "1 lokasyon",
      "Ayda en fazla 10 randevu",
      "Temel istatistikler (görüntülenme, puan, yorum)",
      "Hasta yorumları",
    ],
    cta: "Mevcut plan",
    current: true,
    limit: FREE_MONTHLY_LIMIT,
  },
  {
    id: "premium",
    name: "Premium",
    price: "350",
    description: "Sınırsız randevu, 3 lokasyon, öne çıkan profil.",
    features: [
      "Sınırsız randevu",
      "3 lokasyon",
      "Detaylı istatistikler ve raporlar",
      "Öne çıkan profil (arama sonuçlarında üst sıra)",
      "Blog (ayda 5 yazı)",
      "Randevu hatırlatmaları",
      "Öncelikli destek",
    ],
    cta: "İletişime Geçin",
    current: false,
  },
  {
    id: "elite",
    name: "Elite",
    price: "750",
    description: "Tüm Premium artı AI asistan, video profil, hasta CRM.",
    features: [
      "Premium'daki tüm özellikler",
      "AI İçerik Asistanı (blog ve profil metinleri)",
      "Video profil",
      "Hasta CRM (geçmiş randevular, notlar)",
      "Sınırsız lokasyon",
      "Sınırsız blog yazısı",
      "Özel danışman",
    ],
    cta: "İletişime Geçin",
    current: false,
  },
];

export default function DoktorAbonelikPage() {
  const { user } = useAuthContext();
  const [monthlyAppointments, setMonthlyAppointments] = useState(0);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactPlan, setContactPlan] = useState<"premium" | "elite" | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState(user?.email ?? "");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  function openContactModal(planId: string) {
    setContactPlan(planId === "premium" ? "premium" : "elite");
    setContactEmail(user?.email ?? "");
    setContactName("");
    setContactMessage("");
    setContactSuccess(false);
    setContactModalOpen(true);
  }

  async function submitContactForm(e: React.FormEvent) {
    e.preventDefault();
    if (!contactPlan || !contactName.trim() || !contactEmail.trim() || !isFirebaseConfigured()) return;
    setContactSubmitting(true);
    try {
      const db = getFirestoreDb();
      await addDoc(collection(db, "contact_requests"), removeUndefined({
        type: "plan_upgrade",
        plan: contactPlan,
        doctorId: user?.uid ?? null,
        name: contactName.trim(),
        email: contactEmail.trim(),
        message: contactMessage.trim() || null,
        createdAt: serverTimestamp(),
      }));
      setContactSuccess(true);
      setTimeout(() => {
        setContactModalOpen(false);
        setContactPlan(null);
      }, 2000);
    } catch {
      // show error
    } finally {
      setContactSubmitting(false);
    }
  }

  useEffect(() => {
    if (!user?.uid || !isFirebaseConfigured()) return;
    const db = getFirestoreDb();
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    getDocs(
      query(
        collection(db, "appointments"),
        where("doctorId", "==", user.uid)
      )
    )
      .then((snap) => {
        let count = 0;
        snap.forEach((d) => {
          const data = d.data();
          const createdAt = data.createdAt?.toDate?.();
          if (createdAt && createdAt >= startOfMonth && createdAt <= endOfMonth) count++;
        });
        setMonthlyAppointments(count);
      })
      .catch(() => {});
  }, [user?.uid]);

  const freeLimitReached = monthlyAppointments >= FREE_MONTHLY_LIMIT;

  return (
    <div className="p-4 md:p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">Abonelik</h1>
        <p className="mb-8 text-slate-500">
          Planınızı seçin ve daha fazla hasta kazanmaya başlayın. Ödeme (PayTR) entegrasyonu yakında aktif olacak.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.id}
              className={plan.current ? "ring-2 ring-[#0F766E]" : ""}
            >
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{plan.name}</CardTitle>
                {plan.current && (
                  <Badge variant="secondary">Mevcut</Badge>
                )}
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">
                  {plan.price === "0" ? "Ücretsiz" : `${plan.price} ₺/ay`}
                </p>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
                {plan.id === "free" && (
                  <p className="mt-2 text-sm font-medium text-slate-600">
                    Bu ay: {monthlyAppointments} / {FREE_MONTHLY_LIMIT} randevu
                    {freeLimitReached && (
                      <span className="ml-1 text-amber-600">(limit doldu)</span>
                    )}
                  </p>
                )}
                <ul className="mt-4 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check className="size-4 shrink-0 text-[#0F766E]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className={`w-full ${!plan.current && (plan.id === "premium" || plan.id === "elite") ? "bg-[#0F766E] hover:bg-[#0D6862]" : ""}`}
                  variant={plan.current ? "secondary" : "default"}
                  disabled={plan.current}
                  onClick={plan.id === "premium" || plan.id === "elite" ? () => openContactModal(plan.id) : undefined}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={contactModalOpen} onOpenChange={setContactModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {contactPlan === "premium" ? "Premium" : "Elite"} Plana Geçiş
            </DialogTitle>
            <DialogDescription>
              {contactPlan === "premium"
                ? "Premium plana geçmek için bizimle iletişime geçin. Ödeme entegrasyonu yakında aktif olacak; şimdilik manuel onboarding yapıyoruz."
                : "Elite plana geçmek için bizimle iletişime geçin. Ödeme entegrasyonu yakında aktif olacak; şimdilik manuel onboarding yapıyoruz."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" asChild className="gap-2">
                <a href={`https://wa.me/${WHATSAPP_PLACEHOLDER}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" />
                  WhatsApp
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild className="gap-2">
                <a href={`mailto:${SUPPORT_EMAIL}`}>
                  <Mail className="size-4" />
                  {SUPPORT_EMAIL}
                </a>
              </Button>
            </div>
            <form onSubmit={submitContactForm} className="space-y-3">
              <div>
                <Label htmlFor="contactName">Ad Soyad</Label>
                <Input
                  id="contactName"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Adınız Soyadınız"
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="contactEmail">E-posta</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="ornek@email.com"
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="contactMessage">Mesaj (isteğe bağlı)</Label>
                <Textarea
                  id="contactMessage"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Plan hakkında sorularınız..."
                  rows={3}
                  className="mt-1"
                />
              </div>
              {contactSuccess && (
                <p className="text-sm text-emerald-600">Talebiniz alındı. En kısa sürede dönüş yapacağız.</p>
              )}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setContactModalOpen(false)}>
                  Kapat
                </Button>
                <Button type="submit" disabled={contactSubmitting} className="bg-[#0F766E] hover:bg-[#0D6862]">
                  {contactSubmitting ? <Loader2 className="size-4 animate-spin" /> : "Gönder"}
                </Button>
              </DialogFooter>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

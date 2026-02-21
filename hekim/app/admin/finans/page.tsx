import type { Metadata } from "next";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Finans — Admin",
  robots: { index: false, follow: false },
};

export default function AdminFinansPage() {
  return (
    <div className="container px-4 py-8 md:px-6">
      <h1 className="mb-6 text-2xl font-bold">Finans</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Abonelik Özeti</h2>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Ödeme sistemi bağlandığında burada listelenecek.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Gelir Özeti</h2>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Aylık gelir ve komisyon özeti.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "HekimBul hakkında — misyonumuz, vizyonumuz ve ekibimiz.",
};

export default function HakkimizdaPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">Hakkımızda</h1>
      <p className="mb-4 text-muted-foreground">
        HekimBul, hastaları doğru uzman doktorlarla buluşturan bir hasta kazanım
        platformudur. Doktor listeleme sitesi değil, doktorlara hasta getiren bir sistem.
      </p>
      <p className="text-muted-foreground">
        İstanbul dermatoloji öncülüğünde başlayarak, tüm Türkiye&apos;ye ve tüm
        uzmanlıklara genişlemeyi hedefliyoruz.
      </p>
    </div>
  );
}

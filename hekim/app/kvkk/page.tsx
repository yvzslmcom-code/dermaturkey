import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "HekimBul KVKK Kişisel Verilerin Korunması Kanunu aydınlatma metni ve gizlilik politikası.",
};

export default function KvkkPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">KVKK Aydınlatma Metni</h1>
      <div className="prose max-w-none">
        {/* KVKK metni avukat onayı sonrası buraya eklenecek */}
        <p className="italic text-muted-foreground">
          Bu sayfa yakında güncellenecektir. KVKK aydınlatma metni, gizlilik politikası
          ve kullanım şartları hukuki inceleme sürecindedir.
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title,
    description: `HekimBul sağlık blogu: ${title}`,
  };
}

// TODO: Firestore'dan slug'a göre blog yazısı çek
const MOCK_CONTENT: Record<string, { title: string; author: string; date: string; body: string }> = {
  "akne-izleri-nasil-gecer": {
    title: "Akne İzleri Nasıl Geçer?",
    author: "Uzm. Dr. Ayşe Kaya",
    date: "15 Şubat 2025",
    body: "Akne sonrası kalan izler, birçok kişinin ortak sorunudur. Dermatoloji pratiğimizde lazer tedavisi, kimyasal peeling ve dermaroller gibi yöntemlerle bu izlerin azaltılabileceğini görüyoruz. İçerik Firestore bağlandığında buradan yüklenecek.",
  },
  "cilt-lekesi-tedavisi": {
    title: "Cilt Lekesi Tedavisi Hakkında Bilmeniz Gerekenler",
    author: "Uzm. Dr. Mehmet Yılmaz",
    date: "10 Şubat 2025",
    body: "Cilt lekeleri güneş, hormonlar ve yaşlanma ile ortaya çıkabilir. Lazer, IPL ve topikal tedaviler ile lekelerin büyük kısmında iyileşme sağlanabilir. Detaylı içerik veritabanı eklendiğinde burada yer alacak.",
  },
};

export default async function BlogYazisiPage({ params }: Props) {
  const { slug } = await params;
  const post = MOCK_CONTENT[slug] ?? {
    title: slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    author: "HekimBul",
    date: new Date().toLocaleDateString("tr-TR"),
    body: "Bu yazının içeriği henüz eklenmemiş.",
  };

  return (
    <article className="container max-w-3xl px-4 py-8 md:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <p className="mt-2 text-muted-foreground">
          {post.author} · {post.date}
        </p>
      </header>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="whitespace-pre-wrap">{post.body}</p>
      </div>
    </article>
  );
}

import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string; "post-slug": string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { "post-slug": postSlug } = await params;
  // TODO: Firestore'dan blog yazısı verisini çek
  const title = postSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title,
    description: `HekimBul doktor blog yazısı: ${title}`,
  };
}

export default async function DoktorBlogYazisiPage({ params }: Props) {
  const { slug, "post-slug": postSlug } = await params;

  return (
    <article className="container mx-auto px-4 py-8 max-w-3xl">
      {/* BlogPost component buraya gelecek */}
      <p className="text-gray-500">
        Blog yazısı yükleniyor... Dr: {slug}, Yazı: {postSlug}
      </p>
    </article>
  );
}

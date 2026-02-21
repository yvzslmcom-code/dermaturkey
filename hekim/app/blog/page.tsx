import type { Metadata } from "next";
import { BookOpen, Stethoscope, Sparkles } from "lucide-react";
import { BlogList } from "@/components/blog/blog-list";

export const metadata: Metadata = {
  title: "Sağlık & Cilt Blogu",
  description: "Dermatoloji, cilt sağlığı ve güzellik hakkında uzman doktorlardan bilgi yazıları. Akne, leke, saç dökülmesi, lazer ve daha fazlası.",
};

const STATS = [
  { icon: BookOpen,    value: "120+",  label: "Uzman makale" },
  { icon: Stethoscope, value: "24",    label: "Uzman doktor yazar" },
  { icon: Sparkles,   value: "50K+",  label: "Aylık okuyucu" },
];

export default function BlogPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDFA] to-white pb-12 pt-16">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-100 opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-amber-100 opacity-30 blur-3xl" />

        <div className="container relative px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#0F766E] shadow-sm">
              <Sparkles className="size-3.5 text-amber-500" />
              Uzman doktorlar tarafından yazılıyor
            </div>
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Cildiniz için{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#0F766E]">güvenilir</span>
                <span className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-amber-200/60" />
              </span>{" "}
              bilgi
            </h1>
            <p className="mx-auto max-w-lg text-base text-slate-500">
              Akne, leke, saç dökülmesi, lazer tedavileri ve daha fazlası hakkında dermatoloji uzmanlarından kanıta dayalı yazılar.
            </p>
          </div>

          {/* Mini stats */}
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-5 py-3 shadow-sm">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50">
                  <s.icon className="size-4 text-[#0F766E]" />
                </div>
                <div>
                  <p className="text-lg font-extrabold leading-none text-slate-900">{s.value}</p>
                  <p className="text-xs text-slate-400">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog list */}
      <section className="container px-4 py-10 md:px-6">
        <BlogList />
      </section>

      {/* Newsletter CTA */}
      <section className="mx-4 mb-16 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] md:mx-6">
        <div className="relative px-8 py-12 text-center md:py-16">
          <div className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 20%, white 0%, transparent 40%)"
            }}
          />
          <div className="relative mx-auto max-w-lg">
            <p className="mb-2 text-sm font-semibold text-teal-200">Haftalık bülten</p>
            <h2 className="mb-3 text-2xl font-extrabold text-white md:text-3xl">
              Yeni yazıları kaçırma
            </h2>
            <p className="mb-6 text-sm text-teal-100">
              Her hafta dermatoloji uzmanlarından seçilmiş en iyi içerikler e-posta kutunuza gelsin.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 rounded-xl border-0 bg-white/20 px-4 py-3 text-sm text-white placeholder:text-teal-200 outline-none ring-0 focus:bg-white/30 transition-colors backdrop-blur-sm"
              />
              <button className="rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-amber-900 hover:bg-amber-300 transition-colors shadow-md shrink-0">
                Abone Ol
              </button>
            </div>
            <p className="mt-3 text-xs text-teal-200">İstediğin zaman abonelikten çıkabilirsin. Spam yok.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

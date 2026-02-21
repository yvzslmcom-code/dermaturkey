import Link from "next/link";
import { Leaf, Mail, Instagram } from "lucide-react";

const TEDAVILER = [
  { label: "Akne & Sivilce", href: "/tedavi/akne-tedavisi/istanbul" },
  { label: "Cilt Lekeleri", href: "/tedavi/cilt-lekesi-tedavisi/istanbul" },
  { label: "Saç Dökülmesi & PRP", href: "/tedavi/sac-dokulmesi/istanbul" },
  { label: "Botoks & Dolgu", href: "/tedavi/botoks/istanbul" },
  { label: "Lazer Epilasyon", href: "/tedavi/lazer-epilasyon/istanbul" },
  { label: "Sedef Hastalığı", href: "/tedavi/sedef-hastaligi/istanbul" },
];

const KURUMSAL = [
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Nasıl Çalışır?", href: "/hakkimizda#nasil-calisir" },
  { label: "Blog", href: "/blog" },
  { label: "KVKK", href: "/kvkk" },
  { label: "Gizlilik Politikası", href: "/gizlilik" },
];

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="container px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2" aria-label="DermaTurkey">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0F766E]">
                <Leaf className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold">
                <span className="text-[#14B8A6]">Derma</span>
                <span className="text-[#F59E0B]">Turkey</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-[220px]">
              Türkiye&apos;nin dermatoloji platformu. Doğru uzmanı, güvenli platform.
            </p>
            <p className="text-xs text-slate-500">
              &quot;DoktorTakvimi size bir sayfa verir.<br />DermaTurkey size hasta getirir.&quot;
            </p>
          </div>

          {/* Col 2: Tedaviler */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">Tedaviler</h3>
            <ul className="space-y-2.5">
              {TEDAVILER.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-[#14B8A6] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Kurumsal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">Kurumsal</h3>
            <ul className="space-y-2.5">
              {KURUMSAL.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-[#14B8A6] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: İletişim */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">İletişim</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@dermaturkey.com"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#14B8A6] transition-colors"
                >
                  <Mail className="size-4 shrink-0" />
                  info@dermaturkey.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/dermaturkey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#14B8A6] transition-colors"
                >
                  <Instagram className="size-4 shrink-0" />
                  @dermaturkey
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/doktor/kayit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-medium text-white hover:bg-[#0D6862] transition-colors"
                >
                  Doktor Olarak Katıl →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DermaTurkey. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-4">
            <Link href="/kvkk" className="hover:text-slate-300 transition-colors">KVKK</Link>
            <Link href="/gizlilik" className="hover:text-slate-300 transition-colors">Gizlilik Politikası</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

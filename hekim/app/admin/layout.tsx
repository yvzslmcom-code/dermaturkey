import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard, Users, MessageSquare,
  CreditCard, Shield, Bell, Leaf,
} from "lucide-react";

export const metadata: Metadata = {
  title: { default: "Admin Panel", template: "%s — DermaTurkey Admin" },
  robots: { index: false, follow: false },
};

const NAV = [
  { icon: LayoutDashboard, label: "Genel Bakış", href: "/admin" },
  { icon: Users, label: "Doktor Yönetimi", href: "/admin/doktorlar" },
  { icon: MessageSquare, label: "Yorum Moderasyonu", href: "/admin/yorumlar" },
  { icon: CreditCard, label: "Finans", href: "/admin/finans" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-slate-100 bg-white lg:flex">
        <div className="border-b border-slate-100 p-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500">
              <Shield className="size-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Admin Panel</p>
              <p className="text-xs text-slate-400">DermaTurkey</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <item.icon className="size-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <Link href="/" className="flex items-center gap-2 text-xs text-slate-400 hover:text-[#0F766E] transition-colors">
            <Leaf className="size-3.5" />
            Siteye Dön
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-3.5">
          <div className="flex items-center gap-2">
            <Shield className="size-4 text-red-500" />
            <span className="text-sm font-bold text-slate-700">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-400 sm:block">admin@dermaturkey.com</span>
            <div className="relative">
              <Bell className="size-4 text-slate-400" />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
            </div>
          </div>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

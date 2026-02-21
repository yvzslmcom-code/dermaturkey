"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Leaf, LogOut, LayoutDashboard, User, Calendar, Heart } from "lucide-react";
import { useAuthContext } from "@/lib/firebase/auth-context";

const NAV_LINKS = [
  { label: "Dermatologlar", href: "/ara" },
  { label: "Tedaviler", href: "/tedavi/akne-tedavisi/istanbul" },
  { label: "Blog", href: "/blog" },
  { label: "Hakkımızda", href: "/hakkimizda" },
];

export function Header() {
  const router = useRouter();
  const { user, userProfile, loading, signOut } = useAuthContext();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const displayName =
    userProfile?.name ?? user?.displayName ?? user?.email?.split("@")[0] ?? "Kullanıcı";
  const avatarUrl = userProfile?.avatarUrl ?? user?.photoURL ?? null;
  const isDoctor = userProfile?.role === "doctor";

  async function handleSignOut() {
    await signOut();
    router.push("/");
    setMobileOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-teal-100/80 shadow-sm shadow-teal-900/5"
          : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          aria-label="DermaTurkey ana sayfa"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0F766E]">
            <Leaf className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold tracking-tight">
            <span className="text-[#0F766E]">Derma</span>
            <span className="text-[#F59E0B]">Turkey</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Ana menü">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-slate-600 rounded-lg transition-colors hover:text-[#0F766E] hover:bg-teal-50"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA — Auth state */}
        <div className="hidden items-center gap-2 md:flex">
          {loading ? (
            <div className="h-9 w-24 rounded-lg bg-slate-100 animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 rounded-full px-2 py-1.5 text-slate-700 hover:bg-teal-50 hover:text-[#0F766E]"
                >
                  <Avatar className="h-8 w-8 rounded-full">
                    {avatarUrl && (
                      <AvatarImage src={avatarUrl} alt={displayName} className="rounded-full" />
                    )}
                    <AvatarFallback className="rounded-full bg-[#0F766E]/10 text-[#0F766E] text-sm font-medium">
                      {displayName.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="max-w-[120px] truncate text-sm font-medium">{displayName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/profil" className="flex items-center gap-2">
                    <User className="size-4" />
                    Profilim
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/randevularim" className="flex items-center gap-2">
                    <Calendar className="size-4" />
                    Randevularım
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/favorilerim" className="flex items-center gap-2">
                    <Heart className="size-4" />
                    Favorilerim
                  </Link>
                </DropdownMenuItem>
                {isDoctor && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/doktor/dashboard" className="flex items-center gap-2">
                        <LayoutDashboard className="size-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="text-red-600 focus:text-red-600 cursor-pointer"
                >
                  <LogOut className="size-4" />
                  Çıkış Yap
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-slate-600 hover:text-[#0F766E] hover:bg-teal-50"
              >
                <Link href="/giris">Giriş Yap</Link>
              </Button>
              <Button
                size="sm"
                asChild
                className="bg-[#F59E0B] text-white hover:bg-[#D97706] shadow-sm shadow-amber-500/25 font-semibold"
              >
                <Link href="/kayit">Randevu Al</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm" className="md:hidden" aria-label="Menüyü aç">
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 pt-12">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-slate-700 rounded-lg hover:bg-teal-50 hover:text-[#0F766E] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                {loading ? (
                  <div className="h-10 rounded-lg bg-slate-100 animate-pulse" />
                ) : user ? (
                  <>
                    <div className="flex items-center gap-3 px-4 py-2">
                      <Avatar className="h-10 w-10 rounded-full">
                        {avatarUrl && (
                          <AvatarImage src={avatarUrl} alt={displayName} className="rounded-full" />
                        )}
                        <AvatarFallback className="rounded-full bg-[#0F766E]/10 text-[#0F766E] text-sm font-medium">
                          {displayName.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                        <span className="truncate text-sm font-medium text-slate-700">
                          {displayName}
                        </span>
                      </Avatar>
                    </div>
                    <Button variant="outline" asChild onClick={() => setMobileOpen(false)}>
                      <Link href="/profil" className="flex items-center gap-2">
                        <User className="size-4" />
                        Profilim
                      </Link>
                    </Button>
                    <Button variant="outline" asChild onClick={() => setMobileOpen(false)}>
                      <Link href="/randevularim" className="flex items-center gap-2">
                        <Calendar className="size-4" />
                        Randevularım
                      </Link>
                    </Button>
                    <Button variant="outline" asChild onClick={() => setMobileOpen(false)}>
                      <Link href="/favorilerim" className="flex items-center gap-2">
                        <Heart className="size-4" />
                        Favorilerim
                      </Link>
                    </Button>
                    {isDoctor && (
                      <Button variant="outline" asChild onClick={() => setMobileOpen(false)}>
                        <Link href="/doktor/dashboard" className="flex items-center gap-2">
                          <LayoutDashboard className="size-4" />
                          Dashboard
                        </Link>
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                      onClick={handleSignOut}
                    >
                      <LogOut className="size-4 mr-2" />
                      Çıkış Yap
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" asChild onClick={() => setMobileOpen(false)}>
                      <Link href="/giris">Giriş Yap</Link>
                    </Button>
                    <Button
                      asChild
                      onClick={() => setMobileOpen(false)}
                      className="bg-[#F59E0B] text-white hover:bg-[#D97706] font-semibold"
                    >
                      <Link href="/kayit">Randevu Al</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

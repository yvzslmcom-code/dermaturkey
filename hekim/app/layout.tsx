import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/firebase/auth-context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DermaTurkey — Cildiniz için doğru uzmanı bulun",
    template: "%s | DermaTurkey",
  },
  description:
    "Türkiye'nin dermatoloji platformu. İstanbul'un en deneyimli dermatologları, doğrulanmış hasta yorumları ve anında randevu. Akne, cilt lekesi, saç dökülmesi ve daha fazlası.",
  keywords: ["dermatolog", "dermatoloji", "cilt doktoru", "İstanbul", "randevu", "akne tedavisi", "DermaTurkey"],
  authors: [{ name: "DermaTurkey" }],
  openGraph: {
    locale: "tr_TR",
    siteName: "DermaTurkey",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}

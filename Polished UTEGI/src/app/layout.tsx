import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmartAssistant } from "@/components/SmartAssistant";
import { SiteContentProvider } from "@/components/SiteContent";
import { SupabaseAuthCallback } from "@/components/SupabaseAuthCallback";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050f26" },
  ],
};

export const metadata: Metadata = {
  title: {
    default:
      "UTEGI TECHNICAL ENTREPRISES (INTL) LTD | Freight, Customs, ICT & Engineering",
    template: "%s | UTEGI TECHNICAL ENTREPRISES (INTL) LTD",
  },
  description:
    "Founded in 1984 in Dar es Salaam, Tanzania. TAFFA & FIATA registered freight forwarding, electronic TRA & TPA customs clearance, port warehousing, ICT solutions, and engineering services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-[#061024] text-slate-900 dark:text-slate-100 text-base">
        <SupabaseAuthCallback />
        <PreferencesProvider>
          <SiteContentProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <SmartAssistant />
          </SiteContentProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}

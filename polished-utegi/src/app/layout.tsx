import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmartAssistant } from "@/components/SmartAssistant";
import { SiteContentProvider } from "@/components/SiteContent";
import { SupabaseAuthCallback } from "@/components/SupabaseAuthCallback";
import { COMPANY_INFO } from "@/data/company";
import { QuickContactButton } from "@/components/QuickContactButton";
import { PageTransition } from "@/components/PageTransition";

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
  metadataBase: new URL("https://utegi-technical-enterprises.vercel.app"),
  title: {
    default:
      "UTEGI TECHNICAL ENTERPRISES (INTL) LTD | Freight, Customs, ICT & Engineering",
    template: "%s | UTEGI TECHNICAL ENTERPRISES (INTL) LTD",
  },
  description:
    "Founded in 1984 in Dar es Salaam, Tanzania. TAFFA & FIATA registered freight forwarding, electronic TRA & TPA customs clearance, port warehousing, ICT solutions, and engineering services.",
  openGraph: {
    type: "website",
    locale: "en_TZ",
    siteName: "UTEGI TECHNICAL ENTERPRISES (INTL) LTD",
    title: "UTEGI TECHNICAL ENTERPRISES (INTL) LTD",
    description:
      "Founded in 1984 in Dar es Salaam, Tanzania. Freight forwarding, customs clearance, logistics, ICT, and engineering services.",
    images: ["/images/utegi-logo-int.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "UTEGI TECHNICAL ENTERPRISES (INTL) LTD",
    description:
      "Freight forwarding, customs clearance, logistics, ICT, and engineering services across East and Central Africa.",
    images: ["/images/utegi-logo-int.png"],
  },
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
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <QuickContactButton />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Organization",
                  name: "UTEGI TECHNICAL ENTERPRISES (INTL) LTD",
                  foundingDate: "1984",
                  url: "https://utegi-technical-enterprises.vercel.app",
                  email: COMPANY_INFO.contact.email,
                  telephone: COMPANY_INFO.contact.phoneRaw,
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: COMPANY_INFO.address.street,
                    addressLocality: COMPANY_INFO.address.city,
                    addressCountry: "TZ",
                  },
                }),
              }}
            />
            <SmartAssistant />
          </SiteContentProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}

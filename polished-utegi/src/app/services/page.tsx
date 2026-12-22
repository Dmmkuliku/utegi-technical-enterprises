import type { Metadata } from "next";
import React from "react";
import { SERVICES } from "@/data/company";
import { ServicesDirectory } from "@/components/ServicesDirectory";
import { QuoteBanner } from "@/components/QuoteBanner";
import {
  SiteContentImage,
  SiteContentText,
} from "@/components/SiteContent";

export const metadata: Metadata = {
  title: "Freight, Customs, Logistics, ICT & Engineering Services",
  description: `Explore ${SERVICES.length} services from UTEGI TECHNICAL ENTERPRISES (INTL) LTD: ${SERVICES.map(
    (service) => service.title
  ).join(", ")}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20">
        <SiteContentImage
          contentKey="services.hero.image"
          fallback="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1280&q=75&fm=webp"
          className="absolute inset-0 bg-cover bg-center opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-900/70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-3.5">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-brand-orange">
              Our Services • {SERVICES.length} Practice Areas
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight">
              <SiteContentText
                contentKey="services.hero.title"
                fallback="Logistics, Customs & Engineering Services"
              />
            </h1>
            <p className="text-[15px] sm:text-lg text-slate-300 leading-relaxed">
              <SiteContentText
                contentKey="services.hero.intro"
                fallback="Clear, end-to-end cargo and technical services across East & Central Africa, backed by online TRA & TPA clearance and direct port access."
              />
            </p>
          </div>
        </div>
      </section>

      <ServicesDirectory />

      <QuoteBanner />
    </div>
  );
}

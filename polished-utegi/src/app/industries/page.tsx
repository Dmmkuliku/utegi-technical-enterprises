import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Building, ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/company";
import { ServiceIcon } from "@/components/ServiceIcon";
import { QuoteBanner } from "@/components/QuoteBanner";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Industries | Healthcare, Consumer Goods, Aviation, Government & Textile",
  description:
    "Industries and clients served by UTEGI TECHNICAL ENTERPRISES (INTL) LTD in Tanzania and across East & Central Africa.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1280&q=75&fm=webp')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-900/70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-3.5">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-brand-orange">
              Industries &amp; Clients
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight">
              Industries We Serve
            </h1>
            <p className="text-[15px] sm:text-lg text-slate-300 leading-relaxed">
              From government agencies and aviation authorities to pharmaceuticals,
              consumer goods, and textile mills.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Sections */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
          {INDUSTRIES.map((industry, index) => (
            <FadeIn key={industry.id} delay={index * 0.05}>
            <div
              id={industry.id}
              className="scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-xl hover:ring-navy-900/20 transition-all grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 relative min-h-[220px] bg-navy-900">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${industry.image}')` }}
                />
                <div className="absolute inset-0 bg-navy-950/40" />
                <div className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white shadow-lg">
                  <ServiceIcon name={industry.iconName} className="h-6 w-6" />
                </div>
              </div>

              <div className="lg:col-span-8 p-7 sm:p-10 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    {industry.tagline}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                    {industry.name}
                  </h2>
                  <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mt-3">
                    {industry.description}
                  </p>
                </div>

                <div className="rounded-xl bg-navy-50/70 p-5 ring-1 ring-navy-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-3 flex items-center gap-1.5">
                    <Building className="h-3.5 w-3.5 text-brand-orange" />
                    Clients
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {industry.clients.map((client) => (
                      <span
                        key={client}
                        className="rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-navy-900 shadow-2xs ring-1 ring-slate-200"
                      >
                        {client}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-1">
                  <Link
                    href="/get-a-quote#quote"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange hover:underline"
                  >
                    Inquire About {industry.name} Logistics
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <QuoteBanner />
    </div>
  );
}

import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/company";
import { ServiceIcon } from "@/components/ServiceIcon";
import { QuoteBanner } from "@/components/QuoteBanner";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "What We Do | Freight, Customs, Warehousing & Engineering Services",
  description:
    "Explore UTEGI TECHNICAL ENTERPRISES(INT) LTD's 7 core service lines: Freight Forwarding, Logistics Solutions, Customs Brokerage, Contract Warehousing, Engineering, Consultancy, and Conflict Solutions.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1280&q=75&fm=webp')",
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
              Our Services • 7 Practice Areas
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight">
              Logistics, Customs &amp; Engineering Services
            </h1>
            <p className="text-[15px] sm:text-lg text-slate-300 leading-relaxed">
              Clear, end-to-end cargo and technical services across East &amp; Central
              Africa, backed by online TRA &amp; TPA clearance and direct port access.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.05}>
            <div
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-xl hover:ring-navy-900/20 transition-all grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Image */}
              <div
                className={`lg:col-span-4 relative min-h-[240px] bg-navy-900 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                <div className="absolute inset-0 bg-navy-950/35" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-lg bg-navy-950/85 px-3 py-1.5 text-xs font-mono font-semibold text-white backdrop-blur-sm">
                  0{index + 1} / SERVICE
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-brand-orange">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {service.tagline}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900 mb-3">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    {service.description[0]}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-2.5 mb-7">
                    {service.highlights.slice(0, 4).map((hl) => (
                      <div
                        key={hl}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-brand-orange shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
                  >
                    Full Service Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}#quote`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange hover:underline"
                  >
                    Request a Quote for {service.shortTitle}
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

"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { UI_TEXT } from "@/data/translations";
import { usePreferences } from "./PreferencesProvider";
import { FadeIn } from "./MotionPrimitives";
import { useSiteContentValue } from "@/components/SiteContent";

interface QuoteBannerProps {
  title?: string;
  subtitle?: string;
}

export function QuoteBanner({ title, subtitle }: QuoteBannerProps) {
  const { lang } = usePreferences();
  const t = UI_TEXT[lang].sections;
  const phone = useSiteContentValue("contact.cell", COMPANY_INFO.contact.cell);
  const phoneHref = phone.replace(/[^\d+]/g, "");

  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-20">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1280&q=75&fm=webp')",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-950/90"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 rounded-2xl bg-white/[0.07] p-7 sm:p-10 ring-1 ring-white/15 backdrop-blur-md">
            <div className="max-w-xl space-y-2.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {title ?? t.ctaTitle}
              </h2>
              <p className="text-base text-slate-200 leading-relaxed">
                {subtitle ?? t.ctaSubtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/get-a-quote#quote"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 text-[15px] font-semibold text-white shadow-lg shadow-brand-orange/25 hover:bg-brand-orange-dark hover:-translate-y-0.5 transition-all"
              >
                {t.requestQuote}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${phoneHref}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white/10 px-6 text-[15px] font-semibold text-white ring-1 ring-white/20 hover:bg-white/15 hover:-translate-y-0.5 transition-all"
              >
                <Phone className="h-4 w-4 text-brand-orange" />
                {phone}
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

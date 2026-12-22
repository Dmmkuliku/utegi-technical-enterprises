"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  KEY_METRICS,
  SERVICES,
} from "@/data/company";
import { UI_TEXT } from "@/data/translations";
import { usePreferences } from "@/components/PreferencesProvider";
import {
  SiteContentImage,
  SiteContentText,
  useSiteContentValue,
} from "@/components/SiteContent";
import { ServiceIcon } from "@/components/ServiceIcon";
import { QuoteBanner } from "@/components/QuoteBanner";
import { NewsHighlights } from "@/components/NewsHighlights";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverLift,
} from "@/components/MotionPrimitives";

const TRUSTED_CLIENT_LOGOS = [
  { name: "Bank of Tanzania", logo: "/images/clients/bot.png", bgClass: "bg-white" },
  { name: "Tanzania Civil Aviation Authority (TCAA)", logo: "/images/clients/tcaa.png", bgClass: "bg-[#0B2D5C]" },
  { name: "Tanzania Revenue Authority (TRA)", logo: "/images/clients/tra.png", bgClass: "bg-white" },
  { name: "Tanzania Ports Authority (TPA)", logo: "/images/clients/tpa.png", bgClass: "bg-white" },
  { name: "Chloride Exide", logo: "/images/clients/chloride-exide.png", bgClass: "bg-white" },
];

const HOME_FEATURED_SERVICE_SLUGS = new Set([
  "freight-forwarding",
  "logistics-solutions",
  "customs-brokerage",
  "ict-solutions",
  "contract-warehousing",
  "engineering-services",
]);

export default function HomePage() {
  const { lang } = usePreferences();
  const tHero = UI_TEXT[lang].hero;
  const tSec = UI_TEXT[lang].sections;
  const heroBadge = useSiteContentValue(`home.hero.badge.${lang}`, tHero.badge);
  const heroTitleStart = useSiteContentValue(
    `home.hero.titleStart.${lang}`,
    tHero.titleStart
  );
  const heroTitleHighlight = useSiteContentValue(
    `home.hero.titleHighlight.${lang}`,
    tHero.titleHighlight
  );
  const heroSubtitle = useSiteContentValue(
    `home.hero.subtitle.${lang}`,
    tHero.subtitle
  );
  const heroImage = useSiteContentValue(
    "home.hero.image",
    "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1280&q=75&fm=webp"
  );

  return (
    <div className="flex flex-col">
      {/* 1. BRIEF, HIGH-IMPACT VISUAL HERO */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url("${heroImage}")`,
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-900/60"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide text-slate-100 ring-1 ring-white/15 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand-orange" />
              {heroBadge}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.18] text-white">
              {heroTitleStart}
              <span className="text-brand-orange">{heroTitleHighlight}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/get-a-quote#quote"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-brand-orange px-7 text-base font-semibold text-white shadow-lg shadow-brand-orange/30 hover:bg-brand-orange-dark hover:-translate-y-0.5 transition-all"
              >
                {tHero.ctaQuote}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-white/10 px-7 text-base font-semibold text-white ring-1 ring-white/25 hover:bg-white/15 hover:-translate-y-0.5 transition-all backdrop-blur-sm"
              >
                {tHero.ctaServices}
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {tHero.pillClearance}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {tHero.pillBond}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {tHero.pillWarehouse}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE UTEGI: 4 CLEAR METRICS */}
      <section className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#061024] transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {KEY_METRICS.map((metric) => (
              <StaggerItem key={metric.label} className="space-y-1">
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 dark:text-white">
                  {metric.value}
                </div>
                <div className="text-base font-semibold text-brand-orange">
                  {metric.label}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {metric.sublabel}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. IMAGETIC CORE SERVICES GRID */}
      <section className="bg-slate-50 dark:bg-navy-950/60 py-16 sm:py-20 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-1.5">
                <span className="text-sm font-semibold uppercase tracking-wider text-brand-orange">
                  {tSec.whatWeDo}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900 dark:text-white">
                  {tSec.coreServices}
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-base font-semibold text-navy-900 dark:text-slate-200 hover:text-brand-orange transition-colors group"
              >
                {tSec.viewAllServices}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.filter((service) =>
              HOME_FEATURED_SERVICE_SLUGS.has(service.slug)
            ).map((service) => (
              <StaggerItem key={service.slug}>
                <HoverLift className="h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group h-full overflow-hidden rounded-2xl bg-white dark:bg-navy-900/70 ring-1 ring-slate-200/90 dark:ring-white/10 hover:shadow-xl hover:ring-brand-orange/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden bg-navy-900">
                        <SiteContentImage
                          contentKey={`services.${service.slug}.image`}
                          fallback={service.image}
                          className="h-full w-full bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent" />
                        <div className="absolute bottom-3.5 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white shadow-lg">
                          <ServiceIcon name={service.iconName} className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="p-6 pb-3">
                        <h3 className="font-display text-xl font-bold text-navy-900 dark:text-white group-hover:text-brand-orange transition-colors mb-2">
                          <SiteContentText
                            contentKey={`services.${service.slug}.title`}
                            fallback={service.title}
                          />
                        </h3>
                        <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                          <SiteContentText
                            contentKey={`services.${service.slug}.summary`}
                            fallback={service.summary}
                          />
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <span className="inline-flex items-center gap-1 text-[15px] font-semibold text-navy-900 dark:text-orange-300 group-hover:text-brand-orange">
                        {tSec.learnMore}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </Link>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <NewsHighlights />

      {/* 4. TRUSTED CLIENTS & CTA */}
      <section className="bg-white dark:bg-[#061024] py-16 sm:py-20 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-1.5 max-w-xl">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-brand-orange">
                  <ShieldCheck className="h-4 w-4" />
                  {tSec.industriesEyebrow}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
                  {tSec.trustedTitle}
                </h2>
              </div>
              <Link
                href="/industries"
                className="inline-flex items-center gap-1.5 text-base font-semibold text-navy-900 dark:text-slate-200 hover:text-brand-orange transition-colors group"
              >
                {tSec.exploreIndustries}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </FadeIn>

          <div className="relative overflow-hidden py-2">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-white dark:from-[#061024] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-white dark:from-[#061024] to-transparent"
              aria-hidden="true"
            />
            <div className="animate-marquee-left gap-5 sm:gap-7">
              {[...TRUSTED_CLIENT_LOGOS, ...TRUSTED_CLIENT_LOGOS].map(
                ({ name, logo, bgClass }, idx) => (
                  <div
                    key={`${name}-${idx}`}
                    title={name}
                    className={`flex h-20 w-40 sm:h-24 sm:w-48 shrink-0 items-center justify-center rounded-2xl ${bgClass} p-3.5 ring-1 ring-slate-200/80 dark:ring-white/15 shadow-sm hover:ring-brand-orange/50 hover:shadow-md transition-all`}
                  >
                    <Image
                      src={logo}
                      alt={name}
                      width={192}
                      height={64}
                      loading="lazy"
                      className="max-h-14 sm:max-h-16 max-w-full w-auto object-contain"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <QuoteBanner />
    </div>
  );
}

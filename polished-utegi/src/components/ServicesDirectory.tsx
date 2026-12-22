"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SERVICES } from "@/data/company";
import { ServiceIcon, isIconKey } from "@/components/ServiceIcon";
import {
  SiteContentHighlights,
  SiteContentImage,
  SiteContentText,
  useSiteContentValues,
} from "@/components/SiteContent";

const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "freight", label: "Freight & Cargo" },
  { id: "customs", label: "Customs & Advisory" },
  { id: "warehouse", label: "Warehousing & Cold Chain" },
  { id: "technical", label: "ICT & Engineering" },
] as const;

const SERVICE_CATEGORY: Record<string, (typeof CATEGORIES)[number]["id"]> = {
  "freight-forwarding": "freight",
  "logistics-solutions": "freight",
  "air-cargo": "freight",
  "ocean-cargo": "freight",
  "cross-border-logistics": "freight",
  "project-cargo": "freight",
  "customs-brokerage": "customs",
  "consultancy-services": "customs",
  "conflict-solutions": "customs",
  "contract-warehousing": "warehouse",
  "cold-chain-logistics": "warehouse",
  "ict-solutions": "technical",
  "engineering-services": "technical",
};

export function ServicesDirectory() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]["id"]>("all");
  const content = useSiteContentValues();
  const reduceMotion = useReducedMotion();

  const orderedServices = useMemo(
    () =>
      SERVICES.map((service, index) => {
        const configuredOrder = Number(
          content[`services.${service.slug}.displayOrder`]
        );
        return {
          ...service,
          originalIndex: index,
          order:
            Number.isFinite(configuredOrder) && configuredOrder > 0
              ? configuredOrder
              : index + 1,
        };
      }).sort((a, b) => a.order - b.order || a.originalIndex - b.originalIndex),
    [content]
  );
  const visibleServices =
    activeCategory === "all"
      ? orderedServices
      : orderedServices.filter(
          (service) => SERVICE_CATEGORY[service.slug] === activeCategory
        );

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter services by category"
        >
          {CATEGORIES.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative isolate rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange ${
                  selected
                    ? "text-white"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:text-navy-900"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="service-filter-indicator"
                    className="absolute inset-0 -z-10 rounded-full bg-navy-900"
                    transition={{
                      duration: reduceMotion ? 0 : 0.22,
                      ease: "easeOut",
                    }}
                  />
                )}
                {category.label}
              </button>
            );
          })}
          <span className="sr-only" aria-live="polite">
            Showing {visibleServices.length} services
          </span>
        </div>

        <motion.div layout className="space-y-6">
          {visibleServices.map((service, index) => {
            const iconValue = content[`services.${service.slug}.iconName`];
            const iconName = isIconKey(iconValue)
              ? iconValue
              : service.iconName;
            const number = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={service.slug}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                  delay: reduceMotion ? 0 : Math.min(index * 0.025, 0.15),
                  ease: "easeOut",
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-[box-shadow,border-color] hover:shadow-xl hover:ring-brand-orange/40 lg:grid-cols-12"
              >
                <div
                  className={`relative min-h-[220px] bg-navy-900 lg:col-span-4 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <SiteContentImage
                    contentKey={`services.${service.slug}.image`}
                    fallback={service.image}
                    className="absolute inset-0 bg-cover bg-center"
                  />
                  <div className="absolute inset-0 bg-navy-950/35" aria-hidden="true" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg bg-navy-950/85 px-3 py-1.5 text-xs font-mono font-semibold text-white backdrop-blur-sm">
                    {number} / SERVICE
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-8">
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-brand-orange">
                        <ServiceIcon name={iconName} className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <SiteContentText
                          contentKey={`services.${service.slug}.tagline`}
                          fallback={service.tagline}
                        />
                      </span>
                    </div>

                    <h2 className="mb-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                      <SiteContentText
                        contentKey={`services.${service.slug}.title`}
                        fallback={service.title}
                      />
                    </h2>
                    <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                      <SiteContentText
                        contentKey={`services.${service.slug}.description`}
                        fallback={service.description.join("\n\n")}
                        firstParagraph
                      />
                    </p>
                    <div className="mb-7 grid gap-2.5 sm:grid-cols-2">
                      <SiteContentHighlights
                        contentKey={`services.${service.slug}.highlights`}
                        fallback={service.highlights}
                        layout="grid"
                        limit={4}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="group/detail inline-flex min-h-11 items-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                    >
                      Full Service Details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/detail:translate-x-1" />
                    </Link>
                    <Link
                      href={`/get-a-quote?service=${encodeURIComponent(service.slug)}#quote`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-orange hover:underline"
                    >
                      Request a Quote for{" "}
                      <SiteContentText
                        contentKey={`services.${service.slug}.shortTitle`}
                        fallback={service.shortTitle}
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

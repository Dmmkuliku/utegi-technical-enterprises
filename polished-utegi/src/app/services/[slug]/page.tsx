import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";
import { ServiceIcon } from "@/components/ServiceIcon";
import { QuoteBanner } from "@/components/QuoteBanner";
import {
  SiteContentAnchor,
  SiteContentHighlights,
  SiteContentImage,
  SiteContentParagraphs,
  SiteContentText,
} from "@/components/SiteContent";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | Services`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* Service Hero */}
      <section className="relative bg-navy-950 text-white py-20 overflow-hidden">
        <SiteContentImage
          contentKey={`services.${service.slug}.image`}
          fallback={service.image}
          className="absolute inset-0 bg-cover bg-center opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/75"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-brand-orange transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-orange-300 ring-1 ring-white/15">
              <ServiceIcon name={service.iconName} className="h-4 w-4" />
              <SiteContentText
                contentKey={`services.${service.slug}.tagline`}
                fallback={service.tagline}
              />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
              <SiteContentText
                contentKey={`services.${service.slug}.title`}
                fallback={service.title}
              />
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              <SiteContentText
                contentKey={`services.${service.slug}.summary`}
                fallback={service.summary}
              />
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Detail Body */}
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                  Service Overview
                </h2>
                <SiteContentParagraphs
                  contentKey={`services.${service.slug}.description`}
                  fallback={service.description}
                  className="text-base text-slate-600 leading-relaxed"
                />
              </div>

              {/* Key Highlights */}
              <div className="rounded-2xl bg-slate-50 p-7 sm:p-8 ring-1 ring-slate-200">
                <h3 className="font-display text-xl font-bold text-navy-900 mb-5">
                  Key Capabilities &amp; Guarantees
                </h3>
                <SiteContentHighlights
                  contentKey={`services.${service.slug}.highlights`}
                  fallback={service.highlights}
                  layout="list"
                />
              </div>

              {/* Customs Document Checklists */}
              {service.documentRequirements && (
                <div className="space-y-5">
                  <h3 className="font-display text-2xl font-bold text-navy-900">
                    Required Clearance Documentation
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-slate-200 p-6 bg-white">
                      <div className="flex items-center gap-2.5 mb-4">
                        <FileText className="h-5 w-5 text-brand-orange" />
                        <h4 className="font-display text-lg font-bold text-navy-900">
                          Import Consignments
                        </h4>
                      </div>
                      <ul className="space-y-2.5 text-sm text-slate-600">
                        {service.documentRequirements.importDocs.map((doc) => (
                          <li key={doc} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-orange shrink-0" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200 p-6 bg-white">
                      <div className="flex items-center gap-2.5 mb-4">
                        <FileText className="h-5 w-5 text-navy-900" />
                        <h4 className="font-display text-lg font-bold text-navy-900">
                          Export Consignments
                        </h4>
                      </div>
                      <ul className="space-y-2.5 text-sm text-slate-600">
                        {service.documentRequirements.exportDocs.map((doc) => (
                          <li key={doc} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-navy-900 shrink-0" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Quote Card */}
              <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg space-y-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-orange-300">
                  <ShieldCheck className="h-4 w-4" />
                  Direct Desk
                </div>
                <h3 className="font-display text-xl font-bold">
                  Need{" "}
                  <SiteContentText
                    contentKey={`services.${service.slug}.shortTitle`}
                    fallback={service.shortTitle}
                  />
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your consignment or project details and receive a prompt,
                  transparent quotation from our Dar es Salaam operations desk.
                </p>
                <div className="space-y-3 pt-1">
                  <Link
                    href={`/get-a-quote?service=${service.slug}#quote`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-semibold text-white hover:bg-brand-orange-dark transition-colors"
                  >
                    Request a Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <SiteContentAnchor
                    contentKey="contact.cell"
                    fallback={COMPANY_INFO.contact.cell}
                    kind="phone"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                  </SiteContentAnchor>
                </div>
              </div>

              {/* Other Services Nav */}
              <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50/70">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy-900 mb-4">
                  All Services
                </h3>
                <ul className="space-y-1.5">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          s.slug === service.slug
                            ? "bg-navy-900 text-white"
                            : "text-slate-700 hover:bg-white hover:text-brand-orange"
                        }`}
                      >
                        <SiteContentText
                          contentKey={`services.${s.slug}.title`}
                          fallback={s.title}
                        />
                        <ArrowRight className="h-3.5 w-3.5 opacity-70" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <QuoteBanner />
    </div>
  );
}

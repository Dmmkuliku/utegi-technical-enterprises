import type { Metadata } from "next";
import React from "react";
import {
  MapPin,
  Phone,
  Smartphone,
  Printer,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { QuoteForm } from "@/components/QuoteForm";
import {
  SiteContentAnchor,
  SiteContentImage,
  SiteContentText,
} from "@/components/SiteContent";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote | Dar es Salaam HQ",
  description:
    "Contact UTEGI TECHNICAL ENTREPRISES (INTL) LTD at Samora Avenue, Clock Tower, Dar es Salaam, Tanzania. Request a freight forwarding, customs clearance, ICT, or engineering quotation.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; specs?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20">
        <SiteContentImage
          contentKey="contact.hero.image"
          fallback="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1280&q=75&fm=webp"
          className="absolute inset-0 bg-cover bg-center opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-900/70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-3.5">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-brand-orange">
              <SiteContentText
                contentKey="contact.hero.eyebrow"
                fallback="Contact Us • 24/7 Operations"
              />
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight">
              <SiteContentText
                contentKey="contact.hero.title"
                fallback="Request a Quote or Speak With Our Desk"
              />
            </h1>
            <p className="text-[15px] sm:text-lg text-slate-300 leading-relaxed">
              <SiteContentText
                contentKey="contact.hero.intro"
                fallback="Reach our Samora Avenue headquarters in Dar es Salaam for fast freight quotations, customs documentation support, or engineering inquiries."
              />
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="quote" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Quote Form */}
            <div className="lg:col-span-7 rounded-2xl bg-white p-7 sm:p-10 shadow-sm ring-1 ring-slate-200">
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                  Request a Quotation
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                  Tell Us About Your Consignment or Project
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Our clearing, forwarding, and engineering specialists respond
                  promptly with transparent, competitive rates.
                </p>
              </div>
              <QuoteForm defaultService={params.service} defaultSpecs={params.specs} />
            </div>

            {/* Office Contact Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-navy-900 p-8 text-white shadow-lg space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-orange-300">
                    Headquarters
                  </span>
                  <h2 className="font-display text-2xl font-bold mt-1">
                    {COMPANY_INFO.name}
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-slate-200">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Physical Address</div>
                      <p className="text-slate-300 mt-0.5 leading-relaxed">
                        <SiteContentText
                          contentKey="contact.address"
                          fallback={COMPANY_INFO.address.full}
                        />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Office Telephone</div>
                      <SiteContentAnchor
                        contentKey="contact.phone"
                        fallback={COMPANY_INFO.contact.phone}
                        kind="phone"
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                      </SiteContentAnchor>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Smartphone className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Mobile / Direct Desk</div>
                      <SiteContentAnchor
                        contentKey="contact.cell"
                        fallback={COMPANY_INFO.contact.cell}
                        kind="phone"
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                      </SiteContentAnchor>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Printer className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Fax</div>
                      <span className="text-slate-300">
                        <SiteContentText
                          contentKey="contact.fax"
                          fallback={COMPANY_INFO.contact.fax}
                        />
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Email</div>
                      <SiteContentAnchor
                        contentKey="contact.email"
                        fallback={COMPANY_INFO.contact.email}
                        kind="email"
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                      </SiteContentAnchor>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Operations Support</div>
                      <span className="text-slate-300">
                        24/7 Cargo &amp; Clearance Monitoring
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <a
                    href="https://maps.google.com/?q=Samora+Avenue+Exim+Bank+Clock+Tower+Dar+es+Salaam+Tanzania"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-orange-300 hover:text-white transition-colors"
                  >
                    Open Samora Avenue Location in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Map Embed */}
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 h-64">
                <iframe
                  title="UTEGI TECHNICAL ENTREPRISES (INTL) LTD Dar es Salaam Headquarters Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=39.2810%2C-6.8240%2C39.2950%2C-6.8120&layer=mapnik&marker=-6.8178%2C39.2882"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

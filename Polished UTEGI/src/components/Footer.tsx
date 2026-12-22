"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";
import { UI_TEXT } from "@/data/translations";
import { usePreferences } from "./PreferencesProvider";
import { Logo } from "./Logo";
import {
  SiteContentAnchor,
  SiteContentText,
} from "@/components/SiteContent";

export function Footer() {
  const { lang } = usePreferences();
  const t = UI_TEXT[lang].footer;
  const nav = UI_TEXT[lang].nav;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-[15px] leading-relaxed text-slate-300 max-w-sm">
              <SiteContentText
                contentKey={`footer.description.${lang}`}
                fallback={t.description}
              />
            </p>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white mb-4">
              {t.services}
            </h3>
            <ul className="space-y-2.5 text-[15px]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    <SiteContentText
                      contentKey={`services.${service.slug}.title`}
                      fallback={service.title}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-white mb-4">
              {t.company}
            </h3>
            <ul className="space-y-2.5 text-[15px]">
              {[
                { label: nav.about, href: "/about" },
                { label: nav.careers, href: "/careers" },
                { label: nav.contact, href: "/contact" },
                { label: nav.news, href: "/news" },
                { label: nav.getQuote, href: "/contact#quote" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white mb-4">
              {t.hq}
            </h3>
            <ul className="space-y-3 text-[15px] text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-orange shrink-0 mt-1" />
                <span>
                  <SiteContentText
                    contentKey="contact.address"
                    fallback="Samora Ave, Above Exim Bank Clock Tower, P.O. Box 2259, Dar es Salaam"
                  />
                </span>
              </li>
              <li>
                <SiteContentAnchor
                  contentKey="contact.phone"
                  fallback={COMPANY_INFO.contact.phone}
                  kind="phone"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-orange shrink-0" />
                  <span>
                    <SiteContentText
                      contentKey="contact.phone"
                      fallback={COMPANY_INFO.contact.phone}
                    />
                    {" / "}
                    <SiteContentText
                      contentKey="contact.cell"
                      fallback={COMPANY_INFO.contact.cell}
                    />
                  </span>
                </SiteContentAnchor>
              </li>
              <li>
                <SiteContentAnchor
                  contentKey="contact.email"
                  fallback={COMPANY_INFO.contact.email}
                  kind="email"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-brand-orange shrink-0" />
                  <SiteContentText
                    contentKey="contact.email"
                    fallback={COMPANY_INFO.contact.email}
                  />
                </SiteContentAnchor>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. {t.rights}
          </p>
          <a
            href={COMPANY_INFO.contact.webmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-brand-orange transition-colors"
          >
            {t.webmail}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

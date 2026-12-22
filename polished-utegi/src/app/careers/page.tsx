import type { Metadata } from "next";
import React from "react";
import { GraduationCap, Users, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { CareersOpenings } from "@/components/CareersOpenings";
import {
  SiteContentImage,
  SiteContentText,
} from "@/components/SiteContent";

export const metadata: Metadata = {
  title: "Careers | Join Our Team",
  description:
    "Explore career opportunities at UTEGI TECHNICAL ENTERPRISES (INTL) LTD in Dar es Salaam, Tanzania.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20">
        <SiteContentImage
          contentKey="careers.hero.image"
          fallback="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1280&q=75&fm=webp"
          className="absolute inset-0 bg-cover bg-center opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-900/70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-3.5">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-brand-orange">
              Careers
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight">
              <SiteContentText
                contentKey="careers.hero.title"
                fallback={`Build Your Career With ${COMPANY_INFO.name}`}
              />
            </h1>
            <p className="text-[15px] sm:text-lg text-slate-300 leading-relaxed">
              <SiteContentText
                contentKey="careers.hero.intro"
                fallback="Join 35+ professionals backed by continuous training in modern port management, customs clearance, and engineering."
              />
            </p>
          </div>
        </div>
      </section>

      {/* Why Utegi */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: GraduationCap,
                title: "Continuous Training & Upskilling",
                desc: "We prioritize ongoing internal and external training programs in modern port management, customs valuation, and regulatory compliance.",
              },
              {
                icon: ShieldCheck,
                title: "Integrity-First Culture",
                desc: "Work with a respected TAFFA & FIATA member renowned by customs and tax authorities for transparent, compliant operations.",
              },
              {
                icon: Users,
                title: "Stability & Mentorship",
                desc: "Collaborate alongside veteran logistics executives, maritime legal specialists, and technical engineers with decades of experience.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white mb-4">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-navy-900 mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
      <CareersOpenings />
    </div>
  );
}

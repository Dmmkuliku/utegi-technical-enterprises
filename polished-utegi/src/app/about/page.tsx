import type { Metadata } from "next";
import React from "react";
import {
  ShieldCheck,
  Target,
  Eye,
  Award,
  CheckCircle2,
  Users,
  Scale,
  GraduationCap,
} from "lucide-react";
import {
  COMPANY_INFO,
  COMPANY_VALUES,
  HISTORY_MILESTONES,
  LEADERSHIP_TEAM,
} from "@/data/company";
import { QuoteBanner } from "@/components/QuoteBanner";
import {
  SiteContentImage,
  SiteContentTags,
  SiteContentText,
} from "@/components/SiteContent";

export const metadata: Metadata = {
  title: "Who We Are | Profile, History, Values & Leadership",
  description:
    "Founded in 1984 by Mr. Otieno O. Igogo in Dar es Salaam, Tanzania. Learn about UTEGI TECHNICAL ENTERPRISES (INTL) LTD, our values, services, and leadership.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20">
        <SiteContentImage
          contentKey="about.hero.image"
          fallback="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1280&q=75&fm=webp"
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
                contentKey="about.hero.eyebrow"
                fallback="Founded in 1984 • Dar es Salaam"
              />
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight">
              <SiteContentText
                contentKey="about.hero.title"
                fallback="Over Four Decades of Connecting People Through Logistics"
              />
            </h1>
            <p className="text-[15px] sm:text-lg text-slate-300 leading-relaxed">
              <SiteContentText
                contentKey="about.hero.intro"
                fallback={`Founded in ${COMPANY_INFO.establishedYear} by ${COMPANY_INFO.founder}, ${COMPANY_INFO.name} has served clients for over four decades. The company was incorporated on ${COMPANY_INFO.incorporationDate} (Cert. No. ${COMPANY_INFO.incorporationNumber}).`}
              />
            </p>
          </div>
        </div>
      </section>

      {/* COMPANY PROFILE + VISION & MISSION */}
      <section id="profile" className="py-20 bg-white scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Company Profile
              </span>
              <h2 className="font-display text-3xl font-extrabold text-navy-900">
                Why clients prefer working with Us?
              </h2>
              <p className="text-slate-600 leading-relaxed">
                <SiteContentText
                  contentKey="about.profile.intro"
                  fallback={`Founded in 1984 by ${COMPANY_INFO.founder} and incorporated on ${COMPANY_INFO.incorporationDate}, the company grew from serving domestic operations to handling cross-border and global logistics. Today it operates internationally as ${COMPANY_INFO.name}, delivering overland, sea, and air freight solutions backed by contract warehousing, engineering, and expert customs clearance.`}
                />
              </p>
              <p className="text-slate-600 leading-relaxed">
                Connected directly online with the{" "}
                <strong className="text-navy-900">
                  Tanzania Revenue Authority (TRA)
                </strong>{" "}
                and{" "}
                <strong className="text-navy-900">
                  Tanzania Ports Authority (TPA)
                </strong>
                , we lodge customs declarations electronically, assess and remit duties
                online, complete electronic tax clearance, and track cargo digitally.
                This infrastructure allows us to respond rapidly and keep consignments
                moving without unnecessary delays.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We are proud registered members of{" "}
                <strong className="text-navy-900">TAFFA</strong> and{" "}
                <strong className="text-navy-900">FIATA</strong>, with our Chairman
                &amp; CEO Mr. Otieno O. Igogo having served as President of TAFFA for
                two consecutive terms totalling 10 years.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-navy-900 p-7 text-white shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange text-white">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold">Our Vision</h3>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  <SiteContentText
                    contentKey="about.vision"
                    fallback={COMPANY_INFO.vision}
                  />
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-7 ring-1 ring-slate-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-900">
                    Our Mission
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <SiteContentText
                    contentKey="about.mission"
                    fallback={COMPANY_INFO.mission}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HISTORY TIMELINE */}
      <section
        id="history"
        className="py-20 bg-slate-50 border-y border-slate-200 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              Our Heritage
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              From One Founder in 1984 to Regional Logistics Leadership
            </h2>
            <p className="text-slate-600">
              Registered under {COMPANY_INFO.ordinance} with Certificate of
              Incorporation No. {COMPANY_INFO.incorporationNumber}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {HISTORY_MILESTONES.map((item, idx) => (
              <div
                key={item.year}
                className="relative rounded-2xl bg-white p-6 shadow-xs ring-1 ring-slate-200 flex flex-col"
              >
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-orange mb-2">
                  0{idx + 1} / Milestone
                </span>
                <div className="font-display text-2xl font-extrabold text-navy-900 mb-2">
                  <SiteContentText
                    contentKey={`about.history.${idx}.year`}
                    fallback={item.year}
                  />
                </div>
                <h3 className="font-display text-sm font-bold text-navy-900 mb-2">
                  <SiteContentText
                    contentKey={`about.history.${idx}.title`}
                    fallback={item.title}
                  />
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <SiteContentText
                    contentKey={`about.history.${idx}.description`}
                    fallback={item.description}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY VALUES */}
      <section id="values" className="py-20 bg-slate-50 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-10 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              Our Values
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANY_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-brand-orange mb-4" />
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2">
                  <SiteContentText
                    contentKey={`about.values.${idx}.title`}
                    fallback={value.title}
                  />
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <SiteContentText
                    contentKey={`about.values.${idx}.description`}
                    fallback={value.description}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY POLICY & ETHICAL GOVERNANCE */}
      <section id="quality" className="py-20 bg-white scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-3xl bg-navy-950 p-8 sm:p-12 text-white mb-12 relative overflow-hidden">
            <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-brand-orange/20 px-3.5 py-1 text-xs font-semibold text-orange-300 ring-1 ring-brand-orange/40">
                  <ShieldCheck className="h-4 w-4" />
                  Quality Policy &amp; Bond Capacity
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
                  Unlimited Tanzania Transit Bond
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  <SiteContentText
                    contentKey="about.qualityPolicy"
                    fallback={COMPANY_INFO.qualityPolicy}
                  />
                </p>
              </div>
              <div className="lg:col-span-4 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-orange-300">
                  Compliance Guarantee
                </div>
                {[
                  "Zero offshore payments accepted",
                  "Zero unofficial customs clearances",
                  "Audit-ready accounting accuracy",
                  "Continuous staff training programs",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Scale,
                title: "Strict Regulatory Compliance",
                text: "Our personnel are rigorously trained on official customs tariffs and statutory charges, earning Utegi an outstanding reputation with both customs and tax authorities.",
              },
              {
                icon: GraduationCap,
                title: "Continuous Staff Development",
                text: "We invest consistently in internal and external training programs so our 35+ professionals uphold international FIATA and TAFFA service standards.",
              },
              {
                icon: Users,
                title: "24/7 Client-Centric Culture",
                text: "Working around the clock, our team blends strategic sourcing, fulfillment operations, and courteous after-sales support to forge long-term partnerships.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 p-6 bg-slate-50/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white mb-4">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section
        id="team"
        className="py-20 bg-slate-50 border-t border-slate-200 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              Key Personnel
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Our Executive Leadership Team
            </h2>
            <p className="text-base text-slate-600">
              Decades of combined leadership in regional trade policy, maritime law,
              port management, and commercial freight operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <div
                key={member.name}
                className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 mb-5">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy-900 font-display text-xl font-extrabold text-white ring-4 ring-navy-100">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-navy-900">
                        <SiteContentText
                          contentKey={`about.team.${idx}.name`}
                          fallback={member.name}
                        />
                      </h3>
                      <p className="text-sm font-semibold text-brand-orange">
                        <SiteContentText
                          contentKey={`about.team.${idx}.role`}
                          fallback={member.role}
                        />
                      </p>
                      <p className="text-xs text-slate-500 mt-1 font-medium flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-navy-700 shrink-0" />
                        <SiteContentText
                          contentKey={`about.team.${idx}.credentials`}
                          fallback={member.credentials}
                        />
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    <SiteContentText
                      contentKey={`about.team.${idx}.bio`}
                      fallback={member.bio}
                    />
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                  <SiteContentTags
                    contentKey={`about.team.${idx}.specialties`}
                    fallback={member.specialties}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteBanner />
    </div>
  );
}

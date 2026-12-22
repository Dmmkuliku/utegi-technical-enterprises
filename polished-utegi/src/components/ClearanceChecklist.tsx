"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckSquare,
  Square,
  ShieldCheck,
  Award,
  Globe2,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";
import { UI_TEXT } from "@/data/translations";
import { usePreferences } from "./PreferencesProvider";
import { FadeIn, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const customsService = SERVICES.find((s) => s.slug === "customs-brokerage");
const IMPORT_DOCS = customsService?.documentRequirements?.importDocs ?? [];
const EXPORT_DOCS = customsService?.documentRequirements?.exportDocs ?? [];

export function ClearanceChecklist() {
  const { lang } = usePreferences();
  const t = UI_TEXT[lang].checklist;
  const [docType, setDocType] = useState<"import" | "export">("import");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const currentDocs = docType === "import" ? IMPORT_DOCS : EXPORT_DOCS;
  const checkedCount = currentDocs.filter((d) => checkedDocs[d]).length;
  const readiness =
    currentDocs.length > 0
      ? Math.round((checkedCount / currentDocs.length) * 100)
      : 0;

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  return (
    <section id="checklist" className="scroll-mt-24 relative overflow-hidden bg-navy-950 py-16 sm:py-20 text-white">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl animate-float-glow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Verified Online Customs & Institutional Credentials */}
          <div className="lg:col-span-6 space-y-6">
            <FadeIn>
              <div className="space-y-2.5">
                <span className="font-mono text-sm font-semibold uppercase tracking-wider text-brand-orange">
                  {t.eyebrow}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  {t.title}
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  {t.subtitle}
                </p>
              </div>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {COMPANY_INFO.affiliations.map((aff) => (
                <StaggerItem key={aff.acronym}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="h-full rounded-xl bg-white/[0.05] p-4 ring-1 ring-white/10 hover:ring-brand-orange/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Award className="h-4 w-4 text-brand-orange shrink-0" />
                      <span className="font-display text-sm font-bold text-white">
                        {aff.acronym}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-200 mb-1">
                      {aff.name}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {aff.detail}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <FadeIn delay={0.15}>
              <div className="rounded-xl bg-brand-orange/15 p-4 ring-1 ring-brand-orange/30 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-orange-300 shrink-0 mt-0.5" />
                <div className="text-sm text-slate-200 leading-relaxed">
                  <strong className="text-white">Unlimited Transit Bond:</strong>{" "}
                  {COMPANY_INFO.qualityPolicy}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-4 w-4 text-brand-orange" />
                  Regional Trading Blocs: EAC, SADC &amp; COMESA
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  No offshore payments &amp; no unofficial clearance
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Right: Interactive Official Import / Export Document Checklist */}
          <FadeIn delay={0.12} className="lg:col-span-6">
            <div className="rounded-2xl bg-white/[0.05] p-5 sm:p-7 ring-1 ring-white/10 space-y-5 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {t.cardTitle}
                  </h3>
                  <p className="text-sm text-slate-300 mt-0.5">
                    {t.cardSubtitle}
                  </p>
                </div>
                <div className="relative inline-flex rounded-lg bg-navy-900 p-1 ring-1 ring-white/10">
                  {(["import", "export"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setDocType(tab)}
                      className={`relative z-10 rounded-md px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                        docType === tab
                          ? "text-white"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {docType === tab && (
                        <motion.span
                          layoutId="docTabPill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-md bg-brand-orange"
                        />
                      )}
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Animated Readiness Progress */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-300">
                    Documents Checked ({checkedCount} of {currentDocs.length})
                  </span>
                  <span className="font-mono font-bold text-emerald-300">
                    {readiness}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand-orange to-emerald-400"
                    initial={false}
                    animate={{ width: `${readiness}%` }}
                    transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={docType}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-2"
                >
                  {currentDocs.map((doc) => {
                    const isChecked = !!checkedDocs[doc];
                    return (
                      <motion.button
                        key={doc}
                        type="button"
                        whileTap={{ scale: 0.99 }}
                        onClick={() => toggleDoc(doc)}
                        className={`flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          isChecked
                            ? "bg-emerald-500/15 ring-1 ring-emerald-400/30"
                            : "bg-white/5 hover:bg-white/10"
                        }`}
                      >
                        <motion.span
                          initial={false}
                          animate={{ scale: isChecked ? [1, 1.25, 1] : 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          {isChecked ? (
                            <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0" />
                          ) : (
                            <Square className="h-4 w-4 text-slate-400 shrink-0" />
                          )}
                        </motion.span>
                        <span
                          className={
                            isChecked
                              ? "text-white font-medium"
                              : "text-slate-300"
                          }
                        >
                          {doc}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/get-a-quote?service=customs-brokerage#quote"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white text-navy-900 text-[15px] font-semibold hover:bg-slate-100 transition-colors"
                >
                  {t.startBtn}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

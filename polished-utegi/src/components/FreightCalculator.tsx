"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calculator, Ship, Plane, Package, ArrowRight } from "lucide-react";
import { UI_TEXT } from "@/data/translations";
import { usePreferences } from "./PreferencesProvider";
import { FadeIn } from "./MotionPrimitives";

export function FreightCalculator() {
  const { lang } = usePreferences();
  const t = UI_TEXT[lang].calculator;
  const [mode, setMode] = useState<"ocean" | "air">("ocean");
  const [lengthCm, setLengthCm] = useState("120");
  const [widthCm, setWidthCm] = useState("100");
  const [heightCm, setHeightCm] = useState("100");
  const [quantity, setQuantity] = useState("4");
  const [weightKg, setWeightKg] = useState("350");

  const l = Math.max(0, parseFloat(lengthCm) || 0);
  const w = Math.max(0, parseFloat(widthCm) || 0);
  const h = Math.max(0, parseFloat(heightCm) || 0);
  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const unitWeight = Math.max(0, parseFloat(weightKg) || 0);

  const totalCbm = ((l * w * h) / 1_000_000) * qty;
  const totalActualWeight = unitWeight * qty;
  const airVolumetricWeight = ((l * w * h) / 6000) * qty;
  const airChargeableWeight = Math.max(totalActualWeight, airVolumetricWeight);

  const containerSuggestion =
    totalCbm <= 0
      ? lang === "sw"
        ? "Ingiza vipimo"
        : "Enter dimensions"
      : totalCbm < 15
      ? "LCL (Shared Container)"
      : totalCbm <= 28
      ? "1 × 20ft Standard Container"
      : totalCbm <= 58
      ? "1 × 40ft Standard Container"
      : `${Math.ceil(totalCbm / 58)} × 40ft Containers`;

  const quoteSummary = `Mode: ${
    mode === "air" ? "Air Freight" : "Ocean Freight"
  } | Packages: ${qty} (${l}x${w}x${h} cm) | Volume: ${totalCbm.toFixed(
    2
  )} CBM | Actual Weight: ${totalActualWeight.toFixed(1)} kg${
    mode === "air"
      ? ` | Chargeable Weight: ${airChargeableWeight.toFixed(1)} kg`
      : ` | Suggested Fit: ${containerSuggestion}`
  }`;

  return (
    <section
      id="calculator"
      className="scroll-mt-24 bg-white dark:bg-[#061024] py-16 sm:py-20 border-b border-slate-200 dark:border-white/10 transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold uppercase tracking-wider text-brand-orange">
                <Calculator className="h-4 w-4" />
                {t.eyebrow}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-900 dark:text-white">
                {t.title}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300">
                {t.subtitle}
              </p>
            </div>

            <div className="relative inline-flex rounded-xl bg-slate-100 dark:bg-white/10 p-1 ring-1 ring-slate-200 dark:ring-white/15 self-start">
              {(
                [
                  { id: "ocean", label: t.ocean, icon: Ship },
                  { id: "air", label: t.air, icon: Plane },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`relative z-10 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    mode === tab.id
                      ? "text-white"
                      : "text-slate-700 dark:text-slate-200 hover:text-navy-900 dark:hover:text-white"
                  }`}
                >
                  {mode === tab.id && (
                    <motion.span
                      layoutId="calcModePill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-navy-900 dark:bg-brand-orange"
                    />
                  )}
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl bg-slate-50 dark:bg-navy-900/60 p-5 sm:p-8 ring-1 ring-slate-200 dark:ring-white/10">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { id: "calc-l", label: "Length (cm)", value: lengthCm, setter: setLengthCm },
                { id: "calc-w", label: "Width (cm)", value: widthCm, setter: setWidthCm },
                { id: "calc-h", label: "Height (cm)", value: heightCm, setter: setHeightCm },
                { id: "calc-qty", label: "Packages (Qty)", value: quantity, setter: setQuantity },
                { id: "calc-wt", label: "Weight / Pkg (kg)", value: weightKg, setter: setWeightKg },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-semibold text-navy-900 dark:text-slate-200 mb-1.5"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="number"
                    min="0"
                    step="any"
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 px-3.5 text-base font-mono font-semibold text-navy-900 dark:text-white focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
                  />
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-navy-950 p-6 text-white flex flex-col justify-between space-y-5 ring-1 ring-white/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-orange-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Package className="h-4 w-4" />
                    {t.specsTitle}
                  </span>
                  <span>{mode === "air" ? "IATA 1:6000" : "ISO Standard"}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-sm text-slate-300">{t.totalVolume}</div>
                    <div className="font-mono text-2xl font-bold text-white mt-0.5">
                      {totalCbm.toFixed(2)}{" "}
                      <span className="text-sm font-normal text-slate-400">CBM</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-sm text-slate-300">{t.grossWeight}</div>
                    <div className="font-mono text-2xl font-bold text-white mt-0.5">
                      {totalActualWeight.toFixed(1)}{" "}
                      <span className="text-sm font-normal text-slate-400">kg</span>
                    </div>
                  </div>
                </div>

                {mode === "air" ? (
                  <div className="rounded-xl bg-brand-orange/15 p-4 ring-1 ring-brand-orange/35">
                    <div className="text-sm text-orange-200">{t.chargeableWeight}</div>
                    <div className="font-mono text-2xl font-extrabold text-white mt-1">
                      {airChargeableWeight.toFixed(1)} kg
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl bg-brand-orange/15 p-4 ring-1 ring-brand-orange/35">
                    <div className="text-sm text-orange-200">{t.containerFit}</div>
                    <div className="font-display text-lg font-bold text-white mt-1">
                      {containerSuggestion}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href={`/get-a-quote?service=freight-forwarding&specs=${encodeURIComponent(
                  quoteSummary
                )}#quote`}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 text-[15px] font-semibold text-white hover:bg-brand-orange-dark transition-colors"
              >
                {t.useSpecsBtn}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

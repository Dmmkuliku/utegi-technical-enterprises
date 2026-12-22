"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";
import { UI_TEXT } from "@/data/translations";
import { usePreferences } from "./PreferencesProvider";

export function CargoInquiryCard() {
  const { lang } = usePreferences();
  const t = UI_TEXT[lang].desk;
  const [reference, setReference] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [contact, setContact] = useState("");
  const [ready, setReady] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contact.trim()) {
      setReady(true);
    }
  };

  const mailtoUrl = `mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
    `${service} Inquiry${reference ? ` — Ref: ${reference}` : ""}`
  )}&body=${encodeURIComponent(
    `Service: ${service}\nB/L, AWB, or Reference: ${
      reference || "Not yet assigned"
    }\nClient Phone / Email: ${contact}\n\nPlease contact me regarding this shipment/request.`
  )}`;

  return (
    <motion.div
      id="desk"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 rounded-2xl bg-white/[0.09] p-6 sm:p-7 ring-1 ring-white/15 backdrop-blur-md shadow-2xl"
    >
      <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-orange-300">
            <ShieldCheck className="h-4 w-4" />
            {t.eyebrow}
          </div>
          <h2 className="font-display text-xl font-bold text-white mt-1">
            {t.title}
          </h2>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {ready ? (
          <motion.div
            key="ready"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl bg-navy-950/75 p-5 ring-1 ring-emerald-400/30 space-y-4"
          >
            <div className="flex items-center gap-2.5 text-emerald-300 font-semibold text-base">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              {COMPANY_INFO.contact.email}
            </div>
            <p className="text-[15px] text-slate-200 leading-relaxed">
              {lang === "sw"
                ? `Bofya hapa chini kutuma ombi lako la ${service} moja kwa moja kwa ofisi yetu ya Dar es Salaam, au tupigie simu ${COMPANY_INFO.contact.cell}.`
                : `Click below to send your ${service} inquiry directly to our Dar es Salaam desk, or call us immediately on ${COMPANY_INFO.contact.cell}.`}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={mailtoUrl}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-brand-orange px-5 text-sm font-semibold text-white hover:bg-brand-orange-dark transition-colors"
              >
                <Mail className="h-4 w-4" />
                {lang === "sw" ? "Tuma Barua Pepe Sasa" : "Send Email Now"}
              </motion.a>
              <button
                type="button"
                onClick={() => setReady(false)}
                className="inline-flex min-h-[46px] items-center rounded-xl bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                {lang === "sw" ? "Hariri" : "Edit"}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="quick-service"
                className="block text-sm font-semibold text-slate-200 mb-1.5"
              >
                {t.serviceLabel}
              </label>
              <select
                id="quick-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full min-h-[46px] rounded-xl bg-navy-950/80 px-3.5 text-[15px] text-white ring-1 ring-white/20 focus:outline-none focus:ring-2 focus:ring-brand-orange transition-shadow"
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title} className="bg-navy-950">
                    {s.title}
                  </option>
                ))}
                <option value={t.statusOption} className="bg-navy-950">
                  {t.statusOption}
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quick-ref"
                className="block text-sm font-semibold text-slate-200 mb-1.5"
              >
                {t.refLabel}
              </label>
              <input
                id="quick-ref"
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder={t.refPlaceholder}
                className="w-full min-h-[46px] rounded-xl bg-navy-950/80 px-3.5 text-[15px] text-white placeholder:text-slate-400 ring-1 ring-white/20 focus:outline-none focus:ring-2 focus:ring-brand-orange transition-shadow"
              />
            </div>

            <div>
              <label
                htmlFor="quick-contact"
                className="block text-sm font-semibold text-slate-200 mb-1.5"
              >
                {t.contactLabel}
              </label>
              <input
                id="quick-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t.contactPlaceholder}
                className="w-full min-h-[46px] rounded-xl bg-navy-950/80 px-3.5 text-[15px] text-white placeholder:text-slate-400 ring-1 ring-white/20 focus:outline-none focus:ring-2 focus:ring-brand-orange transition-shadow"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 text-[15px] font-semibold text-white shadow-lg shadow-brand-orange/25 hover:bg-brand-orange-dark transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              {t.submitBtn}
            </motion.button>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-200 border-t border-white/10">
              <a
                href={`tel:${COMPANY_INFO.contact.phoneRaw}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-brand-orange" />
                {COMPANY_INFO.contact.phone}
              </a>
              <a
                href={`tel:${COMPANY_INFO.contact.cellRaw}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-brand-orange" />
                {COMPANY_INFO.contact.cell}
              </a>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

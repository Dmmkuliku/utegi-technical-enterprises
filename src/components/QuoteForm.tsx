"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, Mail } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";

export function QuoteForm({
  defaultService = "",
  defaultSpecs = "",
}: {
  defaultService?: string;
  defaultSpecs?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: defaultService || "freight-forwarding",
    transportMode: "Sea Freight",
    route: "",
    message: defaultSpecs ? `${defaultSpecs}\n\n` : "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
    `Quote Inquiry: ${formData.service} - ${formData.company || formData.fullName}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nMode: ${formData.transportMode}\nOrigin / Destination: ${formData.route}\n\nDetails:\n${formData.message}`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-2xl bg-emerald-50 p-8 sm:p-10 ring-1 ring-emerald-200 text-center space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-navy-900">
          Inquiry Prepared Successfully
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Thank you, <strong>{formData.fullName}</strong>. Your quotation details
          have been formatted for our Dar es Salaam operations desk. Click below to
          open your email client and send directly to{" "}
          <span className="font-semibold text-navy-900">
            {COMPANY_INFO.contact.email}
          </span>
          , or call us 24/7 at {COMPANY_INFO.contact.cell}.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-6 py-3 text-sm font-semibold text-white hover:bg-brand-orange-dark transition-colors"
          >
            <Mail className="h-4 w-4" />
            Send via Email Client
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy-900 ring-1 ring-slate-300 hover:bg-slate-50 transition-colors"
          >
            Edit Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          />
        </div>
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
          >
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            placeholder="Your company or organization"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
          >
            Business Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="name@company.co.tz"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+255 7XX XXX XXX"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="service"
            className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
          >
            Service Required *
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="general-inquiry">General Inquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="transportMode"
            className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
          >
            Transport Mode / Scope
          </label>
          <select
            id="transportMode"
            name="transportMode"
            value={formData.transportMode}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
          >
            <option value="Sea Freight">Sea Freight (FCL / LCL / Break-bulk)</option>
            <option value="Air Freight">Air Freight</option>
            <option value="Road / Overland Transit">
              Road / Overland Transit (EAC / SADC / COMESA)
            </option>
            <option value="Rail & Multimodal">Rail &amp; Multimodal</option>
            <option value="Warehousing">Port-Area Contract Warehousing</option>
            <option value="Engineering / Consultancy">
              Engineering / Consultancy / Legal
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="route"
          className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
        >
          Origin &amp; Destination (if applicable)
        </label>
        <input
          id="route"
          name="route"
          type="text"
          value={formData.route}
          onChange={handleChange}
          placeholder="Origin and destination"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
        >
          Shipment or Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Share cargo type, approximate weight/volume, container size, expected arrival date, or engineering requirements..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-orange px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/25 hover:bg-brand-orange-dark transition-all cursor-pointer"
      >
        <Send className="h-4 w-4" />
        Submit Quote Request
      </button>
    </form>
  );
}

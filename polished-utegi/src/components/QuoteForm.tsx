"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SERVICES } from "@/data/company";

export function QuoteForm({
  defaultService = "",
  defaultSpecs = "",
  formType = "quote",
}: {
  defaultService?: string;
  defaultSpecs?: string;
  formType?: "quote" | "contact";
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [website, setWebsite] = useState("");
  const submissionToken = useRef<string | null>(null);
  const inFlight = useRef(false);
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: SERVICES.some((service) => service.slug === defaultService)
      ? defaultService
      : defaultService === "general-inquiry"
        ? defaultService
        : "freight-forwarding",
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setIsSubmitting(true);
    setError("");

    try {
      submissionToken.current ??= window.crypto.randomUUID();
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          formType,
          website,
          submissionToken: submissionToken.current,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Your request could not be submitted."
        );
      }
      setSubmitted(true);
      submissionToken.current = null;
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your request could not be submitted. Please try again."
      );
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl bg-emerald-50 p-8 sm:p-10 ring-1 ring-emerald-200 text-center space-y-5"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-navy-900">
          Request Received
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Thank you, <strong>{formData.fullName}</strong>. Your request has been
          securely received by our team. We will follow up using the contact
          details you provided.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
      <label
        htmlFor="website"
        className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        Leave this field empty
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </label>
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
            maxLength={254}
            autoComplete="email"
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
            maxLength={40}
            pattern="[\d+().\s-]{7,40}"
            autoComplete="tel"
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
            required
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
          maxLength={5000}
          value={formData.message}
          onChange={handleChange}
          placeholder="Share cargo type, approximate weight/volume, container size, expected arrival date, or engineering requirements..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
        />
      </div>

      {error && (
        <p role="alert" aria-live="assertive" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-orange px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/25 transition-all hover:bg-brand-orange-dark disabled:cursor-wait disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? "Submitting…" : "Submit Quote Request"}
      </button>
    </form>
  );
}

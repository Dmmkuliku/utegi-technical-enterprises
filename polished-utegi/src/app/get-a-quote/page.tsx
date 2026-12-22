import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { COMPANY_INFO } from "@/data/company";
import { SiteContentAnchor, SiteContentText } from "@/components/SiteContent";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a freight, customs, logistics, ICT, or engineering quotation from UTEGI TECHNICAL ENTERPRISES (INTL) LTD.",
  alternates: { canonical: "/get-a-quote" },
};

export default async function GetAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; specs?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex flex-col">
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
            Get a Quote
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tell Us What You Need to Move or Build
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Share a few details with our Dar es Salaam team. We will follow up
            using the contact information you provide.
          </p>
        </div>
      </section>
      <section id="quote" className="scroll-mt-20 bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-9">
            <h2 className="font-display text-2xl font-bold text-navy-950">
              Request a quotation
            </h2>
            <p className="mb-7 mt-2 text-sm leading-relaxed text-slate-600">
              Fields marked with an asterisk are required. Your request is sent
              securely to our enquiry system.
            </p>
            <QuoteForm
              defaultService={params.service}
              defaultSpecs={params.specs}
            />
          </div>
          <aside className="h-fit rounded-2xl bg-navy-900 p-7 text-white">
            <h2 className="font-display text-xl font-bold">Prefer to speak with us?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Contact our Dar es Salaam office directly for assistance.
            </p>
            <SiteContentAnchor
              contentKey="contact.phone"
              fallback={COMPANY_INFO.contact.phone}
              kind="phone"
              className="mt-5 inline-flex rounded-lg bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
            />
            <SiteContentAnchor
              contentKey="contact.email"
              fallback={COMPANY_INFO.contact.email}
              kind="email"
              className="mt-3 block text-sm text-orange-200 underline underline-offset-4"
            >
              <SiteContentText
                contentKey="contact.email"
                fallback={COMPANY_INFO.contact.email}
              />
            </SiteContentAnchor>
          </aside>
        </div>
      </section>
    </div>
  );
}

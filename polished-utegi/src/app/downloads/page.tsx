import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Download the company profile and ICT solutions brochure from UTEGI TECHNICAL ENTERPRISES (INTL) LTD.",
  alternates: { canonical: "/downloads" },
};

const DOWNLOADS = [
  {
    title: "Company Profile",
    description:
      "Learn about our company background, capabilities, and services.",
    href: "/downloads/utegi-company-profile.pdf",
    fileName: "utegi-company-profile.pdf",
  },
  {
    title: "ICT Solutions",
    description:
      "Read about our ICT services, including computer networks, software, web development, and equipment supply.",
    href: "/downloads/ict-solutions-services.pdf",
    fileName: "ict-solutions-services.pdf",
  },
];

export default function DownloadsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Company Documents
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Downloads
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Download our company profile and ICT services information.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2">
          {DOWNLOADS.map((item) => (
            <article
              key={item.fileName}
              className="flex flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-8"
            >
              <FileText className="h-7 w-7 text-brand-orange" />
              <h2 className="mt-5 font-display text-xl font-bold text-navy-900">
                {item.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
              <a
                href={item.href}
                download={item.fileName}
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-brand-orange px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

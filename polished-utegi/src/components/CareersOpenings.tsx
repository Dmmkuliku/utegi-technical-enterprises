"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Briefcase, CalendarDays, MapPin, Send } from "lucide-react";

interface CareerJob {
  id: string;
  title: string;
  slug: string;
  summary: string;
  requirements: string;
  location: string;
  application_deadline: string | null;
}

type ApplicationTarget = CareerJob | "speculative" | null;

export function CareersOpenings() {
  const [jobs, setJobs] = useState<CareerJob[]>([]);
  const [target, setTarget] = useState<ApplicationTarget>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submissionToken = useRef<string | null>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    let active = true;
    fetch("/api/careers/jobs", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof data.error === "string"
              ? data.error
              : "Career openings could not be loaded."
          );
        }
        return data as { jobs: CareerJob[] };
      })
      .then((data) => {
        if (active) setJobs(data.jobs);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Career openings could not be loaded."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    const form = event.currentTarget;
    setSubmitting(true);
    setError("");
    setNotice("");

    const formData = new FormData(event.currentTarget);
    const body = {
      jobId: typeof target === "object" && target ? target.id : "",
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      resumeUrl: formData.get("resumeUrl"),
      coverLetter: formData.get("coverLetter"),
      website: formData.get("website"),
      submissionToken: (submissionToken.current ??= window.crypto.randomUUID()),
    };

    try {
      const response = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Your application could not be submitted."
        );
      }
      setNotice("Your application has been received. Thank you for your interest.");
      form.reset();
      setTarget(null);
      submissionToken.current = null;
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your application could not be submitted. Please try again."
      );
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="openings-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
            Recruitment
          </span>
          <h2
            id="openings-title"
            className="mt-2 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl"
          >
            Current openings
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Review open roles or send a speculative application. Applications
            are submitted securely to our recruitment inbox.
          </p>
        </div>

        {loading && <p role="status" className="text-sm text-slate-600">Loading openings…</p>}
        {error && (
          <p role="alert" className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" aria-live="polite" className="mb-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {notice}
          </p>
        )}

        {!loading && jobs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-slate-700">
              There are no advertised vacancies at the moment. You are welcome
              to submit a speculative application for future consideration.
            </p>
            <button
              type="button"
              onClick={() => setTarget("speculative")}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy-900 px-4 text-sm font-semibold text-white hover:bg-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
            >
              <Briefcase className="h-4 w-4" />
              Apply speculatively
            </button>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {jobs.map((job) => (
            <article key={job.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-display text-xl font-bold text-navy-950">{job.title}</h3>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-orange" />
                  {job.location}
                </span>
                {job.application_deadline && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-brand-orange" />
                    Apply by {new Date(`${job.application_deadline}T00:00:00`).toLocaleDateString("en-TZ")}
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">{job.summary}</p>
              {job.requirements && (
                <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {job.requirements}
                </div>
              )}
              <button
                type="button"
                onClick={() => setTarget(job)}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-orange px-4 text-sm font-semibold text-white hover:bg-brand-orange-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                Apply for this role <Send className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>

        {target && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-navy-950">
                  Apply: {target === "speculative" ? "Speculative application" : target.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Complete the form below. Resume links must use HTTPS.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTarget(null)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
            <form onSubmit={submitApplication} className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Full name *
                <input required name="fullName" maxLength={120} autoComplete="name" className="admin-input mt-1.5" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Email *
                <input required type="email" name="email" maxLength={254} autoComplete="email" className="admin-input mt-1.5" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Phone *
                <input required type="tel" name="phone" maxLength={40} pattern="[\d+().\s-]{7,40}" autoComplete="tel" className="admin-input mt-1.5" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Resume link (optional)
                <input type="url" name="resumeUrl" maxLength={2048} placeholder="https://…" className="admin-input mt-1.5" />
              </label>
              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Cover letter or experience summary *
                <textarea required name="coverLetter" maxLength={5000} rows={5} className="admin-input mt-1.5" />
              </label>
              <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                Leave this field empty
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              {error && (
                <p role="alert" aria-live="assertive" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-orange px-5 text-sm font-semibold text-white hover:bg-brand-orange-dark disabled:cursor-wait disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Submitting…" : "Submit application"}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

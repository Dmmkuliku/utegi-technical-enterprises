"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Download, Plus, Save, Trash2 } from "lucide-react";

interface Job {
  id: string;
  title: string;
  slug: string;
  summary: string;
  requirements: string;
  location: string;
  application_deadline: string | null;
  status: "Open" | "Closed";
}

interface JobDraft {
  title: string;
  slug: string;
  summary: string;
  requirements: string;
  location: string;
  application_deadline: string;
  status: "Open" | "Closed";
}

interface Inquiry {
  id: string;
  form_type: string;
  full_name: string;
  company: string | null;
  email: string;
  phone: string;
  service: string;
  transport_mode: string | null;
  route: string | null;
  message: string;
  status: string;
  created_at: string;
}

interface Application {
  id: string;
  position_title: string;
  full_name: string;
  email: string;
  phone: string;
  resume_url: string | null;
  cover_letter: string;
  created_at: string;
}

const EMPTY_JOB: JobDraft = {
  title: "",
  slug: "",
  summary: "",
  requirements: "",
  location: "Dar es Salaam, Tanzania",
  application_deadline: "",
  status: "Closed",
};
const INQUIRY_STATUSES = ["New", "In Progress", "Quoted", "Closed"];

function messageFrom(data: unknown, fallback: string) {
  return data &&
    typeof data === "object" &&
    "error" in data &&
    typeof data.error === "string"
    ? data.error
    : fallback;
}

function authHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export function AdminDataManagers({ accessToken }: { accessToken: string }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobDraft, setJobDraft] = useState<JobDraft>(EMPTY_JOB);
  const [jobId, setJobId] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState("All");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingJob, setSavingJob] = useState(false);

  const loadData = useCallback(async (status: string) => {
    setLoading(true);
    setError("");
    try {
      const filter = status === "All" ? "" : `?status=${encodeURIComponent(status)}`;
      const [jobResponse, inquiryResponse, applicationResponse] = await Promise.all([
        fetch("/api/admin/jobs", { headers: authHeaders(accessToken), cache: "no-store" }),
        fetch(`/api/admin/inquiries${filter}`, { headers: authHeaders(accessToken), cache: "no-store" }),
        fetch("/api/admin/applications", { headers: authHeaders(accessToken), cache: "no-store" }),
      ]);
      const [jobData, inquiryData, applicationData] = await Promise.all([
        jobResponse.json(),
        inquiryResponse.json(),
        applicationResponse.json(),
      ]);
      if (!jobResponse.ok) throw new Error(messageFrom(jobData, "Career listings could not be loaded."));
      if (!inquiryResponse.ok) throw new Error(messageFrom(inquiryData, "Inquiries could not be loaded."));
      if (!applicationResponse.ok) throw new Error(messageFrom(applicationData, "Applications could not be loaded."));
      setJobs(jobData.jobs);
      setInquiries(inquiryData.inquiries);
      setApplications(applicationData.applications);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Admin records could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    void loadData("All");
  }, [loadData]);

  async function saveJob(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingJob) return;
    setSavingJob(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/jobs", {
        method: "POST",
        headers: { ...authHeaders(accessToken), "Content-Type": "application/json" },
        body: JSON.stringify({
          ...jobDraft,
          id: jobId ?? undefined,
          application_deadline: jobDraft.application_deadline || null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(messageFrom(data, "Could not save this job."));
      setNotice("Career listing saved.");
      setJobDraft(EMPTY_JOB);
      setJobId(null);
      await loadData(inquiryFilter);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save this job.");
    } finally {
      setSavingJob(false);
    }
  }

  async function deleteJob(job: Job) {
    if (!window.confirm(`Delete the listing “${job.title}”?`)) return;
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/jobs?id=${encodeURIComponent(job.id)}`, {
        method: "DELETE",
        headers: authHeaders(accessToken),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(messageFrom(data, "Could not delete this job."));
      setNotice("Career listing deleted.");
      await loadData(inquiryFilter);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete this job.");
    }
  }

  async function updateInquiry(id: string, status: string) {
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { ...authHeaders(accessToken), "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(messageFrom(data, "Could not update inquiry."));
      setNotice("Inquiry status updated.");
      await loadData(inquiryFilter);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Could not update inquiry.");
    }
  }

  async function downloadCsv() {
    setError("");
    try {
      const filter = inquiryFilter === "All" ? "" : `&status=${encodeURIComponent(inquiryFilter)}`;
      const response = await fetch(`/api/admin/inquiries?format=csv${filter}`, {
        headers: authHeaders(accessToken),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(messageFrom(data, "Could not export inquiries."));
      }
      const url = URL.createObjectURL(await response.blob());
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "utegi-inquiries.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (exportError) {
      setError(exportError instanceof Error ? exportError.message : "Could not export inquiries.");
    }
  }

  function editJob(job: Job) {
    setJobId(job.id);
    setJobDraft({
      title: job.title,
      slug: job.slug,
      summary: job.summary,
      requirements: job.requirements,
      location: job.location,
      application_deadline: job.application_deadline ?? "",
      status: job.status,
    });
  }

  return (
    <div className="space-y-8">
      {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
      {loading ? (
        <p role="status" className="text-sm text-slate-600">Loading career and inquiry records…</p>
      ) : (
        <>
          <section className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-navy-950">Career openings</h2>
                  <p className="mt-1 text-sm text-slate-600">{jobs.length} listings</p>
                </div>
                <button
                  type="button"
                  onClick={() => { setJobId(null); setJobDraft(EMPTY_JOB); }}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <Plus className="h-4 w-4" /> New job
                </button>
              </div>
              <div className="space-y-3">
                {jobs.map((job) => (
                  <article key={job.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-navy-950">{job.title}</h3>
                      <p className="mt-1 text-xs text-slate-600">{job.status} · {job.location}</p>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => editJob(job)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">Edit</button>
                      <button type="button" onClick={() => void deleteJob(job)} aria-label={`Delete ${job.title}`} className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </article>
                ))}
                {jobs.length === 0 && <p className="text-sm text-slate-600">No listings have been created.</p>}
              </div>
            </div>
            <form onSubmit={saveJob} className="space-y-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
              <h2 className="font-display text-xl font-bold text-navy-950">{jobId ? "Edit job opening" : "Create job opening"}</h2>
              <label className="block text-sm font-medium text-slate-700">Title
                <input required maxLength={180} value={jobDraft.title} onChange={(event) => {
                  const title = event.target.value;
                  setJobDraft((current) => ({
                    ...current,
                    title,
                    slug: current.slug || title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
                  }));
                }} className="admin-input mt-1.5" />
              </label>
              <label className="block text-sm font-medium text-slate-700">Slug
                <input required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={180} value={jobDraft.slug} onChange={(event) => setJobDraft((current) => ({ ...current, slug: event.target.value }))} className="admin-input mt-1.5" />
              </label>
              <label className="block text-sm font-medium text-slate-700">Summary
                <textarea required maxLength={1000} rows={3} value={jobDraft.summary} onChange={(event) => setJobDraft((current) => ({ ...current, summary: event.target.value }))} className="admin-input mt-1.5" />
              </label>
              <label className="block text-sm font-medium text-slate-700">Requirements
                <textarea maxLength={5000} rows={4} value={jobDraft.requirements} onChange={(event) => setJobDraft((current) => ({ ...current, requirements: event.target.value }))} className="admin-input mt-1.5" />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">Location
                  <input required maxLength={180} value={jobDraft.location} onChange={(event) => setJobDraft((current) => ({ ...current, location: event.target.value }))} className="admin-input mt-1.5" />
                </label>
                <label className="block text-sm font-medium text-slate-700">Deadline
                  <input type="date" value={jobDraft.application_deadline} onChange={(event) => setJobDraft((current) => ({ ...current, application_deadline: event.target.value }))} className="admin-input mt-1.5" />
                </label>
              </div>
              <label className="block text-sm font-medium text-slate-700">Status
                <select value={jobDraft.status} onChange={(event) => setJobDraft((current) => ({ ...current, status: event.target.value as JobDraft["status"] }))} className="admin-input mt-1.5">
                  <option value="Open">Open</option><option value="Closed">Closed</option>
                </select>
              </label>
              <button type="submit" disabled={savingJob} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-orange px-4 text-sm font-semibold text-white disabled:opacity-60">
                <Save className="h-4 w-4" /> {savingJob ? "Saving…" : "Save listing"}
              </button>
            </form>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-950">Customer inquiries</h2>
                <p className="mt-1 text-sm text-slate-600">Quote and contact submissions · latest 1,000</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  aria-label="Filter inquiries by status"
                  value={inquiryFilter}
                  onChange={(event) => { setInquiryFilter(event.target.value); void loadData(event.target.value); }}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option>All</option>{INQUIRY_STATUSES.map((status) => <option key={status}>{status}</option>)}
                </select>
                <button type="button" onClick={() => void downloadCsv()} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <Download className="h-4 w-4" /> Export CSV
                </button>
              </div>
            </div>
            <div className="space-y-3">
              {inquiries.map((item) => (
                <article key={item.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-navy-950">{item.full_name} · {item.service}</h3>
                      <p className="mt-1 text-xs text-slate-600">{item.form_type} · {new Date(item.created_at).toLocaleString()}</p>
                      <p className="mt-2 text-sm text-slate-700">{item.email} · {item.phone}{item.company ? ` · ${item.company}` : ""}</p>
                    </div>
                    <select aria-label={`Status for inquiry from ${item.full_name}`} value={item.status} onChange={(event) => void updateInquiry(item.id, event.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
                      {INQUIRY_STATUSES.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </div>
                  {(item.route || item.transport_mode) && <p className="mt-2 text-xs text-slate-600">{[item.transport_mode, item.route].filter(Boolean).join(" · ")}</p>}
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">{item.message}</p>
                </article>
              ))}
              {inquiries.length === 0 && <p className="text-sm text-slate-600">No inquiries match this filter.</p>}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <h2 className="font-display text-xl font-bold text-navy-950">Career applications</h2>
            <p className="mb-4 mt-1 text-sm text-slate-600">Latest 500 applications</p>
            <div className="space-y-3">
              {applications.map((application) => (
                <article key={application.id} className="rounded-xl border border-slate-200 p-4">
                  <h3 className="font-semibold text-navy-950">{application.full_name} · {application.position_title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{application.email} · {application.phone} · {new Date(application.created_at).toLocaleString()}</p>
                  {application.resume_url && <a className="mt-2 inline-block text-sm font-semibold text-brand-orange underline" href={application.resume_url} target="_blank" rel="noopener noreferrer">Open resume link</a>}
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">{application.cover_letter}</p>
                </article>
              ))}
              {applications.length === 0 && <p className="text-sm text-slate-600">No applications received.</p>}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

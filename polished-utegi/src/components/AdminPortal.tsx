"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { SiteContentEditor } from "@/components/SiteContentEditor";
import { LogOut, Newspaper, Plus, Save, Trash2, Upload, X } from "lucide-react";
import { AdminDataManagers } from "@/components/AdminDataManagers";

interface NewsItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  image_url: string | null;
  published_at: string;
  is_published: boolean;
  category: "Company News" | "Industry Updates" | "Upcoming Events" | "Press Release";
  event_date: string | null;
  event_location: string | null;
}

interface NewsDraft {
  title: string;
  slug: string;
  summary: string;
  body: string;
  image_url: string;
  published_at: string;
  is_published: boolean;
  category: "Company News" | "Industry Updates" | "Upcoming Events" | "Press Release";
  event_date: string;
  event_location: string;
}

function localDateTimeValue(value: string) {
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function createEmptyDraft(): NewsDraft {
  return {
    title: "",
    slug: "",
    summary: "",
    body: "",
    image_url: "",
    published_at: localDateTimeValue(new Date().toISOString()),
    is_published: false,
    category: "Company News",
    event_date: "",
    event_location: "",
  };
}

function getErrorMessage(value: unknown, fallback: string) {
  if (
    value &&
    typeof value === "object" &&
    "error" in value &&
    typeof value.error === "string"
  ) {
    return value.error;
  }
  return fallback;
}

export function AdminPortal() {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [configError, setConfigError] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isRequestingPasswordReset, setIsRequestingPasswordReset] = useState(false);
  const [isSendingPasswordReset, setIsSendingPasswordReset] = useState(false);
  const [isCompletingInvite, setIsCompletingInvite] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSettingPassword, setIsSettingPassword] = useState(false);
  const [items, setItems] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<NewsDraft>(createEmptyDraft);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("utegi-admin-password-setup") === "true") {
      setIsCompletingInvite(true);
      window.sessionStorage.removeItem("utegi-admin-password-setup");
    }

    const authError = window.sessionStorage.getItem("utegi-admin-auth-error");
    if (authError) {
      setError(authError);
      window.sessionStorage.removeItem("utegi-admin-auth-error");
    }
  }, []);

  useEffect(() => {
    let active = true;
    let client: SupabaseClient;

    try {
      client = getSupabaseBrowserClient();
      if (active) setSupabase(client);
    } catch (clientError) {
      if (active) {
        setConfigError(
          clientError instanceof Error
            ? clientError.message
            : "Supabase sign-in is not configured."
        );
      }
      return () => {
        active = false;
      };
    }

    client.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      if (sessionError) setError(sessionError.message);
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, nextSession) => {
      if (active) setSession(nextSession);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) {
      setItems([]);
      setIsAuthorized(false);
      return;
    }

    let active = true;
    setIsLoading(true);
    setError("");

    fetch("/api/admin/news", {
      headers: { Authorization: `Bearer ${session.access_token}` },
      cache: "no-store",
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(getErrorMessage(data, "Could not load website content."));
        }
        return data as { items: NewsItem[] };
      })
      .then((data) => {
        if (!active) return;
        setItems(data.items);
        setIsAuthorized(true);
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setIsAuthorized(false);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Could not load website content."
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setIsSigningIn(true);
    setError("");

    try {
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError) {
        setError(signInError.message);
      } else {
        setSession(data.session);
        setPassword("");
      }
    } catch {
      setError("Sign in failed because the authentication service could not be reached.");
    } finally {
      setIsSigningIn(false);
    }
  }

  async function handlePasswordReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    setIsSendingPasswordReset(true);
    setError("");
    setNotice("");

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        { redirectTo: `${window.location.origin}/admin` }
      );

      if (resetError) {
        setError(resetError.message);
      } else {
        setNotice("Password setup link sent. Check your email and open the link on this website.");
        setIsRequestingPasswordReset(false);
      }
    } catch {
      setError("Could not send a password setup link because the authentication service could not be reached.");
    } finally {
      setIsSendingPasswordReset(false);
    }
  }

  async function handleSetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    if (newPassword.length < 8) {
      setError("Choose a password with at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setIsSettingPassword(true);
    setError("");

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        setError(updateError.message);
      } else {
        setNewPassword("");
        setConfirmPassword("");
        setIsCompletingInvite(false);
        setNotice("Password created. You can now manage website content.");
      }
    } catch {
      setError("Could not set your password because the authentication service could not be reached.");
    } finally {
      setIsSettingPassword(false);
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session) return;
    setIsSaving(true);
    setError("");
    setNotice("");

    let publishedAt: string;
    try {
      publishedAt = new Date(draft.published_at).toISOString();
    } catch {
      setError("Enter a valid publication date and time.");
      setIsSaving(false);
      return;
    }

    try {
      const response = await fetch("/api/admin/news", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...draft,
          id: editingId ?? undefined,
          published_at: publishedAt,
          image_url: draft.image_url.trim() || null,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(getErrorMessage(result, "Could not save this update."));
      } else {
        const saved = result.item as NewsItem;
        setItems((current) =>
          [saved, ...current.filter((item) => item.id !== saved.id)].sort(
            (left, right) =>
              new Date(right.published_at).getTime() -
              new Date(left.published_at).getTime()
          )
        );
        setNotice(saved.is_published ? "Update published." : "Draft saved.");
        setEditingId(null);
        setDraft(createEmptyDraft());
      }
    } catch {
      setError("Could not save this update because the server could not be reached.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(item: NewsItem) {
    if (!session || !window.confirm(`Delete “${item.title}”?`)) return;
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/news?id=${encodeURIComponent(item.id)}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${session.access_token}` },
        }
      );
      const result = await response.json();
      if (!response.ok) {
        setError(getErrorMessage(result, "Could not delete this update."));
        return;
      }
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      if (editingId === item.id) {
        setEditingId(null);
        setDraft(createEmptyDraft());
      }
      setNotice("Update deleted.");
    } catch {
      setError("Could not delete this update because the server could not be reached.");
    }
  }

  async function handleUpload(file: File | undefined) {
    if (!session || !file) return;
    setError("");
    setNotice("");
    setIsUploading(true);
    const data = new FormData();
    data.set("file", file);

    try {
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: { Authorization: `Bearer ${session.access_token}` },
        body: data,
      });
      const result = await response.json();
      if (!response.ok) {
        setError(getErrorMessage(result, "Could not upload this image."));
      } else {
        setDraft((current) => ({ ...current, image_url: result.url }));
        setNotice("Image uploaded and attached to this update.");
      }
    } catch {
      setError("Could not upload this image because the server could not be reached.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSignOut() {
    if (!supabase) return;
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) setError(signOutError.message);
    } catch {
      setError("Sign out could not reach the authentication service.");
    }
  }

  if (configError) {
    return (
      <AdminShell>
        <StatusMessage type="error">{configError}</StatusMessage>
        <p className="mt-4 text-sm text-slate-600">
          See the Supabase setup guide in{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">
            supabase/SETUP.md
          </code>
          .
        </p>
      </AdminShell>
    );
  }

  if (!supabase) {
    return (
      <AdminShell>
        <p className="text-sm text-slate-600">Preparing secure sign-in…</p>
      </AdminShell>
    );
  }

  if (!session) {
    return (
      <AdminShell>
        <form
          onSubmit={isRequestingPasswordReset ? handlePasswordReset : handleSignIn}
          className="mx-auto max-w-md rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9"
        >
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
            <Newspaper className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-navy-950">
            Administrator sign in
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Admin accounts are created by invitation. Open your invitation email
            to finish setup; public sign-up is disabled.
          </p>
          {error && <StatusMessage type="error">{error}</StatusMessage>}
          {notice && <StatusMessage type="success">{notice}</StatusMessage>}
          <label className="mt-6 block text-sm font-medium text-slate-700">
            Email address
            <input
              required
              autoComplete="username"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
            />
          </label>
          {!isRequestingPasswordReset && (
            <label className="mt-4 block text-sm font-medium text-slate-700">
              Password
              <input
                required
                autoComplete="current-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
              />
            </label>
          )}
          <button
            type="submit"
            disabled={isRequestingPasswordReset ? isSendingPasswordReset : isSigningIn}
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-brand-orange px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark disabled:cursor-wait disabled:opacity-60"
          >
            {isRequestingPasswordReset
              ? isSendingPasswordReset
                ? "Sending link…"
                : "Send password setup link"
              : isSigningIn
                ? "Signing in…"
                : "Sign in"}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRequestingPasswordReset((current) => !current);
              setError("");
              setNotice("");
            }}
            className="mt-4 w-full text-center text-sm font-medium text-navy-800 underline underline-offset-4 hover:text-brand-orange"
          >
            {isRequestingPasswordReset
              ? "Return to sign in"
              : "Need to set or reset your password?"}
          </button>
        </form>
      </AdminShell>
    );
  }

  if (isCompletingInvite) {
    return (
      <AdminShell>
        <form
          onSubmit={handleSetPassword}
          className="mx-auto max-w-md rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9"
        >
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
            <Newspaper className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-navy-950">
            Create your admin password
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Your invitation is verified. Set a password to use whenever you
            return to the website admin portal.
          </p>
          {error && <StatusMessage type="error">{error}</StatusMessage>}
          <label className="mt-6 block text-sm font-medium text-slate-700">
            New password
            <input
              required
              minLength={8}
              autoComplete="new-password"
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
            />
          </label>
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Confirm password
            <input
              required
              minLength={8}
              autoComplete="new-password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
            />
          </label>
          <button
            type="submit"
            disabled={isSettingPassword}
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-brand-orange px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark disabled:cursor-wait disabled:opacity-60"
          >
            {isSettingPassword ? "Saving password…" : "Create password"}
          </button>
        </form>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-600">Signed in as {session.user.email}</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-navy-950">
            Website content
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>

      {error && <StatusMessage type="error">{error}</StatusMessage>}
      {notice && <StatusMessage type="success">{notice}</StatusMessage>}

      {isLoading ? (
        <p className="py-8 text-sm text-slate-600">Loading news and events…</p>
      ) : isAuthorized ? (
        <div className="space-y-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-950">
                  News &amp; Events
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {items.length} {items.length === 1 ? "update" : "updates"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <SiteContentEditor accessToken={session.access_token} />
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setDraft(createEmptyDraft());
                    setError("");
                    setNotice("");
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <Plus className="h-4 w-4" />
                  New update
                </button>
              </div>
            </div>
            <div className="space-y-3">
              {items.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-600">
                  No news or events yet. Create your first update.
                </p>
              )}
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-semibold text-navy-950">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          item.is_published
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {item.is_published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(item.id);
                        setDraft({
                          title: item.title,
                          slug: item.slug,
                          summary: item.summary,
                          body: item.body,
                          image_url: item.image_url ?? "",
                          published_at: localDateTimeValue(item.published_at),
                          is_published: item.is_published,
                          category: item.category,
                          event_date: item.event_date ?? "",
                          event_location: item.event_location ?? "",
                        });
                        setError("");
                        setNotice("");
                      }}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(item)}
                      aria-label={`Delete ${item.title}`}
                      className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-950">
                  {editingId ? "Edit update" : "Create an update"}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Publish news, events, and their feature images.
                </p>
              </div>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setDraft(createEmptyDraft());
                  }}
                  aria-label="Cancel editing"
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Field label="Title">
                <input
                  required
                  maxLength={180}
                  value={draft.title}
                  onChange={(event) => {
                    const title = event.target.value;
                    setDraft((current) => ({
                      ...current,
                      title,
                      slug:
                        !editingId && !current.slug
                          ? title
                              .toLowerCase()
                              .trim()
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/^-|-$/g, "")
                          : current.slug,
                    }));
                  }}
                  className="admin-input"
                />
              </Field>
              <Field label="URL slug">
                <input
                  required
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  maxLength={180}
                  value={draft.slug}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, slug: event.target.value }))
                  }
                  className="admin-input"
                />
              </Field>
              <Field label="Short summary">
                <textarea
                  required
                  maxLength={600}
                  rows={2}
                  value={draft.summary}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, summary: event.target.value }))
                  }
                  className="admin-input"
                />
              </Field>
              <Field label="Article body (Markdown: **bold**, *italic*, # headings, - lists)">
                <textarea
                  rows={8}
                  maxLength={8000}
                  value={draft.body}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, body: event.target.value }))
                  }
                  className="admin-input"
                />
              </Field>
              <Field label="Category">
                <select
                  value={draft.category}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      category: event.target.value as NewsDraft["category"],
                    }))
                  }
                  className="admin-input"
                >
                  <option>Company News</option>
                  <option>Industry Updates</option>
                  <option>Upcoming Events</option>
                  <option>Press Release</option>
                </select>
              </Field>
              {draft.category === "Upcoming Events" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Event date">
                    <input
                      type="date"
                      value={draft.event_date}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          event_date: event.target.value,
                        }))
                      }
                      className="admin-input"
                    />
                  </Field>
                  <Field label="Event location">
                    <input
                      maxLength={180}
                      value={draft.event_location}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          event_location: event.target.value,
                        }))
                      }
                      className="admin-input"
                    />
                  </Field>
                </div>
              )}
              <Field label="Feature image">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    <Upload className="h-4 w-4" />
                    {isUploading ? "Uploading…" : "Upload image"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                      disabled={isUploading}
                      className="sr-only"
                      onChange={(event) => {
                        void handleUpload(event.target.files?.[0]);
                        event.currentTarget.value = "";
                      }}
                    />
                  </label>
                  <span className="text-xs text-slate-500">JPG, PNG, WebP, GIF, or AVIF · max 5 MB</span>
                </div>
                <input
                  type="url"
                  value={draft.image_url}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      image_url: event.target.value,
                    }))
                  }
                  placeholder="Or paste an image URL"
                  className="admin-input mt-2"
                />
                {draft.image_url && (
                  <Image
                    src={draft.image_url}
                    alt="News feature preview"
                    width={480}
                    height={240}
                    unoptimized
                    className="mt-3 max-h-40 w-auto rounded-lg border border-slate-200 object-cover"
                  />
                )}
              </Field>
              <Field label="Publish date and time">
                <input
                  required
                  type="datetime-local"
                  value={draft.published_at}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      published_at: event.target.value,
                    }))
                  }
                  className="admin-input"
                />
              </Field>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={draft.is_published}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      is_published: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-brand-orange"
                />
                Publish this update on the website
              </label>
              <button
                type="submit"
                disabled={isSaving || isUploading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-orange px-4 py-3 text-sm font-semibold text-white hover:bg-brand-orange-dark disabled:cursor-wait disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {isSaving ? "Saving…" : editingId ? "Save changes" : "Save update"}
              </button>
            </form>
          </section>
        </div>
        <AdminDataManagers accessToken={session.access_token} />
        </div>
      ) : (
        <div className="max-w-2xl">
          <StatusMessage type="error">
            {error || "This account cannot manage website content."}
          </StatusMessage>
        </div>
      )}
    </AdminShell>
  );
}

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-h-[65vh] bg-slate-50 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function StatusMessage({
  children,
  type,
}: {
  children: React.ReactNode;
  type: "error" | "success";
}) {
  return (
    <p
      role={type === "error" ? "alert" : "status"}
      className={`mt-4 rounded-lg px-4 py-3 text-sm ${
        type === "error"
          ? "bg-red-50 text-red-800 ring-1 ring-red-200"
          : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
      }`}
    >
      {children}
    </p>
  );
}

function Field({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      {children}
    </label>
  );
}

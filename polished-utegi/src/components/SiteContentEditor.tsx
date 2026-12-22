"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Upload } from "lucide-react";
import { SERVICES } from "@/data/company";
import {
  SITE_CONTENT_DEFAULTS,
  SITE_CONTENT_GROUPS,
  type SiteContentField,
  type SiteContentGroup,
} from "@/data/site-content";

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

export function SiteContentEditor({ accessToken }: { accessToken: string }) {
  const [values, setValues] = useState<Record<string, string>>(
    SITE_CONTENT_DEFAULTS
  );
  const [original, setOriginal] = useState<Record<string, string>>(
    SITE_CONTENT_DEFAULTS
  );
  const [activeGroup, setActiveGroup] = useState(SITE_CONTENT_GROUPS[0].key);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/content", {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            getErrorMessage(data, "Could not load editable site content.")
          );
        }
        return data as { content: Record<string, string> };
      })
      .then(({ content }) => {
        if (!active) return;
        const merged = { ...SITE_CONTENT_DEFAULTS, ...content };
        setValues(merged);
        setOriginal(merged);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load editable site content."
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [accessToken]);

  const activeSection = useMemo(
    () => SITE_CONTENT_GROUPS.find((group) => group.key === activeGroup),
    [activeGroup]
  );
  const changedContent = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(values).filter(([key, value]) => original[key] !== value)
      ),
    [original, values]
  );
  const hasChanges = Object.keys(changedContent).length > 0;

  function updateValue(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setError("");
    setNotice("");
  }

  async function uploadImage(field: SiteContentField, file: File | undefined) {
    if (!file) return;
    setUploadingKey(field.key);
    setError("");
    setNotice("");
    const formData = new FormData();
    formData.set("file", file);

    try {
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) {
        setError(getErrorMessage(data, "Could not upload this image."));
      } else {
        updateValue(field.key, data.url);
        setNotice("Image uploaded. Save the section to publish it.");
      }
    } catch {
      setError("Could not upload this image because the server could not be reached.");
    } finally {
      setUploadingKey("");
    }
  }

  async function saveContent() {
    if (!hasChanges) return;
    setIsSaving(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: changedContent }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(getErrorMessage(data, "Could not save website content."));
      } else {
        const merged = { ...SITE_CONTENT_DEFAULTS, ...data.content };
        setValues(merged);
        setOriginal(merged);
        window.dispatchEvent(new Event("site-content-updated"));
        setNotice("Website content saved.");
      }
    } catch {
      setError("Could not save website content because the server could not be reached.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm text-slate-600">Loading editable page content…</p>
      </section>
    );
  }

  return (
    <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-950">
            Edit website pages
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Update page copy, service details, and background images. Uploads are
            limited to 5 MB per image.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void saveContent()}
          disabled={!hasChanges || isSaving || Boolean(uploadingKey)}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Check className="h-4 w-4" />
          {isSaving ? "Saving…" : "Save page changes"}
        </button>
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {notice}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
        <nav aria-label="Editable page sections" className="flex flex-wrap gap-2 lg:flex-col">
          {SITE_CONTENT_GROUPS.map((group) => (
            <button
              key={group.key}
              type="button"
              onClick={() => setActiveGroup(group.key)}
              className={`rounded-lg px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                activeGroup === group.key
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {group.label}
            </button>
          ))}
        </nav>

        <div className="min-w-0">
          {activeSection && (
            <ContentGroup
              group={activeSection}
              values={values}
              updateValue={updateValue}
              uploadImage={uploadImage}
              uploadingKey={uploadingKey}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function ContentGroup({
  group,
  values,
  updateValue,
  uploadImage,
  uploadingKey,
}: {
  group: SiteContentGroup;
  values: Record<string, string>;
  updateValue: (key: string, value: string) => void;
  uploadImage: (field: SiteContentField, file: File | undefined) => void;
  uploadingKey: string;
}) {
  if (group.key !== "services") {
    return (
      <div className="space-y-5">
        <h3 className="font-display text-xl font-bold text-navy-950">
          {group.label}
        </h3>
        {group.fields.map((field) => (
          <ContentField
            key={field.key}
            field={field}
            value={values[field.key] ?? field.defaultValue}
            onChange={(value) => updateValue(field.key, value)}
            onUpload={(file) => uploadImage(field, file)}
            isUploading={uploadingKey === field.key}
          />
        ))}
      </div>
    );
  }

  const serviceFields = (slug: string) =>
    group.fields.filter((field) => field.key.startsWith(`services.${slug}.`));
  const heroFields = group.fields.filter((field) =>
    field.key.startsWith("services.hero.")
  );

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-bold text-navy-950">
        Services page and offerings
      </h3>
      <div className="space-y-4 rounded-xl border border-slate-200 p-4 sm:p-5">
        {heroFields.map((field) => (
          <ContentField
            key={field.key}
            field={field}
            value={values[field.key] ?? field.defaultValue}
            onChange={(value) => updateValue(field.key, value)}
            onUpload={(file) => uploadImage(field, file)}
            isUploading={uploadingKey === field.key}
          />
        ))}
      </div>
      {SERVICES.map((service) => (
        <details
          key={service.slug}
          className="rounded-xl border border-slate-200 bg-white"
        >
          <summary className="cursor-pointer px-4 py-3 font-semibold text-navy-900">
            {service.title}
          </summary>
          <div className="space-y-4 border-t border-slate-200 p-4 sm:p-5">
            {serviceFields(service.slug).map((field) => (
              <ContentField
                key={field.key}
                field={field}
                value={values[field.key] ?? field.defaultValue}
                onChange={(value) => updateValue(field.key, value)}
                onUpload={(file) => uploadImage(field, file)}
                isUploading={uploadingKey === field.key}
              />
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

function ContentField({
  field,
  value,
  onChange,
  onUpload,
  isUploading,
}: {
  field: SiteContentField;
  value: string;
  onChange: (value: string) => void;
  onUpload: (file: File | undefined) => void;
  isUploading: boolean;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {field.label}
      {field.kind === "textarea" ? (
        <textarea
          rows={field.key.includes("description") ? 5 : 3}
          maxLength={10_000}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="admin-input mt-1.5"
        />
      ) : (
        <input
          type="text"
          maxLength={field.kind === "image" ? 2048 : 1000}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="admin-input mt-1.5"
        />
      )}
      {field.kind === "image" && (
        <span className="mt-2 flex flex-wrap items-center gap-3">
          <span className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
            <Upload className="h-4 w-4" />
            {isUploading ? "Uploading…" : "Upload image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              disabled={isUploading}
              className="sr-only"
              onChange={(event) => {
                onUpload(event.currentTarget.files?.[0]);
                event.currentTarget.value = "";
              }}
            />
          </span>
          <span className="text-xs text-slate-500">Or paste an image URL above</span>
        </span>
      )}
    </label>
  );
}

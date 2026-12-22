"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2 } from "lucide-react";

interface SiteContentContextValue {
  values: Record<string, string>;
  error: string;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  values: {},
  error: "",
});

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadContent = async () => {
      try {
        const response = await fetch("/api/site-content", { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof data.error === "string"
              ? data.error
              : "Site content could not be loaded."
          );
        }
        if (active) {
          setValues(data.content);
          setError("");
        }
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Site content could not be loaded."
          );
        }
      }
    };

    const refresh = () => void loadContent();
    void loadContent();
    window.addEventListener("site-content-updated", refresh);

    return () => {
      active = false;
      window.removeEventListener("site-content-updated", refresh);
    };
  }, []);

  const contextValue = useMemo(() => ({ values, error }), [values, error]);

  return (
    <SiteContentContext.Provider value={contextValue}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContentValue(key: string, fallback: string) {
  const { values } = useContext(SiteContentContext);
  return Object.prototype.hasOwnProperty.call(values, key)
    ? values[key]
    : fallback;
}

export function useSiteContentValues() {
  return useContext(SiteContentContext).values;
}

export function SiteContentText({
  contentKey,
  fallback,
  className,
  firstParagraph = false,
}: {
  contentKey: string;
  fallback: string;
  className?: string;
  firstParagraph?: boolean;
}) {
  const value = useSiteContentValue(contentKey, fallback);
  const displayedValue = firstParagraph
    ? value.split(/\r?\n\s*\r?\n/)[0]
    : value;

  return <span className={className}>{displayedValue}</span>;
}

export function SiteContentParagraphs({
  contentKey,
  fallback,
  className,
}: {
  contentKey: string;
  fallback: string[];
  className?: string;
}) {
  const value = useSiteContentValue(contentKey, fallback.join("\n\n"));
  const paragraphs = value
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p key={`${index}-${paragraph}`} className={className}>
          {paragraph}
        </p>
      ))}
    </>
  );
}

export function SiteContentImage({
  contentKey,
  fallback,
  className,
}: {
  contentKey: string;
  fallback: string;
  className: string;
}) {
  const image = useSiteContentValue(contentKey, fallback);

  if (!image) return null;

  return (
    <div
      className={className}
      style={{ backgroundImage: `url("${image}")` }}
      aria-hidden="true"
    />
  );
}

export function SiteContentAnchor({
  contentKey,
  fallback,
  kind,
  className,
  children,
}: {
  contentKey: string;
  fallback: string;
  kind: "email" | "phone";
  className?: string;
  children?: ReactNode;
}) {
  const value = useSiteContentValue(contentKey, fallback);
  const href =
    kind === "phone"
      ? `tel:${value.replace(/[^\d+]/g, "")}`
      : `mailto:${value.trim()}`;

  return (
    <a href={href} className={className}>
      {children ?? value}
    </a>
  );
}

export function SiteContentExternalAnchor({
  contentKey,
  className,
  children,
}: {
  contentKey: string;
  className?: string;
  children: ReactNode;
}) {
  const value = useSiteContentValue(contentKey, "").trim();
  let href = "";
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") {
      href = url.toString();
    }
  } catch {
    href = "";
  }

  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export function SiteContentHighlights({
  contentKey,
  fallback,
  layout,
  limit,
}: {
  contentKey: string;
  fallback: string[];
  layout: "grid" | "list";
  limit?: number;
}) {
  const value = useSiteContentValue(contentKey, fallback.join("\n"));
  const items = value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, limit === undefined ? undefined : limit);

  if (layout === "grid") {
    return (
      <div className="grid gap-2.5 sm:grid-cols-2">
        {items.map((item, index) => (
          <div
            key={`${index}-${item}`}
            className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-3.5">
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="flex items-start gap-3 text-sm text-slate-700 sm:text-base"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SiteContentTags({
  contentKey,
  fallback,
}: {
  contentKey: string;
  fallback: string[];
}) {
  const value = useSiteContentValue(contentKey, fallback.join("\n"));
  const items = value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <>
      {items.map((item, index) => (
        <span
          key={`${index}-${item}`}
          className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-900"
        >
          {item}
        </span>
      ))}
    </>
  );
}

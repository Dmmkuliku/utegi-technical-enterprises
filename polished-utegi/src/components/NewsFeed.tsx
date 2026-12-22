"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface PublishedNewsItem {
  id: string;
  title: string;
  summary: string;
  body: string;
  image_url: string | null;
  published_at: string;
  category: string;
  event_date: string | null;
  event_location: string | null;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-TZ", {
    day: "numeric",
    month: "long",
    timeZone: "Africa/Dar_es_Salaam",
    year: "numeric",
  });
}

function formatInline(value: string, keyPrefix: string) {
  const tokens = value.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((token, index) => {
    const key = `${keyPrefix}-${index}`;
    if (token.startsWith("**") && token.endsWith("**")) {
      return <strong key={key}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return <em key={key}>{token.slice(1, -1)}</em>;
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return <code key={key} className="rounded bg-slate-100 px-1 py-0.5 text-[0.9em]">{token.slice(1, -1)}</code>;
    }
    return token;
  });
}

function NewsBody({ value }: { value: string }) {
  const blocks = value.trim().split(/\r?\n\s*\r?\n/).filter(Boolean);
  return (
    <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
      {blocks.map((block, index) => {
        const heading = block.match(/^(#{1,3})\s+(.+)$/);
        const lines = block.split(/\r?\n/);
        if (heading) {
          return (
            <h3 key={index} className="font-display text-lg font-bold text-navy-900">
              {formatInline(heading[2], `heading-${index}`)}
            </h3>
          );
        }
        if (lines.every((line) => /^\s*-\s+/.test(line))) {
          return (
            <ul key={index} className="list-disc space-y-1 pl-5">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex}>
                  {formatInline(line.replace(/^\s*-\s+/, ""), `list-${index}-${lineIndex}`)}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index}>
            {formatInline(lines.join(" "), `paragraph-${index}`)}
          </p>
        );
      })}
    </div>
  );
}

export function NewsFeed() {
  const [items, setItems] = useState<PublishedNewsItem[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/news", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            data && typeof data.error === "string"
              ? data.error
              : "News and events could not be loaded."
          );
        }
        return data as { items: PublishedNewsItem[] };
      })
      .then((data) => {
        if (active) setItems(data.items);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "News and events could not be loaded."
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      {isLoading && (
        <p className="text-sm text-slate-600" role="status">
          Loading published updates…
        </p>
      )}
      {error && (
        <p
          className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          role="status"
        >
          {error}
        </p>
      )}
      {!isLoading && !error && items.length === 0 && (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
          There are no published updates at this time.
        </p>
      )}
      {items.map((item) => (
        <article
          key={item.id}
          className="grid gap-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 md:grid-cols-[260px_1fr]"
        >
          {item.image_url ? (
            <Image
              src={item.image_url}
              alt={`${item.title} cover`}
              width={520}
              height={360}
              unoptimized
              className="h-52 w-full object-cover md:h-full"
            />
          ) : (
            <div
              className="flex min-h-40 items-center justify-center bg-navy-900 text-brand-orange"
              aria-hidden="true"
            >
              <span className="font-display text-3xl font-bold">UTEGI</span>
            </div>
          )}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
                {item.category}
              </span>
              <time
                dateTime={item.published_at}
                className="text-xs text-slate-500"
              >
                {formatDate(item.published_at)}
              </time>
            </div>
            {item.category === "Upcoming Events" && (item.event_date || item.event_location) && (
              <p className="mt-2 text-sm font-medium text-slate-700">
                {item.event_date && (
                  <time dateTime={item.event_date}>
                    {new Date(`${item.event_date}T00:00:00`).toLocaleDateString("en-TZ", {
                      dateStyle: "long",
                      timeZone: "Africa/Dar_es_Salaam",
                    })}
                  </time>
                )}
                {item.event_date && item.event_location && " · "}
                {item.event_location}
              </p>
            )}
            <h2 className="mt-3 font-display text-xl font-bold text-navy-900 sm:text-2xl">
              {item.title}
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">{item.summary}</p>
            {item.body && <NewsBody value={item.body} />}
          </div>
        </article>
      ))}
    </div>
  );
}

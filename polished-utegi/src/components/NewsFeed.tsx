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
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-TZ", {
    day: "numeric",
    month: "long",
    timeZone: "Africa/Dar_es_Salaam",
    year: "numeric",
  });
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
      {items.map((item) => (
        <article
          key={item.id}
          className="grid gap-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 md:grid-cols-[260px_1fr]"
        >
          {item.image_url ? (
            <Image
              src={item.image_url}
              alt=""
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
                News &amp; Events
              </span>
              <time
                dateTime={item.published_at}
                className="text-xs text-slate-500"
              >
                {formatDate(item.published_at)}
              </time>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-navy-900 sm:text-2xl">
              {item.title}
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">{item.summary}</p>
            {item.body && (
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

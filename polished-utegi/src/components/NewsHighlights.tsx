"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

interface NewsHighlight {
  id: string;
  title: string;
  summary: string;
  image_url: string | null;
  published_at: string;
  category: string;
}

export function NewsHighlights() {
  const [items, setItems] = useState<NewsHighlight[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/news", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof data.error === "string"
              ? data.error
              : "News highlights could not be loaded."
          );
        }
        return data as { items: NewsHighlight[] };
      })
      .then(({ items: published }) => {
        if (active) setItems(published.slice(0, 3));
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "News highlights could not be loaded."
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (!items.length && !error) return null;

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="latest-updates-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">Latest updates</p>
            <h2 id="latest-updates-title" className="mt-2 font-display text-2xl font-bold text-navy-950 sm:text-3xl">
              News &amp; Events
            </h2>
          </div>
          <Link href="/news-and-events" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-brand-orange">
            View all updates <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {error ? (
          <p role="status" className="text-sm text-slate-600">{error}</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl bg-slate-50 ring-1 ring-slate-200">
                {item.image_url ? (
                  <Image src={item.image_url} alt={`${item.title} cover`} width={640} height={360} unoptimized className="h-44 w-full object-cover" />
                ) : (
                  <div className="flex h-44 items-center justify-center bg-navy-900 text-2xl font-bold text-brand-orange" aria-hidden="true">UTEGI</div>
                )}
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">{item.category}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy-950">{item.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

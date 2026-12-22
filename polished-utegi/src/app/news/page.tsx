import type { Metadata } from "next";
import { NewsFeed } from "@/components/NewsFeed";
import { SiteContentImage, SiteContentText } from "@/components/SiteContent";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Company news and service updates from UTEGI TECHNICAL ENTREPRISES (INTL) LTD.",
};

export default function NewsPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
        <SiteContentImage
          contentKey="news.hero.image"
          fallback=""
          className="absolute inset-0 bg-cover bg-center opacity-25"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              <SiteContentText
                contentKey="news.hero.eyebrow"
                fallback="Company Updates"
              />
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              <SiteContentText
                contentKey="news.hero.title"
                fallback="News & Events"
              />
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              <SiteContentText
                contentKey="news.hero.intro"
                fallback="Updates about our services, people, and work across the region."
              />
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <NewsFeed />
        </div>
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";

const MAP_VIEWS = [
  { id: "roadmap", label: "Street", googleType: "m" },
  { id: "satellite", label: "Satellite", googleType: "k" },
  { id: "hybrid", label: "Hybrid", googleType: "h" },
  { id: "terrain", label: "Terrain", googleType: "p" },
] as const;

const LOCATION =
  "Samora Avenue, Above Exim Bank Clock Tower, Dar es Salaam, Tanzania";

export function LocationMap() {
  const [selectedView, setSelectedView] = useState<(typeof MAP_VIEWS)[number]>(
    MAP_VIEWS[0]
  );
  const mapUrl = new URL("https://maps.google.com/maps");
  mapUrl.searchParams.set("q", LOCATION);
  mapUrl.searchParams.set("t", selectedView.googleType);
  mapUrl.searchParams.set("z", "16");
  mapUrl.searchParams.set("output", "embed");

  return (
    <section
      className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"
      aria-label="Headquarters location map"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4">
        <h3 className="text-sm font-semibold text-navy-900">Map view</h3>
        <div
          className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1"
          role="group"
          aria-label="Choose map type"
        >
          {MAP_VIEWS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={selectedView.id === option.id}
              onClick={() => setSelectedView(option)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedView.id === option.id
                  ? "bg-navy-900 text-white shadow-sm"
                  : "text-slate-700 hover:bg-white"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="h-64 sm:h-72">
        <iframe
          key={selectedView.id}
          title={`UTEGI headquarters ${selectedView.label.toLowerCase()} map`}
          src={mapUrl.toString()}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}

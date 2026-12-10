"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowRight,
  Phone,
  Mail,
  Calculator,
  FileCheck2,
  Building2,
  Users,
  Briefcase,
  ExternalLink,
  X,
} from "lucide-react";
import {
  COMPANY_INFO,
  SERVICES,
  INDUSTRIES,
  LEADERSHIP_TEAM,
} from "@/data/company";

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Quick Action" | "Service" | "Industry" | "Leadership";
  href: string;
  external?: boolean;
  icon: "service" | "industry" | "team" | "calc" | "doc" | "phone" | "mail" | "web";
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const allItems = useMemo<SearchItem[]>(() => {
    const actions: SearchItem[] = [
      {
        id: "action-quote",
        title: "Request a Freight or Engineering Quote",
        subtitle: "Open the quotation & inquiry form",
        category: "Quick Action",
        href: "/contact#quote",
        icon: "mail",
      },
      {
        id: "action-calc",
        title: "Freight CBM & Chargeable Weight Calculator",
        subtitle: "Calculate Ocean CBM, container fit, or Air chargeable weight",
        category: "Quick Action",
        href: "/#calculator",
        icon: "calc",
      },
      {
        id: "action-checklist",
        title: "Customs Clearance Document Checklist",
        subtitle: "Verify official Import & Export clearance documents",
        category: "Quick Action",
        href: "/#checklist",
        icon: "doc",
      },
      {
        id: "action-call",
        title: `Call Dar es Salaam HQ (${COMPANY_INFO.contact.phone})`,
        subtitle: `Mobile: ${COMPANY_INFO.contact.cell}`,
        category: "Quick Action",
        href: `tel:${COMPANY_INFO.contact.phoneRaw}`,
        external: true,
        icon: "phone",
      },
      {
        id: "action-webmail",
        title: "Staff Webmail Portal",
        subtitle: "Open utegitechnical.co.tz webmail login",
        category: "Quick Action",
        href: COMPANY_INFO.contact.webmailUrl,
        external: true,
        icon: "web",
      },
    ];

    const serviceItems: SearchItem[] = SERVICES.map((s) => ({
      id: `srv-${s.slug}`,
      title: s.title,
      subtitle: s.tagline,
      category: "Service",
      href: `/services/${s.slug}`,
      icon: "service",
    }));

    const industryItems: SearchItem[] = INDUSTRIES.map((ind) => ({
      id: `ind-${ind.id}`,
      title: ind.name,
      subtitle: `Clients: ${ind.clients.slice(0, 3).join(", ")}`,
      category: "Industry",
      href: `/industries#${ind.id}`,
      icon: "industry",
    }));

    const teamItems: SearchItem[] = LEADERSHIP_TEAM.map((m) => ({
      id: `team-${m.name}`,
      title: m.name,
      subtitle: m.role,
      category: "Leadership",
      href: "/about#team",
      icon: "team",
    }));

    return [...actions, ...serviceItems, ...industryItems, ...teamItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 9);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const handleSelect = (item: SearchItem) => {
    setOpen(false);
    setQuery("");
    if (item.external) {
      window.open(item.href, item.href.startsWith("tel:") ? "_self" : "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  };

  const renderIcon = (icon: SearchItem["icon"]) => {
    switch (icon) {
      case "calc":
        return <Calculator className="h-4 w-4 text-brand-orange" />;
      case "doc":
        return <FileCheck2 className="h-4 w-4 text-brand-orange" />;
      case "phone":
        return <Phone className="h-4 w-4 text-emerald-600" />;
      case "mail":
        return <Mail className="h-4 w-4 text-brand-orange" />;
      case "web":
        return <ExternalLink className="h-4 w-4 text-navy-700" />;
      case "industry":
        return <Building2 className="h-4 w-4 text-navy-700" />;
      case "team":
        return <Users className="h-4 w-4 text-navy-700" />;
      default:
        return <Briefcase className="h-4 w-4 text-navy-900" />;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick search"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 hover:border-slate-300 hover:bg-slate-100 hover:text-navy-900 transition-colors cursor-pointer"
      >
        <Search className="h-4 w-4 text-brand-orange" />
        <span className="hidden xl:inline text-xs font-medium">Search...</span>
        <kbd className="hidden sm:inline-flex items-center rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200">
          Ctrl K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-navy-950/60 p-4 pt-[12vh] backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/10"
            >
              {/* Input Row */}
              <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
                <Search className="h-5 w-5 text-brand-orange shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services, clients, tools, leadership..."
                  className="w-full bg-transparent text-sm sm:text-base text-navy-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <div className="py-10 text-center text-sm text-slate-500">
                    No matching results for &ldquo;{query}&rdquo;.
                  </div>
                ) : (
                  <div className="space-y-1">
                    {filtered.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-navy-50 transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 group-hover:bg-white transition-colors">
                            {renderIcon(item.icon)}
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-navy-900">
                              {item.title}
                            </div>
                            <div className="truncate text-xs text-slate-500">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                            {item.category}
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-orange group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Hint */}
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-xs text-slate-500">
                <span>Utegi Technical Enterprises (T) Ltd</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

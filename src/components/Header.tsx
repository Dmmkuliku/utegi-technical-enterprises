"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Menu,
  X,
  ArrowRight,
  Sun,
  Moon,
  Languages,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { UI_TEXT } from "@/data/translations";
import { usePreferences } from "./PreferencesProvider";
import { Logo } from "./Logo";
import { ScrollProgressBar } from "./MotionPrimitives";

export function Header() {
  const pathname = usePathname();
  const { lang, toggleLang, theme, toggleTheme } = usePreferences();
  const t = UI_TEXT[lang].nav;
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const navItems = [
    { label: t.home, href: "/" },
    { label: t.about, href: "/about" },
    { label: t.services, href: "/services" },
    { label: t.industries, href: "/industries" },
    { label: t.careers, href: "/careers" },
    { label: t.contact, href: "/contact" },
  ];

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-navy-950/95 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 transition-colors">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 h-[74px]">
          {/* Exact Original Logo */}
          <Link href="/" className="shrink-0 focus:outline-none">
            <Logo variant={theme === "dark" ? "light" : "dark"} />
          </Link>

          {/* Clean, Simple Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 text-[15px] font-medium rounded-lg transition-colors ${
                  isActive(item.href)
                    ? "text-brand-orange font-semibold"
                    : "text-slate-700 dark:text-slate-200 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Controls: Language + Dark Mode + Quote */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Kiswahili"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/10 px-3 text-sm font-semibold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/15 transition-colors cursor-pointer"
            >
              <Languages className="h-4 w-4 text-brand-orange" />
              <span>{lang === "en" ? "SW" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/10 text-navy-900 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-white/15 transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/contact#quote"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-orange px-4 text-sm font-semibold text-white shadow-sm hover:bg-brand-orange-dark transition-colors"
            >
              {t.getQuote}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language"
              className="inline-flex h-10 items-center gap-1 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/10 px-2.5 text-xs font-bold text-navy-900 dark:text-white cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5 text-brand-orange" />
              {lang === "en" ? "SW" : "EN"}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/10 text-navy-900 dark:text-amber-300 cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-navy-950 shadow-xl"
            >
              <div className="px-4 pb-6 pt-3">
                <div className="space-y-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center min-h-[48px] rounded-xl px-4 text-base font-medium transition-colors ${
                        isActive(item.href)
                          ? "bg-brand-orange-light dark:bg-brand-orange/20 text-brand-orange font-semibold"
                          : "text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10 grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${COMPANY_INFO.contact.cellRaw}`}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-white/10 text-sm font-semibold text-navy-900 dark:text-white"
                  >
                    <Phone className="h-4 w-4 text-brand-orange" />
                    {t.callDesk}
                  </a>
                  <Link
                    href="/contact#quote"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-brand-orange text-sm font-semibold text-white"
                  >
                    {t.getQuote}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

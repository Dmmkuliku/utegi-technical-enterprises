"use client";

import React, { useEffect, useState } from "react";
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
import { useSiteContentValue } from "@/components/SiteContent";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, theme, toggleTheme } = usePreferences();
  const t = UI_TEXT[lang].nav;
  const callPhone = useSiteContentValue(
    "contact.cell",
    COMPANY_INFO.contact.cell
  ).replace(/[^\d+]/g, "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const navItems = [
    { label: t.home, href: "/" },
    { label: t.about, href: "/about" },
    { label: t.services, href: "/services" },
    { label: t.contact, href: "/contact" },
    { label: t.careers, href: "/careers" },
    { label: t.news, href: "/news-and-events" },
  ];

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`sticky top-0 z-50 w-full bg-white/95 dark:bg-navy-950/95 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 transition-[box-shadow,background-color] duration-200 ${
          isScrolled ? "shadow-md shadow-navy-950/10 dark:shadow-black/25" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 h-[74px]">
          {/* Exact Original Logo */}
          <Link href="/" className="w-[42vw] max-w-[210px] shrink-0 focus:outline-none sm:w-auto">
            <Logo variant={theme === "dark" ? "light" : "dark"} className="w-full" />
          </Link>

          {/* Clean, Simple Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-0"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap px-2 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive(item.href)
                    ? "text-brand-orange font-semibold"
                    : "text-slate-700 dark:text-slate-200 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/10"
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* One language switcher shared by desktop and mobile layouts */}
          <div className="flex items-center gap-1 sm:gap-2">
            <div
              role="group"
              aria-label="Choose language"
              className="inline-flex h-10 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2 text-sm font-semibold text-navy-900 dark:border-white/15 dark:bg-white/10 dark:text-white sm:px-2.5"
            >
              <Languages className="mr-0.5 hidden h-4 w-4 text-brand-orange sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={lang === "en" ? "text-brand-orange" : "hover:text-brand-orange"}
              >
                EN
              </button>
              <span aria-hidden="true" className="text-slate-400">|</span>
              <button
                type="button"
                onClick={() => setLang("sw")}
                aria-pressed={lang === "sw"}
                className={lang === "sw" ? "text-brand-orange" : "hover:text-brand-orange"}
              >
                SW
              </button>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-navy-900 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-amber-300 dark:hover:bg-white/15 sm:inline-flex"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/get-a-quote#quote"
              className="hidden xl:inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-orange px-4 text-sm font-semibold text-white shadow-sm hover:bg-brand-orange-dark transition-colors"
            >
              {t.getQuote}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-navy-900 transition-colors hover:bg-slate-100 dark:text-white dark:hover:bg-white/10 xl:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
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
              className="xl:hidden overflow-hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-navy-950 shadow-xl"
            >
              <nav id="mobile-navigation" aria-label="Mobile navigation" className="px-4 pb-6 pt-3">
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
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
                  <a
                    href={`tel:${callPhone}`}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-white/10 text-sm font-semibold text-navy-900 dark:text-white"
                  >
                    <Phone className="h-4 w-4 text-brand-orange" />
                    {t.callDesk}
                  </a>
                  <Link
                    href="/get-a-quote#quote"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-brand-orange text-sm font-semibold text-white"
                  >
                    {t.getQuote}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex min-h-[48px] items-center justify-center gap-1 rounded-xl bg-slate-100 text-xs font-semibold text-navy-900 dark:bg-white/10 dark:text-white"
                  >
                    {theme === "dark" ? <Sun className="h-4 w-4 text-brand-orange" /> : <Moon className="h-4 w-4 text-brand-orange" />}
                    {theme === "dark" ? "Light" : "Dark"}
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

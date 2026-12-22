"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Phone,
  X,
  Send,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { SeasonalMascot } from "@/components/SeasonalMascot";
import { useSiteContentValue } from "@/components/SiteContent";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
  link?: { label: string; href: string };
}

const QUICK_QUESTIONS = [
  "Import clearance documents?",
  "How fast is customs clearance?",
  "Office address & phone?",
  "Do you have a transit bond?",
  "Engineering services?",
  "ICT services?",
];

export function SmartAssistant() {
  const reduceMotion = useReducedMotion();
  const callPhone = useSiteContentValue(
    "contact.cell",
    COMPANY_INFO.contact.cell
  ).replace(/[^\d+]/g, "");
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hello! How can I help with your shipment, our services, or reaching the right team?",
    },
  ]);

  useEffect(() => {
    const openAssistant = () => setOpen(true);
    window.addEventListener("utegi-open-assistant", openAssistant);
    return () => window.removeEventListener("utegi-open-assistant", openAssistant);
  }, []);

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || isSending) return;

    const updatedMessages = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(updatedMessages);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.slice(-10).map(({ role, text }) => ({
            role,
            content: text,
          })),
        }),
      });
      const result = await response.json();

      if (!response.ok || typeof result.answer !== "string") {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "I couldn't find an answer just now. Please contact our team."
        );
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", text: result.answer },
      ]);
    } catch (requestError) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text:
            requestError instanceof Error
              ? requestError.message
              : "We can't check that just now. Please contact our team.",
          link: { label: "Contact our team", href: "/contact" },
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/15 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-navy-950 px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <SeasonalMascot className="h-10 w-10 shrink-0" />
                <div>
                  <div className="font-display text-sm font-bold">
                    Utegi Info Desk
                  </div>
                  <div className="text-[11px] text-emerald-300">
                    Ask us about services, shipments or contact details
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Utegi Info Desk"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              className="max-h-72 overflow-y-auto p-4 space-y-3 bg-slate-50"
              aria-live="polite"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-navy-900 text-white"
                        : "bg-white text-slate-700 ring-1 ring-slate-200"
                    }`}
                  >
                    {msg.text}
                    {msg.link && (
                      <div className="mt-2 pt-2 border-t border-slate-100">
                        <Link
                          href={msg.link.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange hover:underline"
                        >
                          {msg.link.label}
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isSending && (
                <p className="text-xs text-slate-500" role="status">
                  One moment—I&apos;m checking that for you…
                </p>
              )}
            </div>

            {/* Quick Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 bg-white px-3 py-2.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isSending}
                  onClick={() => void ask(q)}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-navy-900 hover:bg-brand-orange hover:text-white transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void ask(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1200}
                disabled={isSending}
                placeholder="Ask a question..."
                className="w-full rounded-xl bg-slate-50 px-3 py-2 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
              />
              <button
                type="submit"
                aria-label="Send question"
                disabled={isSending || !input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-white hover:bg-brand-orange-dark transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Buttons */}
      <div className="flex items-center gap-2.5">
        <motion.a
          whileHover={reduceMotion ? undefined : { scale: 1.08 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          href={`tel:${callPhone}`}
          aria-label="Call Utegi 24/7 Operations"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg ring-1 ring-white/15 hover:bg-navy-800 transition-colors"
        >
          <Phone className="h-5 w-5" />
        </motion.a>
        <motion.button
          whileHover={reduceMotion ? undefined : { scale: 1.05 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-orange px-5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 hover:bg-brand-orange-dark transition-colors cursor-pointer"
        >
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <SeasonalMascot className="h-8 w-8" />
          )}
          <span className="hidden sm:inline">Ask Utegi</span>
        </motion.button>
      </div>
    </div>
  );
}

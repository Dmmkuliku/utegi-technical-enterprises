"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Phone,
  X,
  Send,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";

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
];

function getVerifiedAnswer(input: string): ChatMessage {
  const q = input.toLowerCase();

  if (q.includes("import") || q.includes("document") || q.includes("export")) {
    const customs = SERVICES.find((s) => s.slug === "customs-brokerage");
    const imports = customs?.documentRequirements?.importDocs.join(", ");
    const exports = customs?.documentRequirements?.exportDocs.join(", ");
    return {
      role: "assistant",
      text: `For Import clearance we require: ${imports}. For Export clearance we require: ${exports}.`,
      link: { label: "View Customs Brokerage", href: "/services/customs-brokerage" },
    };
  }

  if (q.includes("fast") || q.includes("long") || q.includes("days") || q.includes("time")) {
    return {
      role: "assistant",
      text: "We normally clear both import and export shipments within 2 to 3 days after receipt of complete documents, connected online with TRA and TPA. Shipping documents are delivered to your office the next day after finalization.",
      link: { label: "Request Clearance Quote", href: "/contact?service=customs-brokerage#quote" },
    };
  }

  if (q.includes("address") || q.includes("location") || q.includes("phone") || q.includes("contact") || q.includes("where")) {
    return {
      role: "assistant",
      text: `Dar es Salaam HQ: ${COMPANY_INFO.address.full}. Tel: ${COMPANY_INFO.contact.phone}, Cell: ${COMPANY_INFO.contact.cell}, Fax: ${COMPANY_INFO.contact.fax}, Email: ${COMPANY_INFO.contact.email}.`,
      link: { label: "Open Contact Page", href: "/contact" },
    };
  }

  if (q.includes("bond") || q.includes("transit") || q.includes("volume")) {
    return {
      role: "assistant",
      text: COMPANY_INFO.qualityPolicy,
      link: { label: "Read Quality Policy", href: "/about#quality" },
    };
  }

  if (q.includes("engineer") || q.includes("plumb") || q.includes("electric") || q.includes("vehicle")) {
    return {
      role: "assistant",
      text: "We provide engineering and design services in mechanical and electrical building systems, plumbing, fire protection, wall construction, and vehicle repair and maintenance—from concept through construction.",
      link: { label: "View Engineering Services", href: "/services/engineering-services" },
    };
  }

  if (q.includes("warehouse") || q.includes("storage")) {
    return {
      role: "assistant",
      text: "We operate a warehouse located directly within the port area and provide product storage on a contract basis.",
      link: { label: "View Contract Warehousing", href: "/services/contract-warehousing" },
    };
  }

  if (q.includes("client") || q.includes("who") || q.includes("trust")) {
    return {
      role: "assistant",
      text: "Our clients include Bank of Tanzania, TANESCO, Tanzania Civil Aviation Authority (TCAA), HolleyPharm (T) Ltd, NIDA Textile Mills Ltd, China Railway Engineering Company, Chloride Exide, and more.",
      link: { label: "Explore Industries & Clients", href: "/industries" },
    };
  }

  return {
    role: "assistant",
    text: `Utegi Technical Enterprises (T) Ltd (Est. 1987) offers Freight Forwarding, Logistics Solutions, Customs Brokerage, Contract Warehousing, Engineering, Consultancy, and Conflict Solutions. Reach us 24/7 at ${COMPANY_INFO.contact.cell} or ${COMPANY_INFO.contact.email}.`,
    link: { label: "Request a Quote", href: "/contact#quote" },
  };
}

export function SmartAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Welcome to Utegi Technical Enterprises (T) Ltd. Ask about our customs documents, clearance timeline, transit bond, services, or Dar es Salaam office.",
    },
  ]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = getVerifiedAnswer(trimmed);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, reply]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/15 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-navy-950 px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-orange text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold">
                    Utegi Info Desk
                  </div>
                  <div className="text-[11px] text-emerald-300">
                    Verified Company Answers • 24/7
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-72 overflow-y-auto p-4 space-y-3 bg-slate-50">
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
            </div>

            {/* Quick Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 bg-white px-3 py-2.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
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
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="w-full rounded-xl bg-slate-50 px-3 py-2 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-white hover:bg-brand-orange-dark transition-colors cursor-pointer"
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
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          href={`tel:${COMPANY_INFO.contact.cellRaw}`}
          aria-label="Call Utegi 24/7 Operations"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg ring-1 ring-white/15 hover:bg-navy-800 transition-colors"
        >
          <Phone className="h-5 w-5" />
        </motion.a>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-orange px-5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 hover:bg-brand-orange-dark transition-colors cursor-pointer"
        >
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <MessageSquare className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">Ask Utegi</span>
        </motion.button>
      </div>
    </div>
  );
}

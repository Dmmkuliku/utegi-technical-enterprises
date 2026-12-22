"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageSquare, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function QuickContactButton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5"
    >
      <motion.a
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        href={`tel:${COMPANY_INFO.contact.cellRaw}`}
        aria-label="Call Utegi 24/7 Operations"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg ring-1 ring-white/15 hover:bg-navy-800 transition-colors"
      >
        <Phone className="h-5 w-5" />
      </motion.a>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
        <Link
          href="/contact#quote"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-orange px-5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 hover:bg-brand-orange-dark transition-colors"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">Quick Quote</span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

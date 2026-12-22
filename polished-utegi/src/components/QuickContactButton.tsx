"use client";

import { MessageCircle } from "lucide-react";
import { useSiteContentValue } from "@/components/SiteContent";

export function QuickContactButton() {
  const enabled = useSiteContentValue("contact.whatsappEnabled", "true") === "true";
  const number = useSiteContentValue(
    "contact.whatsappNumber",
    "+255713766077"
  ).replace(/\D/g, "");

  if (!enabled || !number) return null;

  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent("Hello UTEGI, I would like to make an enquiry.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with UTEGI on WhatsApp"
      className="fixed bottom-20 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-lg ring-1 ring-white/25 transition-transform duration-200 hover:-translate-y-1 hover:bg-[#178746] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f9d55] motion-reduce:transition-none"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}

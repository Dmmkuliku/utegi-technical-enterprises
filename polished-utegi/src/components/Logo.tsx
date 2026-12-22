"use client";

import React from "react";
import Image from "next/image";
import { useSiteContentValue } from "@/components/SiteContent";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";
  const logo = useSiteContentValue("brand.logo", "/images/utegi-logo-int.svg");

  return (
    <div
      className={`inline-flex items-center ${
        isLight ? "rounded-xl bg-white px-3 py-2 shadow-sm" : ""
      } ${className}`}
    >
      <Image
        src={logo}
        alt="UTEGI TECHNICAL ENTERPRISES (INTL) LTD, Engineers, Clearing & Forwarding Agents, Import & Export"
        width={200}
        height={56}
        unoptimized
        className="h-9 w-auto max-w-full object-contain sm:h-12"
      />
    </div>
  );
}

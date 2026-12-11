import React from "react";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <div
      className={`inline-flex items-center ${
        isLight ? "rounded-xl bg-white px-3 py-2 shadow-sm" : ""
      } ${className}`}
    >
      {/* Exact original UTEGI TECHNICAL ENTERPRISES(INT) LTD logo */}
      <img
        src="/images/utegi-logo-int.svg"
        alt="UTEGI TECHNICAL ENTERPRISES(INT) LTD, Engineers, Clearing & Forwarding Agents, Import & Export"
        className="h-11 sm:h-12 w-auto object-contain"
      />
    </div>
  );
}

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
      {/* Exact original Utegi Technical Enterprises (T) Ltd logo */}
      <img
        src="/images/utegi-logo.jpg"
        alt="Utegi Technical Enterprises (T) Ltd — Engineers, Clearing & Forwarding Agents, Import & Export"
        className="h-11 sm:h-12 w-auto object-contain"
      />
    </div>
  );
}

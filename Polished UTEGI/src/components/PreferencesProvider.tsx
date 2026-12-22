"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "sw";
export type Theme = "light" | "dark";

interface PreferencesContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  theme: "light",
  toggleTheme: () => {},
});

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedLang = window.localStorage.getItem("utegi-lang");
    if (savedLang === "en" || savedLang === "sw") {
      setLangState(savedLang);
      document.documentElement.lang = savedLang;
    }

    const savedTheme = window.localStorage.getItem("utegi-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    window.localStorage.setItem("utegi-lang", next);
    document.documentElement.lang = next;
  };

  const toggleLang = () => setLang(lang === "en" ? "sw" : "en");

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    window.localStorage.setItem("utegi-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  return (
    <PreferencesContext.Provider
      value={{ lang, setLang, toggleLang, theme, toggleTheme }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}

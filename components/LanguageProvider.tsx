"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "zh";
export type Theme = "dark" | "light";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("portfolio_lang");
      if (savedLang === "en" || savedLang === "zh") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang === "zh" ? "zh-CN" : "en";
      } else {
        document.documentElement.lang = "en";
      }
      const savedTheme = window.localStorage.getItem("byeddyliu_theme");
      const activeTheme: Theme =
        savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";
      setThemeState(activeTheme);
      document.documentElement.classList.toggle("dark", activeTheme === "dark");
    } catch {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
    document.documentElement.lang = nextLang === "zh" ? "zh-CN" : "en";
    try {
      window.localStorage.setItem("portfolio_lang", nextLang);
    } catch {
      // Ignore storage errors in restricted webviews
    }
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "zh" : "en");
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setThemeState(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      window.localStorage.setItem("byeddyliu_theme", nextTheme);
    } catch {
      // Ignore storage errors in restricted webviews
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

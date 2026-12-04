"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "zh";
export type Theme = "dark" | "light";
export type TrackChoice = "track-a" | "track-b";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
  contactOpen: boolean;
  contactTrack: TrackChoice;
  openContactModal: (track?: TrackChoice) => void;
  closeContactModal: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTrack, setContactTrack] = useState<TrackChoice>("track-a");

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("portfolio_lang");
      if (savedLang === "en" || savedLang === "zh") {
        setLangState(savedLang);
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

  const openContactModal = (track: TrackChoice = "track-a") => {
    setContactTrack(track);
    setContactOpen(true);
  };

  const closeContactModal = () => {
    setContactOpen(false);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        contactOpen,
        contactTrack,
        openContactModal,
        closeContactModal,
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

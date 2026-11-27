import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en";
import fa from "./locales/fa";

export const supportedLanguages = ["en", "fa"] as const;
export type Language = (typeof supportedLanguages)[number];

export const LANGUAGE_STORAGE_KEY = "arayina-language";
export const defaultLanguage: Language = "en";

export function isSupportedLanguage(value: unknown): value is Language {
  return typeof value === "string" && (supportedLanguages as readonly string[]).includes(value);
}

/** Turns "fa-IR", "FA" or "en-US" into one of the supported language codes. */
export function normalizeLanguage(value: string | null | undefined): Language | null {
  if (!value) return null;
  const base = value.toLowerCase().split("-")[0];
  return isSupportedLanguage(base) ? base : null;
}

/** Stored preference wins, then the browser's ordered language list, then English. */
export function detectLanguage(): Language {
  try {
    const stored = normalizeLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY));
    if (stored) return stored;
  } catch {
    /* localStorage can be unavailable (private mode, blocked storage). */
  }

  if (typeof navigator !== "undefined") {
    const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const candidate of candidates) {
      const matched = normalizeLanguage(candidate);
      if (matched) return matched;
    }
  }

  return defaultLanguage;
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fa: { translation: fa } },
  lng: detectLanguage(),
  supportedLngs: supportedLanguages,
  fallbackLng: defaultLanguage,
  load: "languageOnly",
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

export default i18n;

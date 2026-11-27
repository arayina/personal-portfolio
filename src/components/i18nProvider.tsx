import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { LANGUAGE_STORAGE_KEY, defaultLanguage, normalizeLanguage } from "@/i18n";

interface I18nProviderProps {
  children: React.ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const applyLanguage = (language: string) => {
      const current = normalizeLanguage(language) ?? defaultLanguage;
      const isPersian = current === "fa";
      const root = document.documentElement;

      root.setAttribute("lang", current);
      root.setAttribute("dir", isPersian ? "rtl" : "ltr");

      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, current);
      } catch {
        /* Persisting the preference is best-effort. */
      }

      const title = t("meta.title");
      const description = t("meta.description");
      document.title = title;

      const setMeta = (selector: string, attribute: string, value: string) => {
        document.querySelector(selector)?.setAttribute(attribute, value);
      };

      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:title"]', "content", title);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[property="og:locale"]', "content", isPersian ? "fa_IR" : "en_US");
      setMeta('meta[property="og:image:alt"]', "content", title);
    };

    applyLanguage(i18n.resolvedLanguage ?? i18n.language);
    i18n.on("languageChanged", applyLanguage);
    return () => i18n.off("languageChanged", applyLanguage);
  }, [i18n, t]);

  return children;
}

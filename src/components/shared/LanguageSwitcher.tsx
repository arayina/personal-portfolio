import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { Language } from "@/i18n";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage?.startsWith("fa") ? "fa" : "en";
  const nextLanguage: Language = current === "en" ? "fa" : "en";

  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(nextLanguage)}
      className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
      aria-label={`${t("language.label")}: ${t(nextLanguage === "fa" ? "language.switchToPersian" : "language.switchToEnglish")}`}
      title={t(nextLanguage === "fa" ? "language.switchToPersian" : "language.switchToEnglish")}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      <span lang={nextLanguage}>{nextLanguage === "fa" ? "FA" : "EN"}</span>
    </button>
  );
}

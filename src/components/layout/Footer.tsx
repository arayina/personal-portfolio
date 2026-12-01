import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { navLinks, profile } from "@/data/profile";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const iconButtonClass =
    "flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_auto] md:items-start">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
            >
              <img
                src="/favicon.svg"
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                className="h-5 w-5"
              />
              {profile.name}
            </Link>
            <p className="mt-2 text-xs text-muted-foreground">{t("footer.role")}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-brand"
              dir="ltr"
            >
              {profile.email}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/80">
              {t("footer.navigation")}
            </p>
            <nav aria-label={t("footer.navigation")} className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t(`nav.${link.key}`)}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 md:justify-end">
            <a
              href={`mailto:${profile.email}`}
              aria-label={t("footer.email")}
              className={iconButtonClass}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label={t("footer.github")}
              className={iconButtonClass}
            >
              <SiGithub size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t("footer.backToTop")}
              title={t("footer.backToTop")}
              className={iconButtonClass}
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.rights", { year })}</p>
          <p className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t("footer.location")}
          </p>
        </div>
      </div>
    </footer>
  );
}

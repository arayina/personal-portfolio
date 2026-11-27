import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const socialLink =
    "flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none";

  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Link to="/" className="text-sm font-semibold tracking-tight text-foreground">
              Mahdi Mousavi
            </Link>
            <p className="mt-1 text-xs text-muted-foreground">{t("footer.role")}</p>
            <a
              href="mailto:MahdiMousavi40@gmail.com"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand"
            >
              MahdiMousavi40@gmail.com
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a href="mailto:MahdiMousavi40@gmail.com" aria-label={t("footer.email")} className={socialLink}>
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/mistrs2p"
              target="_blank"
              rel="noreferrer"
              aria-label={t("footer.github")}
              className={socialLink}
            >
              <SiGithub size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.rights", { year })}</p>
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {t("footer.location")}
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Menu, X } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, useLocation } from "react-router";

import LanguageSwitcher from "@/components/shared/LanguageSwitcher";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { navLinks, profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const open = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border/80 bg-background/80 shadow-[0_18px_40px_-32px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          : "border-transparent bg-background/40 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-[4.25rem] lg:px-8">
        <NavLink
          to="/"
          onClick={() => setOpenForPath(null)}
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card p-1.5 shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-brand/50 group-hover:bg-brand/5">
            <img
              src="/favicon.svg"
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              loading="eager"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold tracking-tight text-foreground">
              {profile.name}
            </span>
            <span className="block font-mono text-[11px] text-muted-foreground">
              {t("nav.role")}
            </span>
          </span>
        </NavLink>

        <nav
          aria-label={t("nav.label")}
          className="hidden items-center gap-1 rounded-full border border-border/70 bg-card/65 p-1 backdrop-blur-md md:flex"
        >
          {navLinks.map((link) => {
            const isActive =
              pathname === link.to || pathname.startsWith(`${link.to}/`);

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-brand/25 bg-brand/10"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{t(`nav.${link.key}`)}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <LanguageSwitcher />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
            aria-label={t("footer.github")}
          >
            <SiGithub size={16} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpenForPath(open ? null : pathname)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none md:hidden"
          aria-label={t(open ? "nav.closeMenu" : "nav.openMenu")}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="px-5 pb-6 pt-4">
              <nav aria-label={t("nav.label")} className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpenForPath(null)}
                    className={({ isActive }) =>
                      cn(
                        "rounded-xl px-4 py-3 text-sm transition-colors",
                        isActive
                          ? "border border-brand/20 bg-brand/10 font-medium text-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )
                    }
                  >
                    {t(`nav.${link.key}`)}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
                <ThemeToggle />
                <LanguageSwitcher />
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-card text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <SiGithub size={16} aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

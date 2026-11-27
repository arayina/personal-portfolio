import { Menu, X } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { NavLink, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import ThemeToggle from "@/components/shared/ThemeToggle";
import LanguageSwitcher from "@/components/shared/LanguageSwitcher";

const links = [
  { key: "about", to: "/about" },
  { key: "experience", to: "/experience" },
  { key: "projects", to: "/projects" },
  { key: "resume", to: "/resume" },
  { key: "contact", to: "/contact" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // Close the mobile sheet whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={[
        "sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl transition-[border-color,box-shadow] duration-300",
        scrolled
          ? "border-border shadow-[0_18px_40px_-32px_rgba(0,0,0,0.55)]"
          : "border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-18 lg:px-8">
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card p-1.5 transition-colors group-hover:border-brand/40 group-hover:bg-brand/5">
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
              Mahdi Mousavi
            </span>
            <span className="block text-xs text-muted-foreground">
              {t("nav.role")}
            </span>
          </span>
        </NavLink>

        <nav aria-label={t("nav.label")} className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  "relative rounded-lg px-3 py-2 text-sm transition-colors",
                  "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-center after:rounded-full after:bg-brand after:transition-transform after:duration-300",
                  isActive
                    ? "text-foreground after:scale-x-100"
                    : "text-muted-foreground after:scale-x-0 hover:text-foreground hover:after:scale-x-100",
                ].join(" ")
              }
            >
              {t(`nav.${link.key}`)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <LanguageSwitcher />
          <a
            href="https://github.com/mistrs2p"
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
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none md:hidden"
          aria-label={t(open ? "nav.closeMenu" : "nav.openMenu")}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background/95 px-5 pb-6 pt-4 backdrop-blur-xl md:hidden"
        >
          <nav aria-label={t("nav.label")} className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "rounded-xl px-4 py-3 text-sm transition-colors",
                    isActive
                      ? "bg-brand/10 font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  ].join(" ")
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
              href="https://github.com/mistrs2p"
              target="_blank"
              rel="noreferrer"
              className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-card text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <SiGithub size={16} aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
<<<<<<< HEAD
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
=======
import { useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";

const emptySubscribe = () => () => {};
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useTranslation();
<<<<<<< HEAD
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
            aria-label={t("theme.toggle")}
            title={t("theme.toggle")}
        >
            <span className="relative flex h-4 w-4 items-center justify-center">
                <Sun
                    className={[
                        "absolute h-4 w-4 transition-all duration-300",
                        mounted && isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
                    ].join(" ")}
                    aria-hidden="true"
                />
                <Moon
                    className={[
                        "absolute h-4 w-4 transition-all duration-300",
                        mounted && !isDark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0",
                    ].join(" ")}
                    aria-hidden="true"
                />
            </span>
        </button>
    );
}
=======
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
      aria-label={t("theme.toggle")}
      title={t("theme.toggle")}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <Sun
          className={[
            "absolute h-4 w-4 transition-all duration-300",
            mounted && isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0",
          ].join(" ")}
          aria-hidden="true"
        />
        <Moon
          className={[
            "absolute h-4 w-4 transition-all duration-300",
            mounted && !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0",
          ].join(" ")}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f

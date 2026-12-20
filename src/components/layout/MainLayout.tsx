import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { useTranslation } from "react-i18next";
import { Outlet, ScrollRestoration } from "react-router";
import { useTranslation } from "react-i18next";

import Footer from "./Footer";
import Navbar from "./Navbar";

export default function MainLayout() {
  const { t } = useTranslation();
<<<<<<< HEAD

  return (
    <div className="flex min-h-screen flex-col text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        {t("nav.skipToContent")}
      </a>

      <Navbar />

      <main id="main" tabIndex={-1} className="min-h-[calc(100vh-8rem)] flex-1 outline-none">
        <Outlet />
      </main>
=======
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col text-foreground">
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-brand via-violet-500 to-emerald-400"
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          {t("nav.skipToContent")}
        </a>
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f

        <Navbar />

        <main id="main" tabIndex={-1} className="min-h-[calc(100vh-8rem)] flex-1 outline-none">
          <Outlet />
        </main>

        <Footer />

        <ScrollRestoration />
      </div>
    </MotionConfig>
  );
}

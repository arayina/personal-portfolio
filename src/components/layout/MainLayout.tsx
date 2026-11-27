import { Outlet, ScrollRestoration } from "react-router";
import { useTranslation } from "react-i18next";

import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MainLayout() {
  const { t } = useTranslation();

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

      <Footer />

      <ScrollRestoration />
    </div>
  );
}
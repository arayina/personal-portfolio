import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub as Github } from "@icons-pack/react-simple-icons";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  const contacts = [
    {
      key: "email",
      value: "MahdiMousavi40@gmail.com",
      href: "mailto:MahdiMousavi40@gmail.com",
      icon: Mail,
      external: false,
    },
    {
      key: "github",
      value: "github.com/mistrs2p",
      href: "https://github.com/mistrs2p",
      icon: Github,
      external: true,
    },
  ] as const;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[450px] w-[650px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="eyebrow">{t("contact.eyebrow")}</p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {t("contact.title")}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            {t("contact.description")}
          </p>
        </motion.div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.key}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noreferrer" : undefined}
                aria-label={`${t(`contact.${contact.key}`)}: ${contact.value}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="group flex flex-col rounded-3xl border border-border bg-card/80 p-6 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-muted-foreground/60 transition-transform group-hover:-translate-y-0.5 group-hover:text-brand rtl:-scale-x-100"
                  />
                </div>

                <p className="mt-5 text-sm font-semibold text-foreground">
                  {t(`contact.${contact.key}`)}
                </p>
                <p className="mt-1 truncate text-sm text-muted-foreground" dir="ltr">
                  {contact.value}
                </p>

                <span className="mt-5 inline-flex items-center text-sm font-medium text-brand">
                  {t("contact.connect")}
                </span>
              </motion.a>
            );
          })}
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-border bg-muted/40 p-8 text-center">
          <p className="text-sm text-muted-foreground">{t("contact.preferEmail")}</p>
          <a
            href="mailto:MahdiMousavi40@gmail.com"
            className="mt-2 inline-block text-base font-medium text-foreground transition-colors hover:text-brand sm:text-lg"
          >
            MahdiMousavi40@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}

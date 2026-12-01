import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SiGithub as Github } from "@icons-pack/react-simple-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  AmbientAura,
  PageHeader,
  Reveal,
} from "@/components/shared/MotionPrimitives";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { profile } from "@/data/profile";

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const contacts = [
    {
      key: "email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    {
      key: "github",
      value: profile.githubHandle,
      href: profile.github,
      icon: Github,
      external: true,
    },
  ] as const;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* Clipboard access may be restricted; fallback is the mailto link. */
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientAura tone="emerald" />

      <div className="relative mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <PageHeader
          align="center"
          eyebrow={t("contact.eyebrow")}
          title={t("contact.title")}
          description={t("contact.description")}
        />

        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{t("contact.availability")}</span>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <Reveal key={contact.key} delay={index * 0.08}>
                <SpotlightCard className="group h-full p-6 hover:-translate-y-0.5">
                  <a
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={contact.external ? "noreferrer" : undefined}
                    aria-label={`${t(`contact.${contact.key}`)}: ${contact.value}`}
                    className="flex h-full flex-col focus-visible:outline-none"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand">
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
                    <p
                      className="mt-1 truncate font-mono text-xs text-muted-foreground"
                      dir="ltr"
                    >
                      {contact.value}
                    </p>

                    <span className="mt-5 inline-flex items-center text-sm font-medium text-brand">
                      {t("contact.connect")}
                    </span>
                  </a>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.14} className="mx-auto mt-6 max-w-3xl">
          <SpotlightCard className="bg-muted/40 p-7 text-center sm:p-8">
            <p className="text-sm text-muted-foreground">
              {t("contact.preferEmail")}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-base font-medium text-foreground transition-colors hover:text-brand sm:text-lg"
                dir="ltr"
              >
                {profile.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    <span>{t("contact.copied")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t("contact.copyEmail")}</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}

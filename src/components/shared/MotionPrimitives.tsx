import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Smooth viewport-triggered entrance animation using GPU-composited properties only. */
export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AmbientAuraProps {
  tone?: "brand" | "violet" | "emerald";
  withGrid?: boolean;
}

const toneClasses = {
  brand: "bg-brand/12",
  violet: "bg-violet-500/12",
  emerald: "bg-emerald-500/10",
} as const;

/** Shared ambient radial glow and optional architectural grid backdrop. */
export function AmbientAura({ tone = "brand", withGrid = false }: AmbientAuraProps) {
  return (
    <>
      {withGrid && (
        <div
          aria-hidden="true"
          className="bento-grid-backdrop pointer-events-none absolute inset-0 opacity-65"
        />
      )}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-1/2 -top-12 h-[440px] w-[720px] -translate-x-1/2 rounded-full blur-[140px]",
          toneClasses[tone],
        )}
      />
    </>
  );
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  align?: "start" | "center";
  className?: string;
}

/** Consistent editorial page header shared across secondary routes. */
export function PageHeader({
  eyebrow,
  title,
  description,
  aside,
  align = "start",
  className,
}: PageHeaderProps) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
      className={cn(centered && "text-center", className)}
    >
      <p className={cn("eyebrow", centered && "justify-center")}>
        <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
        {eyebrow}
      </p>

      <div
        className={cn(
          "mt-4 flex flex-col gap-4",
          aside && "sm:flex-row sm:items-end sm:justify-between",
        )}
      >
        <h1
          className={cn(
            "text-3xl font-semibold tracking-tight text-foreground sm:text-5xl",
            !centered && "max-w-3xl",
          )}
        >
          {title}
        </h1>
        {aside}
      </div>

      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-5 md:flex-row md:items-end",
        className,
      )}
    >
      <div>
        <p className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

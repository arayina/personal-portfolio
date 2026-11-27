import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

interface ProjectGalleryProps {
    screenshots: {
        src: string;
        title: string;
        description?: string;
    }[];
    gifs: string[];
}

export default function ProjectGallery({ screenshots, gifs }: ProjectGalleryProps) {
    const { t } = useTranslation();
    const hasMedia = screenshots.length > 0 || gifs.length > 0;
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const activeScreenshot = activeIndex !== null ? screenshots[activeIndex] : null;

    useEffect(() => {
        if (activeIndex === null) return;

        const isRtl = document.documentElement.dir === "rtl";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setActiveIndex(null);
            } else if (event.key === "ArrowRight") {
                const step = isRtl ? -1 : 1;
                setActiveIndex((current) =>
                    current === null
                        ? null
                        : (current + step + screenshots.length) % screenshots.length,
                );
            } else if (event.key === "ArrowLeft") {
                const step = isRtl ? 1 : -1;
                setActiveIndex((current) =>
                    current === null
                        ? null
                        : (current + step + screenshots.length) % screenshots.length,
                );
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [activeIndex, screenshots.length]);

    if (!hasMedia) {
        return (
            <div className="rounded-3xl border border-dashed border-border bg-muted/40 p-12 text-center">
                <ImageOff className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
                <p className="mt-4 text-sm text-muted-foreground">
                    {t("projectDetails.gallery.empty")}
                </p>
            </div>
        );
    }

    return (
        <>
            <div className="space-y-10">
                {screenshots.length > 0 && (
                    <div>
                        <div className="mb-5 flex items-end justify-between gap-4">
                            <div>
                                <h3 className="text-xl font-semibold text-foreground">
                                    {t("projectDetails.gallery.title")}
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {t("projectDetails.gallery.description")}
                                </p>
                            </div>
                            <span className="shrink-0 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                                {screenshots.length}{" "}
                                {screenshots.length === 1
                                    ? t("projectDetails.gallery.image")
                                    : t("projectDetails.gallery.images")}
                            </span>
                        </div>

                        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
                            {screenshots.map((screenshot, index) => (
                                <motion.button
                                    key={screenshot.src}
                                    type="button"
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-80px" }}
                                    transition={{ duration: 0.4, delay: Math.min(index, 4) * 0.05 }}
                                    onClick={() => setActiveIndex(index)}
                                    className="group w-full overflow-hidden rounded-3xl border border-border bg-card text-start transition duration-300 hover:border-brand/40 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
                                    aria-label={t("projectDetails.gallery.open", { title: screenshot.title })}
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                                        <img
                                            src={screenshot.src}
                                            alt={screenshot.title}
                                            loading={index === 0 ? "eager" : "lazy"}
                                            decoding="async"
                                            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                                        />
                                        <span className="pointer-events-none absolute bottom-3 start-3 rounded-full border border-white/20 bg-neutral-950/70 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                                            {t("projectDetails.gallery.viewFullSize")}
                                        </span>
                                    </div>

                                    <div className="p-4 sm:p-5">
                                        <h4 className="text-sm font-semibold text-foreground">
                                            {screenshot.title}
                                        </h4>
                                        {screenshot.description && (
                                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                                {screenshot.description}
                                            </p>
                                        )}
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </div>
                )}

                {gifs.length > 0 && (
                    <div>
                        <h3 className="mb-5 text-xl font-semibold text-foreground">
                            {t("projectDetails.gallery.demo")}
                        </h3>
                        <div className="space-y-5">
                            {gifs.map((gif) => (
                                <img
                                    key={gif}
                                    src={gif}
                                    alt="Project demo"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full rounded-2xl border border-border"
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {activeScreenshot && activeIndex !== null && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/92 p-2 backdrop-blur-md sm:p-8"
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeScreenshot.title}
                    onMouseDown={(event) => {
                        if (event.currentTarget === event.target) setActiveIndex(null);
                    }}
                >
                    <div className="relative flex max-h-full w-full max-w-7xl flex-col">
                        <div className="mb-2 flex items-center justify-between gap-3 text-white sm:mb-3">
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">
                                    {activeScreenshot.title}
                                </p>
                                <p className="mt-1 text-xs text-white/60">
                                    {activeIndex + 1} / {screenshots.length}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setActiveIndex(null)}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                                aria-label={t("projectDetails.gallery.close")}
                                autoFocus
                            >
                                <X className="h-5 w-5" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="relative min-h-0 overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl sm:rounded-2xl">
                            <img
                                src={activeScreenshot.src}
                                alt={activeScreenshot.title}
                                decoding="async"
                                className="max-h-[calc(100vh-115px)] w-full object-contain sm:max-h-[calc(100vh-150px)]"
                            />

                            {screenshots.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveIndex(
                                                (activeIndex - 1 + screenshots.length) %
                                                    screenshots.length,
                                            )
                                        }
                                        className="absolute start-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-neutral-950/60 text-white backdrop-blur transition hover:bg-neutral-950/80 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:start-3 sm:h-11 sm:w-11"
                                        aria-label={t("projectDetails.gallery.previous")}
                                    >
                                        <ChevronLeft className="h-6 w-6 rtl:rotate-180" aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveIndex((activeIndex + 1) % screenshots.length)
                                        }
                                        className="absolute end-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-neutral-950/60 text-white backdrop-blur transition hover:bg-neutral-950/80 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:end-3 sm:h-11 sm:w-11"
                                        aria-label={t("projectDetails.gallery.next")}
                                    >
                                        <ChevronRight className="h-6 w-6 rtl:rotate-180" aria-hidden="true" />
                                    </button>
                                </>
                            )}
                        </div>

                        {activeScreenshot.description && (
                            <p className="mt-3 text-center text-sm text-white/65">
                                {activeScreenshot.description}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

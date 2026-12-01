"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { ZoomableImage } from "@/components/lightbox/Lightbox";
import { BrowserFrame, Chip, PhoneFrame, SectionHeader } from "@/components/ui/primitives";
import { ShotPlaceholder } from "@/components/ui/ShotPlaceholder";
import type { GalleryModule } from "@/content/gallery";
import { frameTone } from "@/content/screenshots";
import { cn, pad } from "@/lib/cn";

export function Platform({ modules }: { modules: GalleryModule[] }) {
  const firstWithShots = Math.max(0, modules.findIndex((m) => m.shots.length > 0));
  const [activeIndex, setActiveIndex] = useState(firstWithShots);
  const [shotIndex, setShotIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  const active = modules[activeIndex];
  const featured = active?.shots[shotIndex] ?? active?.shots[0];

  const select = (i: number) => {
    setActiveIndex(i);
    setShotIndex(0);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const forward = e.key === "ArrowDown" || e.key === "ArrowRight";
    const back = e.key === "ArrowUp" || e.key === "ArrowLeft";
    if (!forward && !back) return;
    e.preventDefault();
    const next = (i + (forward ? 1 : -1) + modules.length) % modules.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  if (!active) return null;

  return (
    <section id="platform" aria-labelledby="platform-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          index="05"
          label="Platform"
          titleId="platform-title"
          title="The platform, module by module"
          lead="Real screenshots from the MERKATO build. Select a module to view it, and click any screenshot to enlarge."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <div
              role="tablist"
              aria-label="Platform modules"
              aria-orientation="vertical"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {modules.map((m, i) => {
                const selected = i === activeIndex;
                return (
                  <button
                    key={m.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`${baseId}-tab-${m.id}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={cn(
                      "relative flex shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-full border px-4 py-2 text-left text-[0.8125rem] font-medium transition-colors",
                      "lg:w-full lg:whitespace-normal lg:rounded-xl lg:border-transparent lg:px-4 lg:py-3 lg:text-sm",
                      selected
                        ? "border-ink bg-ink text-paper lg:border-transparent lg:bg-transparent lg:text-ink"
                        : "border-line bg-surface text-muted hover:text-ink lg:bg-transparent",
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="platform-tab"
                        className="absolute inset-0 hidden rounded-xl bg-surface shadow-card ring-1 ring-line lg:block"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      />
                    ) : null}
                    <span className="relative flex items-center gap-3">
                      <span className={cn("hidden font-mono text-[11px] lg:inline", selected ? "text-accent-ink" : "text-faint")}>
                        {pad(i + 1)}
                      </span>
                      {m.title}
                    </span>
                    {m.shots.length === 0 ? (
                      <span className="label-mono relative hidden text-accent-ink lg:inline">Needed</span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${active.id}`}
            className="lg:col-span-8 xl:col-span-9"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${active.id}-${shotIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {featured ? (
                  <figure>
                    <div className="rounded-2xl border border-line bg-paper-deep/70 p-3 sm:p-5">
                      {featured.device === "Mobile" ? (
                        <PhoneFrame>
                          <ZoomableImage shot={featured} sizes="300px" quality={90} />
                        </PhoneFrame>
                      ) : (
                        <BrowserFrame
                          label={`merkato · ${featured.surface.toLowerCase()}`}
                          tone={frameTone(featured)}
                          className="shadow-frame"
                        >
                          <ZoomableImage
                            shot={featured}
                            sizes="(min-width: 1280px) 880px, (min-width: 1024px) 64vw, 100vw"
                            quality={90}
                          />
                        </BrowserFrame>
                      )}
                    </div>
                    <figcaption className="mt-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
                      <div>
                        <h3 className="text-lg font-semibold tracking-[-0.015em]">{active.title}</h3>
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{featured.caption}</p>
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <Chip>{featured.surface}</Chip>
                        <Chip>{featured.device}</Chip>
                      </div>
                    </figcaption>
                  </figure>
                ) : (
                  <div className="rounded-2xl border border-line bg-paper-deep/70 p-3 sm:p-5">
                    <ShotPlaceholder
                      title={active.title}
                      brief={active.request?.brief}
                      device={active.request?.device}
                      className="bg-surface"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {active.shots.length > 1 ? (
              <ul className="mt-5 flex gap-3 overflow-x-auto" aria-label="More screenshots in this module">
                {active.shots.map((s, i) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => setShotIndex(i)}
                      aria-pressed={i === shotIndex}
                      aria-label={`Show: ${s.caption}`}
                      className={cn(
                        "block w-32 overflow-hidden rounded-lg ring-2 transition",
                        i === shotIndex ? "ring-ink" : "ring-transparent opacity-70 hover:opacity-100",
                      )}
                    >
                      <Image src={s.image} alt="" sizes="128px" className="h-auto w-full" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { galleryModules } from "@/content/gallery";
import type { Screenshot } from "@/content/screenshots";
import { useDialog } from "@/components/ui/useDialog";
import { cn, pad } from "@/lib/cn";

type LightboxItem = Screenshot & { module: string };

const LightboxContext = createContext<{ open: (id: string) => void } | null>(null);

/** Every gallery screenshot, in gallery order, so the lightbox can step through them. */
const items: LightboxItem[] = galleryModules.flatMap((m) => m.shots.map((s) => ({ ...s, module: m.title })));

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback((id: string) => {
    const i = items.findIndex((item) => item.id === id);
    if (i >= 0) setIndex(i);
  }, []);
  const close = useCallback(() => setIndex(null), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {index !== null ? <LightboxDialog index={index} setIndex={setIndex} onClose={close} /> : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}

function LightboxDialog({
  index,
  setIndex,
  onClose,
}: {
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const item = items[index];
  const many = items.length > 1;
  const go = useCallback(
    (delta: number) => setIndex((index + delta + items.length) % items.length),
    [index, setIndex],
  );

  useDialog(true, onClose, ref);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot: ${item.module}`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#0b0c0e]/95 text-white backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="label-mono shrink-0 text-white/45">
            {pad(index + 1)} / {pad(items.length)}
          </span>
          <span className="truncate text-sm font-medium text-white/90">{item.module}</span>
        </div>
        <button
          type="button"
          data-autofocus
          onClick={onClose}
          className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          aria-label="Close preview"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 md:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id}
            className="flex max-h-full max-w-full items-center justify-center"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            drag={many ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <Image
              src={item.image}
              alt={item.alt}
              sizes="(min-width: 1536px) 1440px, 96vw"
              quality={90}
              draggable={false}
              className="h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full select-none rounded-lg object-contain shadow-2xl"
            />
          </motion.div>
        </AnimatePresence>

        {many ? (
          <>
            <NavButton side="left" onClick={() => go(-1)} />
            <NavButton side="right" onClick={() => go(1)} />
          </>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 px-4 pb-5 pt-3 md:flex-row md:items-center md:justify-between md:px-6">
        <p className="max-w-3xl text-sm leading-relaxed text-white/80">{item.caption}</p>
        <p className="label-mono shrink-0 text-white/45">
          {item.surface} · {item.device}
        </p>
      </div>
    </motion.div>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous screenshot" : "Next screenshot"}
      className={cn(
        "absolute top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 md:grid",
        side === "left" ? "left-4" : "right-4",
      )}
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used inside <LightboxProvider>");
  return ctx;
}

/** A screenshot that opens the lightbox. `openId` lets a cropped detail open its full screenshot. */
export function ZoomableImage({
  shot,
  openId,
  sizes,
  quality,
  preload,
  className,
  imageClassName,
}: {
  shot: Screenshot;
  openId?: string;
  sizes: string;
  quality?: number;
  preload?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  const { open } = useLightbox();
  return (
    <button
      type="button"
      onClick={() => open(openId ?? shot.id)}
      className={cn("group/zoom relative block w-full cursor-zoom-in overflow-hidden text-left", className)}
      aria-label={`Enlarge screenshot: ${shot.caption}`}
    >
      <Image
        src={shot.image}
        alt={shot.alt}
        sizes={sizes}
        quality={quality}
        preload={preload}
        className={cn(
          "block h-auto w-full transition-transform duration-700 ease-out-soft group-hover/zoom:scale-[1.012]",
          imageClassName,
        )}
      />
      <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-200 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100">
        <Maximize2 className="size-3" aria-hidden />
        Enlarge
      </span>
    </button>
  );
}

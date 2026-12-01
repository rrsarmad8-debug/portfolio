import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ---------------------------------------------------------------
   Small presentational building blocks shared across sections.
---------------------------------------------------------------- */

export function SectionHeader({
  index,
  label,
  title,
  titleId,
  lead,
  tone = "light",
}: {
  index: string;
  label: string;
  title: ReactNode;
  titleId: string;
  lead?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-7">
        <p className={cn("label-mono flex items-center gap-3", dark ? "text-night-muted" : "text-muted")}>
          <span className={dark ? "text-accent" : "text-accent-ink"}>{index}</span>
          <span aria-hidden className="h-px w-8 bg-current opacity-40" />
          {label}
        </p>
        <h2
          id={titleId}
          className="mt-5 text-[clamp(2rem,1.35rem+2.1vw,3.1rem)] font-semibold leading-[1.04] tracking-[-0.033em]"
        >
          {title}
        </h2>
      </div>
      {lead ? (
        <p
          className={cn(
            "max-w-xl text-[1.0625rem] leading-relaxed lg:col-span-5 lg:pb-1.5",
            dark ? "text-night-muted" : "text-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function StatusDot({ tone, className }: { tone: "done" | "live"; className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-flex size-2 shrink-0", className)}>
      {tone === "live" ? <span className="animate-status-pulse absolute inset-0 rounded-full bg-live-dot" /> : null}
      <span className={cn("relative inline-flex size-2 rounded-full", tone === "done" ? "bg-done-dot" : "bg-live-dot")} />
    </span>
  );
}

export function StatusPill({ tone, children }: { tone: "done" | "live"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium",
        tone === "done" ? "bg-done-soft text-done" : "bg-live-soft text-live",
      )}
    >
      <StatusDot tone={tone} />
      {children}
    </span>
  );
}

export function Chip({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        tone === "light" ? "border-line bg-surface text-ink-soft" : "border-night-line bg-night-raised text-white/80",
      )}
    >
      {children}
    </span>
  );
}

/** Neutral browser chrome around a desktop screenshot. Shows a surface label, never a real URL. */
export function BrowserFrame({
  label,
  tone = "dark",
  className,
  children,
}: {
  label: string;
  tone?: "dark" | "light";
  className?: string;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[12px] ring-1",
        dark ? "bg-[#141518] ring-black/50" : "bg-white ring-black/10",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-7 items-center gap-3 border-b px-3",
          dark ? "border-white/[0.06] bg-[#1c1d21]" : "border-black/[0.06] bg-[#efeee9]",
        )}
      >
        <span aria-hidden className="flex w-10 shrink-0 gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("size-2 rounded-full", dark ? "bg-white/15" : "bg-black/15")} />
          ))}
        </span>
        <span
          className={cn(
            "mx-auto truncate rounded-md px-2.5 py-0.5 font-mono text-[10px] tracking-wide",
            dark ? "bg-white/[0.06] text-white/55" : "bg-black/[0.05] text-black/55",
          )}
        >
          {label}
        </span>
        <span aria-hidden className="w-10 shrink-0" />
      </div>
      {children}
    </div>
  );
}

/** Simple phone outline for mobile screenshots. */
export function PhoneFrame({
  className,
  size = "md",
  children,
}: {
  className?: string;
  size?: "sm" | "md";
  children: ReactNode;
}) {
  const small = size === "sm";
  return (
    <div
      className={cn(
        "w-full bg-ink shadow-frame ring-1 ring-black/40",
        small ? "rounded-[1.4rem] p-[5px]" : "mx-auto max-w-[300px] rounded-[2.2rem] p-2",
        className,
      )}
    >
      <div className={cn("overflow-hidden bg-black", small ? "rounded-[1.05rem]" : "rounded-[1.75rem]")}>{children}</div>
    </div>
  );
}

export function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

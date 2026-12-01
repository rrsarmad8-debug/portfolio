import { ImagePlus } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Clearly identifiable stand-in for a screenshot that has not been supplied yet.
 * Only rendered while site.showPlaceholders is true.
 */
export function ShotPlaceholder({
  title,
  brief,
  device,
  className,
  ratio = 1900 / 860,
}: {
  title: string;
  brief?: string;
  device?: string;
  className?: string;
  ratio?: number;
}) {
  return (
    <div
      className={cn(
        "flex min-h-48 w-full min-w-0 flex-col items-center justify-center gap-2.5 rounded-[12px] border border-dashed border-line-strong p-6 text-center",
        "bg-[repeating-linear-gradient(135deg,transparent_0_11px,rgb(17_18_20/0.03)_11px_12px)]",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      <span className="label-mono inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-accent-ink">
        <ImagePlus aria-hidden className="size-3" />
        Screenshot needed
      </span>
      <p className="text-sm font-semibold text-ink">{title}</p>
      {brief ? <p className="max-w-sm text-xs leading-relaxed text-muted">{brief}</p> : null}
      {device ? <p className="label-mono text-faint">{device} view</p> : null}
    </div>
  );
}

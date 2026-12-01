"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
        } catch {
          // Clipboard unavailable (e.g. insecure context): fall back to the mail link.
          window.location.href = `mailto:${value}`;
        }
      }}
      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-night-line px-2.5 text-xs sm:px-3 font-medium text-night-muted transition-colors hover:border-white/40 hover:text-white"
      aria-label={label}
    >
      {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      <span aria-live="polite" className="sr-only sm:not-sr-only">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}

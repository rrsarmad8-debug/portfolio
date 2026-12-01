import { Check } from "lucide-react";

import { SectionHeader, StatusDot } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { deliveryStatement, phases } from "@/content/delivery";
import { project } from "@/content/site";
import { cn, pad } from "@/lib/cn";

export function Delivery({ index }: { index: string }) {
  const doneCount = phases.filter((p) => p.state === "done").length;
  const half = 50 / phases.length; // the track runs from the centre of the first node to the centre of the last
  const doneWidth = (Math.max(doneCount - 1, 0) / phases.length) * 100;

  return (
    <section id="delivery" aria-labelledby="delivery-title" className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          index={index}
          label="Delivery"
          titleId="delivery-title"
          title="Where the project stands"
          lead={deliveryStatement}
        />

        <Reveal>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            <StatusCard label="Development" title="Completed" tone="done">
              The build phase is complete and the work has moved into acceptance testing.
            </StatusCard>
            <StatusCard label="User acceptance testing" title="Ongoing" tone="live">
              Stakeholders are testing and validating the platform. UAT has not been signed off yet.
            </StatusCard>
            <StatusCard label="Timeline" title={project.timeline.short}>
              Started {project.timeline.start}. Status shown as of {project.timeline.end}.
            </StatusCard>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-4 rounded-2xl border border-line bg-surface p-6 shadow-card md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="label-mono whitespace-nowrap text-muted">{project.timeline.start}</p>
              <p className="label-mono flex items-center gap-2 whitespace-nowrap text-live">
                <StatusDot tone="live" />
                {project.timeline.end} · current
              </p>
            </div>

            {/* Desktop: horizontal track */}
            <ol className="relative mt-8 hidden md:grid" style={{ gridTemplateColumns: `repeat(${phases.length}, minmax(0, 1fr))` }}>
              <span
                aria-hidden
                className="absolute top-[13px] h-px bg-line-strong"
                style={{ left: `${half}%`, right: `${half}%` }}
              />
              <span
                aria-hidden
                className="absolute top-[13px] h-0.5 -translate-y-px bg-done-dot"
                style={{ left: `${half}%`, width: `${doneWidth}%` }}
              />
              {phases.map((phase, i) => (
                <li key={phase.title} className="relative flex flex-col items-center px-2 text-center">
                  <PhaseNode state={phase.state} />
                  <span className="mt-4 font-mono text-[11px] text-faint">{pad(i + 1)}</span>
                  <span
                    className={cn(
                      "mt-1 text-[0.8125rem] font-medium leading-snug",
                      phase.state === "current" ? "text-live" : "text-ink-soft",
                    )}
                  >
                    {phase.title}
                  </span>
                </li>
              ))}
            </ol>

            {/* Mobile: vertical track */}
            <ol className="relative mt-6 space-y-5 md:hidden">
              <span aria-hidden className="absolute bottom-3 left-[13px] top-3 w-px bg-line-strong" />
              {phases.map((phase, i) => (
                <li key={phase.title} className="relative flex items-center gap-4">
                  <PhaseNode state={phase.state} />
                  <span className="font-mono text-[11px] text-faint">{pad(i + 1)}</span>
                  <span className={cn("text-sm font-medium", phase.state === "current" ? "text-live" : "text-ink-soft")}>
                    {phase.title}
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-muted">
              Phases are shown in sequence and are approximate. Specific milestone dates are not shown.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatusCard({
  label,
  title,
  tone,
  children,
}: {
  label: string;
  title: string;
  tone?: "done" | "live";
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
      <p className="label-mono text-faint">{label}</p>
      <p
        className={cn(
          "mt-2 flex items-center gap-2.5 text-2xl font-semibold tracking-[-0.025em]",
          tone === "done" && "text-done",
          tone === "live" && "text-live",
        )}
      >
        {tone ? <StatusDot tone={tone} className="size-2.5 [&>span]:size-2.5" /> : null}
        {title}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

function PhaseNode({ state }: { state: "done" | "current" }) {
  if (state === "done") {
    return (
      <span className="relative z-10 grid size-[27px] shrink-0 place-items-center rounded-full bg-done-dot text-white ring-4 ring-surface">
        <Check className="size-3.5" strokeWidth={3} aria-hidden />
        <span className="sr-only">Completed</span>
      </span>
    );
  }
  return (
    <span className="relative z-10 grid size-[27px] shrink-0 place-items-center rounded-full border-2 border-live-dot bg-live-soft ring-4 ring-surface">
      <StatusDot tone="live" />
      <span className="sr-only">In progress</span>
    </span>
  );
}

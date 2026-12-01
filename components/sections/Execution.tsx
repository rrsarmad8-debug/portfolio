import { ChevronDown, ChevronRight, RefreshCw } from "lucide-react";
import { Fragment } from "react";

import { SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { executionStages, type ExecutionStage } from "@/content/execution";
import { cn } from "@/lib/cn";

export function Execution() {
  return (
    <section id="execution" aria-labelledby="execution-title" className="bg-night py-20 text-white md:py-28">
      <div className="container-page">
        <SectionHeader
          tone="dark"
          index="04"
          label="Execution"
          titleId="execution-title"
          title="How I contributed to delivery"
          lead="Eight activities from capturing requirements to supporting acceptance testing. Steps 03 to 06 repeated as features were delivered, reviewed and refined."
        />

        <Reveal>
          <div className="mt-14 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,2fr)_auto_minmax(0,1fr)] lg:gap-3">
            {executionStages.map((stage, i) => (
              <Fragment key={stage.id}>
                {i > 0 ? <StageArrow /> : null}
                <Stage stage={stage} />
              </Fragment>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StageArrow() {
  return (
    <div aria-hidden className="flex items-center justify-center text-night-muted">
      <ChevronDown className="size-4 lg:hidden" />
      <ChevronRight className="hidden size-4 lg:block" />
    </div>
  );
}

function Stage({ stage }: { stage: ExecutionStage }) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl p-2.5",
        stage.iterative ? "border border-dashed border-white/20 bg-white/[0.02]" : "border border-transparent",
      )}
    >
      <div className="flex items-center justify-between gap-3 px-2 pb-3 pt-1.5">
        <p className="label-mono text-night-muted">{stage.label}</p>
        {stage.iterative ? (
          <p className="label-mono flex items-center gap-1.5 text-accent">
            <RefreshCw className="size-3" aria-hidden />
            Repeating cycle
          </p>
        ) : null}
      </div>
      <ol className={cn("grid flex-1 auto-rows-fr gap-2.5", stage.iterative && "sm:grid-cols-2")}>
        {stage.steps.map((step) => (
          <li
            key={step.number}
            className={cn(
              "flex flex-col rounded-xl border bg-night-raised p-5",
              step.inProgress ? "border-live-dot/40" : "border-night-line",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-night-muted">{step.number}</span>
              {step.inProgress ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-live-dot/15 px-2 py-0.5 text-[11px] font-medium text-[#8fb4ff]">
                  <span className="relative inline-flex size-1.5">
                    <span className="animate-status-pulse absolute inset-0 rounded-full bg-live-dot" />
                    <span className="relative size-1.5 rounded-full bg-live-dot" />
                  </span>
                  In progress
                </span>
              ) : null}
            </div>
            <h3 className="mt-4 text-[0.9375rem] font-semibold tracking-[-0.01em] text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-night-muted">{step.involvement}</p>
          </li>
        ))}
      </ol>
      {stage.note ? <p className="px-2 pb-1 pt-3 text-xs text-night-muted">{stage.note}</p> : null}
    </div>
  );
}

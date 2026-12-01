import { FileText, ListChecks, ScanSearch, Users, Workflow } from "lucide-react";

import { SectionHeader, StatusDot } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ownership, responsibilities, roleStatement } from "@/content/role";
import { project, site, tools } from "@/content/site";
import { cn, pad } from "@/lib/cn";
import { keepHyphenated } from "@/lib/text";

const icons: Record<string, typeof FileText> = {
  requirements: FileText,
  coordination: Workflow,
  qa: ScanSearch,
  stakeholders: Users,
  uat: ListChecks,
};

export function Role() {
  return (
    <section id="role" aria-labelledby="role-title" className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          index="03"
          label="My role"
          titleId="role-title"
          title="Associate Project Manager, reporting to the Project Manager"
          lead={roleStatement}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-card lg:sticky lg:top-24 lg:h-auto">
              <p className="label-mono text-muted">Reporting line</p>
              <ReportingLine />
              <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-muted">
                I worked between project stakeholders and the development team, reporting to the {site.reportsTo}.
              </p>
              <div className="mt-5 border-t border-line pt-5">
                <p className="label-mono text-faint">Tools</p>
                <ul className="mt-3 space-y-2">
                  {tools.map((tool) => (
                    <li key={tool.name} className="text-sm">
                      <span className="font-semibold">{tool.name}</span>
                      <span className="text-muted">: {tool.use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.05}>
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
              <div className="flex items-center justify-between border-b border-line px-5 py-3 md:px-6">
                <p className="label-mono text-muted">Responsibility areas</p>
                <p className="label-mono text-faint">{pad(responsibilities.length)} areas</p>
              </div>
              <ol className="divide-y divide-line">
                {responsibilities.map((r, i) => {
                  const Icon = icons[r.id] ?? FileText;
                  return (
                    <li key={r.id} className="grid grid-cols-1 gap-4 px-5 py-6 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-8 md:px-6">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent-ink">
                            <Icon className="size-4" aria-hidden />
                          </span>
                          <span className="font-mono text-[11px] text-faint">{pad(i + 1)}</span>
                        </div>
                        <h3 className="mt-3 text-base font-semibold tracking-[-0.01em]">{r.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{r.summary}</p>
                      </div>
                      <ul className="space-y-2.5 self-center text-[0.9375rem] leading-relaxed text-ink-soft">
                        {r.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-line-strong" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-14">
            <p className="label-mono text-muted">Who did what</p>
            <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
              {ownership.map((o) => (
                <div key={o.id} className={cn("p-6", o.tone === "self" ? "bg-ink text-paper" : "bg-surface")}>
                  <p className={cn("label-mono", o.tone === "self" ? "text-accent" : "text-faint")}>{o.label}</p>
                  <h3 className="mt-3 text-base font-semibold tracking-[-0.01em]">{o.who}</h3>
                  <p className={cn("mt-2 text-sm leading-relaxed", o.tone === "self" ? "text-white/75" : "text-muted")}>
                    {o.text}
                  </p>
                  {o.tone === "status" ? (
                    <div className="mt-4 space-y-1.5 text-[0.8125rem] font-semibold">
                      <span className="flex items-center gap-2 text-done">
                        <StatusDot tone="done" />
                        {project.status.development}
                      </span>
                      <span className="flex items-center gap-2 text-live">
                        <StatusDot tone="live" />
                        {project.status.uat}
                      </span>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ReportingLine() {
  return (
    <div className="mt-6 flex flex-col items-center text-center">
      <Node title="Project Manager" sub="Overall project responsibility" tag="Reported to" />
      <span aria-hidden className="h-7 w-px bg-line-strong" />
      <Node title={site.role} sub={site.name} highlight />
      <span aria-hidden className="relative h-7 w-[calc(50%+0.375rem)]">
        <span className="absolute left-1/2 top-0 h-3.5 w-px bg-line-strong" />
        <span className="absolute inset-x-0 top-3.5 h-px bg-line-strong" />
        <span className="absolute left-0 top-3.5 h-3.5 w-px bg-line-strong" />
        <span className="absolute right-0 top-3.5 h-3.5 w-px bg-line-strong" />
      </span>
      <div className="grid w-full grid-cols-2 gap-3">
        <Node title="Stakeholders" sub="Meetings, demos, feedback" small />
        <Node title="Development team" sub="Tasks, follow-ups, issues" small />
      </div>
    </div>
  );
}

function Node({
  title,
  sub,
  tag,
  highlight,
  small,
}: {
  title: string;
  sub: string;
  tag?: string;
  highlight?: boolean;
  small?: boolean;
}) {
  return (
    <div
      className={cn(
        "w-full rounded-xl border px-4",
        small ? "py-3" : "py-3.5",
        highlight ? "border-ink bg-ink text-paper shadow-lift" : "border-line bg-paper",
      )}
    >
      {tag ? <p className="label-mono mb-1 text-faint">{tag}</p> : null}
      <p className={cn("font-semibold leading-snug", small ? "text-[0.8125rem]" : "text-sm")}>{title}</p>
      <p className={cn("mt-0.5 text-xs leading-snug", highlight ? "text-white/65" : "text-muted")}>{keepHyphenated(sub)}</p>
    </div>
  );
}

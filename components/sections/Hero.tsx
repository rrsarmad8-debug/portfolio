import { ArrowDown } from "lucide-react";

import { ZoomableImage } from "@/components/lightbox/Lightbox";
import { BrowserFrame, PhoneFrame, StatusDot } from "@/components/ui/primitives";
import { screenshots } from "@/content/screenshots";
import { project, responsibilityAreas, site, tools } from "@/content/site";
import { keepHyphenated } from "@/lib/text";

export function Hero({ evidenceHref }: { evidenceHref: string }) {
  return (
    <section id="overview" aria-labelledby="overview-title" className="relative overflow-x-clip pb-16 pt-10 md:pt-14 lg:pb-20 lg:pt-12">
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="label-mono flex items-center gap-2.5 text-muted">
              <span aria-hidden className="size-1.5 rounded-[2px] bg-accent" />
              {project.eyebrow}
            </p>

            <h1
              id="overview-title"
              className="mt-6 text-[clamp(2.3rem,1.15rem+3vw,3.55rem)] font-semibold leading-[1.03] tracking-[-0.037em]"
            >
              {keepHyphenated(project.title)}
            </h1>

            <div className="mt-7 flex gap-3.5">
              <span aria-hidden className="w-px shrink-0 self-stretch bg-accent" />
              <p className="text-[0.9375rem] leading-snug">
                <span className="block font-semibold">{site.name}</span>
                <span className="block">
                  {site.role} <span className="text-muted">· Reporting to the {site.reportsTo}</span>
                </span>
              </p>
            </div>

            {/* Compact status for screens where the project record starts below the fold. */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] font-medium [@media(min-width:1024px)_and_(min-height:880px)]:hidden">
              <li className="text-ink-soft">{project.timeline.short}</li>
              <li className="flex items-center gap-2 text-done">
                <StatusDot tone="done" />
                {project.status.development}
              </li>
              <li className="flex items-center gap-2 text-live">
                <StatusDot tone="live" />
                {project.status.uat}
              </li>
            </ul>

            <p className="mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-muted">{keepHyphenated(project.summary)}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={evidenceHref}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-ink-soft"
              >
                View project evidence
                <ArrowDown className="size-4" aria-hidden />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center rounded-full border border-line-strong bg-surface px-5 text-sm font-medium transition-colors hover:border-ink"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
        </div>

        <ProjectRecord />
      </div>
    </section>
  );
}

/**
 * Layered composition of three real captures: admin panel (back), customer
 * website on desktop (front) and the same website at phone width (detail).
 */
function HeroVisual() {
  return (
    <div className="relative pb-14 sm:pb-10 lg:pb-[9%] lg:pt-[12%]">
      <div className="absolute left-[7%] top-0 hidden w-[72%] lg:block">
        <BrowserFrame tone="light" label="merkato · admin panel" className="shadow-card">
          <ZoomableImage shot={screenshots.adminDashboard} sizes="440px" />
        </BrowserFrame>
      </div>

      <div className="relative z-10 lg:w-[106%]">
        <BrowserFrame label="merkato · customer website" className="shadow-frame">
          <ZoomableImage shot={screenshots.homeDesktop} sizes="(min-width: 1024px) 680px, 100vw" quality={90} preload />
        </BrowserFrame>
      </div>

      <figure className="absolute bottom-0 right-3 z-20 w-[26%] max-w-[158px] sm:right-6 lg:-right-[3%] lg:w-[24%]">
        <PhoneFrame size="sm">
          <ZoomableImage shot={screenshots.homeMobile} sizes="160px" quality={90} />
        </PhoneFrame>
        <figcaption className="label-mono mt-2.5 hidden justify-end whitespace-nowrap text-faint sm:flex">Mobile web</figcaption>
      </figure>
    </div>
  );
}

/** The 10-second scan: every key fact in one structured record. */
function ProjectRecord() {
  const facts: { label: string; value: string; sub?: string }[] = [
    { label: "Role", value: site.role },
    { label: "Reports to", value: site.reportsTo },
    { label: "Project type", value: project.type },
    { label: "Product", value: project.name, sub: project.product },
    { label: "Timeline", value: project.timeline.short, sub: `${project.timeline.start} to ${project.timeline.end}` },
  ];

  return (
    <div className="mt-14 overflow-hidden rounded-2xl border border-line bg-surface shadow-card lg:mt-12">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 md:px-6">
        <p className="label-mono text-muted">Project record</p>
        <p className="label-mono hidden text-faint sm:block">Case study · {project.name}</p>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 xl:grid-cols-6">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-surface px-5 py-4 md:px-6">
            <dt className="label-mono text-faint">{fact.label}</dt>
            <dd className="mt-1.5 text-[0.9375rem] font-semibold leading-snug">
              {fact.value}
              {fact.sub ? (
                <span className="mt-0.5 block text-[0.8125rem] font-normal text-muted">{keepHyphenated(fact.sub)}</span>
              ) : null}
            </dd>
          </div>
        ))}
        <div className="bg-surface px-5 py-4 md:px-6">
          <dt className="label-mono text-faint">Status</dt>
          <dd className="mt-1.5 space-y-1 text-[0.875rem] font-semibold leading-snug">
            <span className="flex items-center gap-2 text-done">
              <StatusDot tone="done" />
              {project.status.development}
            </span>
            <span className="flex items-center gap-2 text-live">
              <StatusDot tone="live" />
              {project.status.uat}
            </span>
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-3 border-t border-line px-5 py-4 md:flex-row md:items-center md:gap-6 md:px-6">
        <p className="label-mono shrink-0 text-faint md:w-[10.5rem]">Responsibility areas</p>
        <ul className="flex flex-wrap gap-2">
          {responsibilityAreas.map((area) => (
            <li key={area} className="rounded-full border border-line bg-paper px-3 py-1 text-[0.8125rem] font-medium text-ink-soft">
              {area}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-2 border-t border-line px-5 py-3.5 md:flex-row md:items-center md:gap-6 md:px-6">
        <p className="label-mono shrink-0 text-faint md:w-[10.5rem]">Tools</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem]">
          {tools.map((tool) => (
            <li key={tool.name}>
              <span className="font-semibold">{tool.name}</span>
              <span className="text-muted"> · {tool.use}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

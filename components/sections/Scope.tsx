import { Globe, LayoutDashboard, MonitorSmartphone, ShieldCheck, Smartphone } from "lucide-react";

import { ZoomableImage } from "@/components/lightbox/Lightbox";
import { BrowserFrame, SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ShotPlaceholder } from "@/components/ui/ShotPlaceholder";
import { crossCutting, moduleGroups, surfaces, type ModuleGroup, type SurfaceItem } from "@/content/scope";
import { frameTone, screenshots } from "@/content/screenshots";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const surfaceIcons: Record<SurfaceItem["id"], typeof Globe> = {
  web: Globe,
  seller: LayoutDashboard,
  admin: ShieldCheck,
  mobile: Smartphone,
};

/** Bento placement per group (desktop). */
const groupLayout: Record<string, string> = {
  marketplace: "lg:col-span-7",
  engagement: "lg:col-span-5",
  "seller-ops": "lg:col-span-4",
  commerce: "lg:col-span-4",
  admin: "lg:col-span-4",
};

export function Scope() {
  return (
    <section id="scope" aria-labelledby="scope-title" className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          index="02"
          label="Project scope"
          titleId="scope-title"
          title="One marketplace, four product surfaces"
          lead="MERKATO brings independent sellers and buyers together in one marketplace, with a seller dashboard for store operations and an admin panel for platform oversight."
        />

        <Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {surfaces.map((s) => {
              const Icon = surfaceIcons[s.id];
              return (
                <li key={s.id} className="bg-surface p-5 md:p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-lg border border-line bg-paper text-ink-soft">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="label-mono text-faint">{s.audience}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.description}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {moduleGroups.map((group, i) => (
            <Reveal key={group.id} className={cn("flex", groupLayout[group.id])} delay={Math.min(i, 2) * 0.05}>
              <GroupCard group={group} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:gap-5 md:px-6">
            <span className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-paper text-ink-soft">
                <MonitorSmartphone className="size-4" aria-hidden />
              </span>
              <span className="label-mono text-faint">Across all surfaces</span>
            </span>
            <p className="text-sm">
              <span className="font-semibold">{crossCutting.name}.</span>{" "}
              <span className="text-muted">{crossCutting.description}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GroupCard({ group }: { group: ModuleGroup }) {
  const isReels = group.shot?.id === screenshots.reelsCard.id;
  const showPlaceholder = !group.shot && group.shotRequest && site.showPlaceholders;
  // Cards sharing the three-column row get equal media height so their titles line up.
  const compact = groupLayout[group.id] === "lg:col-span-4";

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      {group.shot ? (
        isReels ? (
          <div className="flex items-center justify-center bg-night px-6 py-7">
            <div className="w-[46%] max-w-[176px] overflow-hidden rounded-[14px] ring-1 ring-white/10">
              <ZoomableImage shot={group.shot} openId={screenshots.reelsPlayer.id} sizes="180px" />
            </div>
          </div>
        ) : (
          <div className={cn("flex items-center bg-paper-deep/70 p-4 md:p-5", compact && "lg:min-h-[14rem]")}>
            <BrowserFrame
              label={`merkato · ${group.shot.surface.toLowerCase()}`}
              tone={frameTone(group.shot)}
              className="w-full shadow-card"
            >
              <ZoomableImage
                shot={group.shot}
                sizes={group.id === "marketplace" ? "(min-width: 1024px) 660px, 100vw" : "(min-width: 1024px) 380px, 100vw"}
              />
            </BrowserFrame>
          </div>
        )
      ) : showPlaceholder ? (
        <div className={cn("bg-paper-deep/70 p-4 md:p-5", compact && "lg:min-h-[14rem]")}>
          <ShotPlaceholder title={group.shotRequest!} device="Desktop" ratio={1.9} />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-6 place-items-center rounded-md bg-ink font-mono text-[11px] font-medium text-paper">
            {group.index}
          </span>
          <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em]">{group.title}</h3>
        </div>
        <p className="mt-2 text-sm text-muted">{group.description}</p>
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {group.modules.map((m) => (
            <li key={m.name} className="py-3">
              <p className="text-[0.9375rem] font-medium">{m.name}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{m.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

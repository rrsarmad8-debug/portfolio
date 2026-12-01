"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Download, Eye, FileClock, X } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";

import { SectionHeader } from "@/components/ui/primitives";
import { useDialog } from "@/components/ui/useDialog";
import { docCategories, formatLabel, type DocCategoryId, type ProjectDocument } from "@/content/documents";
import { cn } from "@/lib/cn";

export function Documents({ docs, index }: { docs: ProjectDocument[]; index: string }) {
  const [filter, setFilter] = useState<DocCategoryId | "all">("all");
  const [viewing, setViewing] = useState<ProjectDocument | null>(null);
  const close = useCallback(() => setViewing(null), []);

  const categories = useMemo(
    () =>
      docCategories
        .map((c) => ({ ...c, count: docs.filter((d) => d.category === c.id).length }))
        .filter((c) => c.count > 0),
    [docs],
  );
  const visible = filter === "all" ? docs : docs.filter((d) => d.category === filter);
  const usedProvenance = new Set(docs.filter((d) => !d.placeholder).map((d) => d.provenance));

  return (
    <section id="documents" aria-labelledby="documents-title" className="border-t border-line bg-paper-deep/45 py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          index={index}
          label="Documentation"
          titleId="documents-title"
          title="Project documentation library"
          lead="Real artefacts from the project: the charter, the deliverables matrix, and the user stories and bug reports I wrote in Teamwork. Confidential details are redacted."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-3">
            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
              <FilterButton label="All documents" count={docs.length} active={filter === "all"} onClick={() => setFilter("all")} />
              {categories.map((c) => (
                <FilterButton
                  key={c.id}
                  label={c.title}
                  count={c.count}
                  active={filter === c.id}
                  onClick={() => setFilter(c.id)}
                />
              ))}
            </div>

            <div className="mt-6 hidden rounded-xl border border-line bg-surface p-4 lg:block">
              <p className="label-mono text-faint">Labels</p>
              <dl className="mt-3 space-y-3 text-xs leading-relaxed text-muted">
                {usedProvenance.has("original") ? (
                  <div>
                    <dt>
                      <ProvenanceBadge provenance="original" />
                    </dt>
                    <dd className="mt-1.5">A real project document, with confidential details removed.</dd>
                  </div>
                ) : null}
                {usedProvenance.has("sample") ? (
                  <div>
                    <dt>
                      <ProvenanceBadge provenance="sample" />
                    </dt>
                    <dd className="mt-1.5">Recreated to illustrate the format. Not an original record.</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </aside>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
            {visible.map((doc) => (
              <li key={doc.id} className="flex">
                <DocCard doc={doc} onPreview={() => setViewing(doc)} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AnimatePresence>{viewing ? <DocViewer doc={viewing} onClose={close} /> : null}</AnimatePresence>
    </section>
  );
}

function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-full border px-4 py-2 text-[0.8125rem] font-medium transition-colors",
        "lg:w-full lg:rounded-xl lg:px-4 lg:py-2.5 lg:text-sm",
        active
          ? "border-ink bg-ink text-paper lg:border-line lg:bg-surface lg:text-ink lg:shadow-card"
          : "border-line bg-surface text-muted hover:text-ink lg:border-transparent lg:bg-transparent",
      )}
    >
      {label}
      <span className={cn("font-mono text-[11px]", active ? "text-current opacity-70" : "text-faint")}>{count}</span>
    </button>
  );
}

function ProvenanceBadge({ provenance, placeholder }: { provenance: ProjectDocument["provenance"]; placeholder?: boolean }) {
  if (placeholder) {
    return (
      <span className="label-mono inline-flex items-center gap-1.5 rounded-md border border-dashed border-accent/60 bg-accent-soft px-2 py-0.5 text-accent-ink">
        <FileClock className="size-3" aria-hidden />
        Awaiting file
      </span>
    );
  }
  return provenance === "original" ? (
    <span className="label-mono inline-flex rounded-md border border-line-strong bg-surface px-2 py-0.5 text-ink-soft">
      Original · Redacted
    </span>
  ) : (
    <span className="label-mono inline-flex rounded-md bg-accent-soft px-2 py-0.5 text-accent-ink">Sample · Illustrative</span>
  );
}

function DocCard({ doc, onPreview }: { doc: ProjectDocument; onPreview: () => void }) {
  const category = docCategories.find((c) => c.id === doc.category);
  const cover = doc.pages?.[0];
  const landscape = !!cover && cover.width > cover.height;
  const canPreview = !doc.placeholder && (doc.pages?.length ?? 0) > 0;

  return (
    <article
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-2xl border bg-surface shadow-card transition-shadow duration-300",
        doc.placeholder ? "border-dashed border-line-strong" : "border-line hover:shadow-lift",
      )}
    >
      <div
        className={cn(
          "relative flex aspect-[4/3] justify-center overflow-hidden bg-paper-deep/70",
          landscape ? "items-center px-4 pt-6" : "items-end px-8 pt-8",
        )}
      >
        {cover ? (
          <button
            type="button"
            onClick={onPreview}
            className="w-full cursor-zoom-in"
            aria-label={`Preview ${doc.title}`}
          >
            <Image
              src={cover.src}
              width={cover.width}
              height={cover.height}
              alt=""
              sizes="280px"
              className={cn(
                "h-auto w-full shadow-lift ring-1 ring-black/5",
                landscape ? "rounded-md" : "rounded-t-md",
              )}
            />
          </button>
        ) : (
          <div aria-hidden className="h-full w-full rounded-t-md border border-b-0 border-dashed border-line-strong bg-surface/70 p-5">
            <div className="h-2 w-1/2 rounded bg-line" />
            <div className="mt-4 space-y-2">
              {[100, 92, 96, 70, 88, 60].map((w, i) => (
                <div key={i} className="h-1.5 rounded bg-line/80" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        )}
        <span className="label-mono absolute left-3 top-3 rounded-md bg-ink px-1.5 py-0.5 text-paper">
          {doc.format === "IMAGE" && doc.source ? doc.source : formatLabel(doc.format)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="label-mono text-faint">{category?.title}</p>
        <h3 className="mt-2 font-semibold leading-snug tracking-[-0.01em]">{doc.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{doc.description}</p>
        <div className="mt-4">
          <ProvenanceBadge provenance={doc.provenance} placeholder={doc.placeholder} />
        </div>
        <div className="mt-auto flex items-center gap-2 pt-5">
          <button
            type="button"
            onClick={onPreview}
            disabled={!canPreview}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[0.8125rem] font-medium text-paper transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:bg-line disabled:text-faint"
          >
            <Eye className="size-3.5" aria-hidden />
            Preview
          </button>
          {doc.format === "IMAGE" ? null : doc.file && !doc.placeholder ? (
            <a
              href={doc.file}
              download
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-[0.8125rem] font-medium transition-colors hover:border-ink"
            >
              <Download className="size-3.5" aria-hidden />
              Download
            </a>
          ) : (
            <span className="inline-flex h-9 cursor-not-allowed items-center gap-1.5 rounded-full border border-line px-3.5 text-[0.8125rem] font-medium text-faint">
              <Download className="size-3.5" aria-hidden />
              Download
            </span>
          )}
          {doc.pageCount && doc.format !== "IMAGE" ? (
            <span className="ml-auto font-mono text-[11px] text-faint">
              {doc.pageCount} {doc.format === "PPTX" ? "slides" : "pp"}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function DocViewer({ doc, onClose }: { doc: ProjectDocument; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(true, onClose, ref);
  const pages = doc.pages ?? [];
  const wide = pages.some((p) => p.width > p.height);
  const shownAll = !doc.pageCount || pages.length >= doc.pageCount;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-stretch justify-center bg-ink/60 p-0 backdrop-blur-sm sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="doc-viewer-title"
        className={cn(
          "flex w-full flex-col overflow-hidden bg-surface shadow-2xl sm:rounded-2xl",
          wide ? "max-w-[min(96vw,1480px)]" : "max-w-5xl",
        )}
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 8, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="label-mono text-faint">
              {formatLabel(doc.format)}
              {doc.source ? ` · ${doc.source}` : null} ·{" "}
              {doc.provenance === "original" ? "Original · Redacted" : "Sample · Illustrative"}
            </p>
            <h3 id="doc-viewer-title" className="truncate text-[0.9375rem] font-semibold">
              {doc.title}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {doc.file && doc.format !== "IMAGE" ? (
              <a
                href={doc.file}
                download
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[0.8125rem] font-medium text-paper hover:bg-ink-soft"
              >
                <Download className="size-3.5" aria-hidden />
                <span className="hidden sm:inline">Download {formatLabel(doc.format)}</span>
              </a>
            ) : null}
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              className="grid size-9 place-items-center rounded-full border border-line hover:border-ink"
              aria-label="Close document preview"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-paper-deep/70 px-3 py-6 sm:px-8">
          <div className={cn("mx-auto flex flex-col gap-5", wide ? "max-w-none" : "max-w-3xl")}>
            {pages.map((page, i) => (
              <Image
                key={page.src}
                src={page.src}
                width={page.width}
                height={page.height}
                alt={pages.length > 1 ? `${doc.title}, page ${i + 1}` : doc.title}
                sizes={wide ? "(min-width: 1540px) 1440px, 96vw" : "(min-width: 840px) 768px, 100vw"}
                quality={90}
                className="h-auto w-full rounded-sm bg-white shadow-card ring-1 ring-black/5"
              />
            ))}
            {doc.provenance === "original" ? (
              <p className="text-center text-xs text-muted">
                Confidential details (people&rsquo;s names, company and project identifiers, costs) have been redacted.
              </p>
            ) : null}
            {!shownAll ? (
              <p className="text-center text-sm text-muted">
                Preview shows the first {pages.length} of {doc.pageCount} pages. Download the file to see the full document.
              </p>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

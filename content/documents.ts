/**
 * Documentation library.
 *
 * Rules (from the brief):
 *  - Only list documents you have supplied or explicitly approved.
 *  - provenance "original" = a real project record (redacted where needed).
 *    provenance "sample"   = recreated / illustrative, always labelled as such.
 *  - Never present a sample as an original record.
 *
 * Preview images are generated with `npm run docs:previews` (see README).
 */

import generated from "./documents.generated.json";

export type DocCategoryId = "planning" | "requirements" | "execution" | "quality" | "communication";

export const docCategories: { id: DocCategoryId; title: string; description: string }[] = [
  { id: "planning", title: "Planning & governance", description: "Roles, governance and communication structure." },
  { id: "requirements", title: "Requirements & scope", description: "What the platform was expected to do." },
  { id: "execution", title: "Execution & monitoring", description: "Tracking progress, actions, risks and decisions." },
  { id: "quality", title: "Quality assurance & delivery", description: "Testing, defects and acceptance readiness." },
  { id: "communication", title: "Stakeholder communication", description: "Presentations and progress updates." },
];

/** "IMAGE" = a screenshot of a work-management tool (e.g. a user story or bug report). */
export type DocFormat = "PDF" | "PPTX" | "XLSX" | "DOCX" | "IMAGE";

export function formatLabel(format: DocFormat) {
  return format === "IMAGE" ? "Screenshot" : format;
}

export type DocPage = { src: string; width: number; height: number };

export type ProjectDocument = {
  id: string;
  title: string;
  category: DocCategoryId;
  description: string;
  format: DocFormat;
  /** Tool the artefact comes from, shown on the card (e.g. "Teamwork", "Excel"). */
  source?: string;
  provenance: "original" | "sample";
  /** Original file for download, in /public/documents. */
  file?: string;
  /** Rendered page/slide images for the in-page preview. */
  pages?: DocPage[];
  pageCount?: number;
  /** Development-only slot shown while waiting for the real file. */
  placeholder?: boolean;
};

export const documents: ProjectDocument[] = [
  {
    id: "brd",
    title: "Business Requirements Document",
    category: "requirements",
    description: "Awaiting the redacted requirements document.",
    format: "PDF",
    provenance: "original",
    placeholder: true,
  },
  {
    id: "defect-tracker",
    title: "Defect / Bug Tracking Report",
    category: "quality",
    description: "Awaiting the redacted issue tracker export.",
    format: "XLSX",
    provenance: "original",
    placeholder: true,
  },
  {
    id: "uat-test-cases",
    title: "UAT Test Cases",
    category: "quality",
    description: "Awaiting the redacted UAT test cases.",
    format: "XLSX",
    provenance: "original",
    placeholder: true,
  },
  {
    id: "stakeholder-presentation",
    title: "Stakeholder Presentation",
    category: "communication",
    description: "Awaiting the redacted presentation deck.",
    format: "PPTX",
    provenance: "original",
    placeholder: true,
  },
];

/* ------------------------------------------------------------------ */

type GeneratedEntry = { pages: DocPage[]; pageCount: number };

/**
 * Documents merged with the preview manifest produced by `npm run docs:previews`.
 * Preview pages and page counts are looked up by the document's `file` path.
 */
export function getDocuments(): ProjectDocument[] {
  const manifest = generated as Record<string, GeneratedEntry>;
  return documents.map((doc) => {
    const entry = doc.file ? manifest[doc.file] : undefined;
    return entry ? { ...doc, pages: doc.pages ?? entry.pages, pageCount: doc.pageCount ?? entry.pageCount } : doc;
  });
}

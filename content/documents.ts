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
    id: "project-charter",
    title: "Project Charter",
    category: "planning",
    description:
      "One-page charter covering the problem statement, scope and out of scope, objectives, deliverables, acceptance criteria, dependencies, risks and stakeholder roles.",
    format: "IMAGE",
    source: "PowerPoint",
    provenance: "original",
    file: "/documents/files/project-charter.png",
  },
  {
    id: "deliverables-matrix",
    title: "Deliverables Matrix (Phase-wise)",
    category: "requirements",
    description:
      "Deliverables by module and panel, with Must / Should Have priority and inclusion status. The workbook also holds change request and status sheets.",
    format: "IMAGE",
    source: "Excel",
    provenance: "original",
    file: "/documents/files/deliverables-matrix.png",
  },
  {
    id: "reels-user-stories",
    title: "Reels Epic: User Stories",
    category: "requirements",
    description:
      "User stories I wrote for the Reels epic (as a vendor, as an end user), alongside feature tasks for the algorithm, engagement and analytics dashboard.",
    format: "IMAGE",
    source: "Teamwork",
    provenance: "original",
    file: "/documents/files/teamwork-reels-user-stories.png",
  },
  {
    id: "live-site-qa",
    title: "Live Site QA: Bug Reports",
    category: "quality",
    description:
      "Bug reports I logged during live-site QA, each titled by page and component (e.g. Checkout > Place Order button) so it can be found and fixed quickly.",
    format: "IMAGE",
    source: "Teamwork",
    provenance: "original",
    file: "/documents/files/teamwork-live-site-qa.png",
  },
  {
    id: "sprint-1",
    title: "Sprint 1 Task List & Milestone",
    category: "execution",
    description:
      "Sprint 1 tasks organised by module (settings, order management, checkout, analytics) with the sprint's go-live milestone. Team members' names are redacted.",
    format: "IMAGE",
    source: "Teamwork",
    provenance: "original",
    file: "/documents/files/teamwork-sprint-1.png",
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

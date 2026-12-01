export type Phase = {
  title: string;
  state: "done" | "current";
};

/**
 * Approximate, sequential phases. No milestone dates are shown because exact
 * dates have not been provided; only the overall Feb–Nov 2026 window is stated.
 */
export const phases: Phase[] = [
  { title: "Requirements & planning", state: "done" },
  { title: "Development coordination", state: "done" },
  { title: "Feature review & refinement", state: "done" },
  { title: "QA & validation", state: "done" },
  { title: "Development completion", state: "done" },
  { title: "UAT preparation & ongoing testing", state: "current" },
];

export const deliveryStatement =
  "The development phase has been completed, with the project progressing through User Acceptance Testing and stakeholder validation.";

export type ExecutionStep = {
  number: string;
  title: string;
  involvement: string;
  inProgress?: boolean;
};

export type ExecutionStage = {
  id: string;
  label: string;
  note?: string;
  iterative?: boolean;
  steps: ExecutionStep[];
};

/**
 * The delivery workflow, described in plain terms (no formal methodology is claimed).
 * Steps 03–06 are drawn as a repeating cycle because features were reviewed,
 * refined and re-checked rather than passed through once.
 */
export const executionStages: ExecutionStage[] = [
  {
    id: "define",
    label: "Define",
    steps: [
      {
        number: "01",
        title: "Requirements gathering",
        involvement: "Captured expected functionality and workflows from stakeholder discussions and project meetings.",
      },
      {
        number: "02",
        title: "Requirements documentation",
        involvement: "Documented requirements and wrote user stories in Teamwork, turning stakeholder feedback into actionable items for the development team.",
      },
    ],
  },
  {
    id: "build",
    label: "Build & refine",
    note: "Repeated as features were delivered, reviewed and refined",
    iterative: true,
    steps: [
      {
        number: "03",
        title: "Development coordination",
        involvement: "Coordinated with developers on assigned tasks and requirement clarifications, and followed up on progress.",
      },
      {
        number: "04",
        title: "Feature review",
        involvement: "Reviewed delivered features against the documented requirements, checking frontend functionality and user workflows.",
      },
      {
        number: "05",
        title: "QA & issue documentation",
        involvement: "Identified functional issues and UI/UX inconsistencies, and logged them as bug reports in Teamwork for the development team.",
      },
      {
        number: "06",
        title: "Feedback & refinement",
        involvement: "Communicated stakeholder and QA feedback, tracked pending items and followed up on refinements.",
      },
    ],
  },
  {
    id: "validate",
    label: "Validate",
    steps: [
      {
        number: "07",
        title: "Feature validation",
        involvement: "Re-checked updated features to validate that reported issues had been addressed.",
      },
      {
        number: "08",
        title: "UAT support",
        involvement: "Supporting UAT preparation and ongoing testing by coordinating stakeholder feedback and follow-ups.",
        inProgress: true,
      },
    ],
  },
];

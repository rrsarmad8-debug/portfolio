export type Responsibility = {
  id: string;
  title: string;
  summary: string;
  points: string[];
};

export const roleStatement =
  "I supported the Project Manager across the delivery lifecycle: turning stakeholder input into documented requirements, coordinating with developers, reviewing what was built and following issues through to validation.";

export const responsibilities: Responsibility[] = [
  {
    id: "requirements",
    title: "Requirements management",
    summary: "Turning stakeholder input into clear, buildable requirements.",
    points: [
      "Gathered and documented project requirements.",
      "Wrote user stories in Teamwork, organised under feature epics.",
      "Translated stakeholder feedback into actionable development requirements.",
      "Helped clarify expected functionality and workflows.",
    ],
  },
  {
    id: "coordination",
    title: "Project coordination",
    summary: "Keeping development work moving and visible.",
    points: [
      "Coordinated with developers on assigned tasks and requirements.",
      "Followed up on development progress.",
      "Communicated feedback and tracked pending items.",
      "Supported coordination between stakeholders and the development team.",
    ],
  },
  {
    id: "qa",
    title: "Quality assurance",
    summary: "Reviewing the build from the user's point of view.",
    points: [
      "Reviewed frontend functionality and user workflows.",
      "Identified functional issues and logged them as bug reports in Teamwork.",
      "Reviewed UI/UX inconsistencies.",
      "Followed up on reported issues and validated updates.",
    ],
  },
  {
    id: "stakeholders",
    title: "Stakeholder management",
    summary: "Capturing feedback and closing the loop.",
    points: [
      "Participated in stakeholder meetings and project demonstrations.",
      "Documented feedback and requested refinements.",
      "Coordinated follow-up activities.",
    ],
  },
  {
    id: "uat",
    title: "Delivery & UAT support",
    summary: "Helping the platform get ready for acceptance.",
    points: [
      "Supported feature validation.",
      "Helped review project readiness.",
      "Coordinating feedback and follow-ups during UAT preparation and ongoing testing.",
    ],
  },
];

export type Ownership = {
  id: string;
  who: string;
  label: string;
  text: string;
  tone: "self" | "neutral" | "status";
};

/** Separates what I did from what others did and what is still open. */
export const ownership: Ownership[] = [
  {
    id: "me",
    who: "My contribution",
    label: "Associate Project Manager",
    text: "Requirements documentation and user stories, development coordination and follow-ups, frontend and UI/UX review, bug reporting in Teamwork, stakeholder feedback and UAT coordination support.",
    tone: "self",
  },
  {
    id: "pm",
    who: "Project Manager",
    label: "Reported to",
    text: "Held overall responsibility for the project. I reported to the Project Manager and supported delivery under their direction.",
    tone: "neutral",
  },
  {
    id: "dev",
    who: "Development team",
    label: "Built the platform",
    text: "Implemented the customer website, seller dashboard, admin panel and mobile app, and resolved reported issues.",
    tone: "neutral",
  },
  {
    id: "status",
    who: "Project position",
    label: "November 2026",
    text: "Development completed. User Acceptance Testing and stakeholder validation are ongoing.",
    tone: "status",
  },
];

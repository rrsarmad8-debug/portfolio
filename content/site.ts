/**
 * Core facts about you and the project.
 * Everything on the site that states a fact reads from the files in /content,
 * so updating copy never requires touching layout code.
 */

export const site = {
  name: "Rana Sarmad Shabir",
  initials: "RS",
  role: "Associate Project Manager",
  reportsTo: "Project Manager",
  url: "https://rana-sarmad-portfolio.com",
  domain: "rana-sarmad-portfolio.com",

  /**
   * While true, sections show clearly labelled placeholders for screenshots
   * and documents that have not been supplied yet.
   * Set to false before going live: placeholders disappear, and empty
   * sections (e.g. Documents with no files) are hidden from the page and nav.
   */
  showPlaceholders: false,

  contact: {
    email: "rrsarmad8@gmail.com",
    phone: "+92 318 0441899",
    phoneHref: "tel:+923180441899",
    linkedin: "https://linkedin.com/in/rana-sarmad1",
    linkedinLabel: "linkedin.com/in/rana-sarmad1",
  },

  /** Path to a CV PDF in /public (e.g. "/cv/rana-sarmad-shabir-cv.pdf"), or null to hide the button. */
  cvFile: null as string | null,
} as const;

export const project = {
  name: "MERKATO",
  eyebrow: "Software development project case study",
  title: "Coordinating the Development of a Multi-Vendor E-commerce Platform",
  summary:
    "Contributed to the coordination and delivery of a multi-vendor e-commerce platform through requirements documentation, development coordination, quality assurance, stakeholder communication and UAT preparation.",
  type: "Software Development",
  product: "Multi-Vendor E-commerce Platform",
  timeline: {
    start: "February 2026",
    end: "November 2026",
    short: "Feb – Nov 2026",
  },
  status: {
    development: "Development completed",
    uat: "UAT ongoing",
  },
  confidentialityNote: "Company and client details are withheld for confidentiality.",
} as const;

/** Tools you personally used on the project (confirmed). */
export const tools = [{ name: "Teamwork", use: "User stories, bug reports and sprint task lists" }] as const;

/** Short labels used in the hero record and chips. Full detail lives in content/role.ts. */
export const responsibilityAreas = [
  "Requirements management",
  "Project coordination",
  "Quality assurance",
  "Stakeholder management",
  "Delivery & UAT support",
] as const;

export type NavItem = { id: string; label: string };

export const navItems: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "scope", label: "Scope" },
  { id: "role", label: "My Role" },
  { id: "execution", label: "Execution" },
  { id: "platform", label: "Platform" },
  { id: "documents", label: "Documents" },
  { id: "delivery", label: "Delivery" },
];

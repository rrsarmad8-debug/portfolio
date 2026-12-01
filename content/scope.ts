import { screenshots, type Screenshot } from "./screenshots";

export type SurfaceItem = {
  id: "web" | "seller" | "admin" | "mobile";
  title: string;
  audience: string;
  description: string;
};

/** The four product surfaces confirmed for the platform. */
export const surfaces: SurfaceItem[] = [
  {
    id: "web",
    title: "Customer website",
    audience: "Buyers",
    description: "Browse, discover and buy from multiple sellers in one marketplace.",
  },
  {
    id: "seller",
    title: "Seller dashboard",
    audience: "Sellers",
    description: "Manage storefronts, product listings and incoming orders.",
  },
  {
    id: "admin",
    title: "Admin panel",
    audience: "Platform team",
    description: "Oversee sellers, catalogue, content, campaigns and reporting.",
  },
  {
    id: "mobile",
    title: "Mobile app",
    audience: "Buyers",
    description: "Shopping and reels experience on mobile devices.",
  },
];

export type ModuleItem = { name: string; description: string };

export type ModuleGroup = {
  id: string;
  index: string;
  title: string;
  description: string;
  modules: ModuleItem[];
  /** Real screenshot shown in the card. */
  shot?: Screenshot;
  /** Shown as a labelled placeholder (only while site.showPlaceholders is true). */
  shotRequest?: string;
};

/** The 12 platform components, grouped by who they serve. */
export const moduleGroups: ModuleGroup[] = [
  {
    id: "marketplace",
    index: "A",
    title: "Marketplace & discovery",
    description: "How buyers find products and sellers across the marketplace.",
    shot: screenshots.brandMarketplace,
    modules: [
      { name: "Multi-vendor marketplace", description: "Independent sellers trading through one storefront." },
      { name: "Seller storefronts", description: "Dedicated brand pages with profile, products and follow." },
      { name: "Multiple seller offers", description: "Offers from different sellers for the same product." },
    ],
  },
  {
    id: "engagement",
    index: "B",
    title: "Engagement & growth",
    description: "Content and campaigns that drive traffic to products.",
    shot: screenshots.reelsCard,
    modules: [
      { name: "Reels-based commerce", description: "Short videos linked directly to shoppable products, with admin moderation." },
      { name: "Promotional campaigns & flash deals", description: "Time-limited discounts and campaign placements." },
    ],
  },
  {
    id: "seller-ops",
    index: "C",
    title: "Seller operations",
    description: "Bringing sellers onto the platform and keeping listings in order.",
    shotRequest: "Seller dashboard: product list or add-product screen",
    modules: [
      { name: "Seller onboarding & management", description: "Registration, verification and seller account management." },
      { name: "Product catalogue & management", description: "Creating and maintaining listings, variants and pricing." },
      { name: "Product approval workflows", description: "Review of new listings before they are published." },
    ],
  },
  {
    id: "commerce",
    index: "D",
    title: "Shopping & orders",
    description: "From product page to placed order.",
    shot: screenshots.productDetails,
    modules: [
      { name: "Shopping cart & checkout", description: "Cart and checkout across items from multiple sellers." },
      { name: "Order management", description: "Order processing and status tracking for sellers and admins." },
    ],
  },
  {
    id: "admin",
    index: "E",
    title: "Platform administration",
    description: "Central control of the marketplace.",
    shot: screenshots.adminDashboard,
    modules: [
      { name: "Admin management", description: "Sales, catalogue, customers, CMS, marketing and reporting." },
    ],
  },
];

/** Cross-cutting requirement shown as a band beneath the groups. */
export const crossCutting: ModuleItem = {
  name: "Responsive web experience",
  description: "The customer website adapts across desktop, tablet and mobile browsers.",
};

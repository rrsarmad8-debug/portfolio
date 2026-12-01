import { screenshots, type Device, type Screenshot } from "./screenshots";

export type GalleryModule = {
  id: string;
  title: string;
  summary: string;
  shots: Screenshot[];
  /** What to capture when no screenshot exists yet (shown only as a placeholder). */
  request?: { device: Device; brief: string };
};

/**
 * Screenshot gallery, grouped by module. The first shot of each module is featured.
 * Modules without shots render as labelled placeholders while site.showPlaceholders
 * is true, and are hidden once it is false.
 */
export const galleryModules: GalleryModule[] = [
  {
    id: "home",
    title: "Homepage & product discovery",
    summary: "Entry point for buyers: search, categories, campaigns and deals.",
    shots: [screenshots.homeDesktop],
  },
  {
    id: "marketplace",
    title: "Marketplace",
    summary: "Directory of seller brands with filters and verification.",
    shots: [screenshots.brandMarketplace],
  },
  {
    id: "storefronts",
    title: "Seller storefronts",
    summary: "A single seller's branded store page.",
    shots: [],
    request: { device: "Desktop", brief: "One seller's store page (e.g. Nike): store header, follow button and product grid." },
  },
  {
    id: "product",
    title: "Product details",
    summary: "Variants, pricing, seller information and related reels.",
    shots: [screenshots.productDetails],
  },
  {
    id: "product-management",
    title: "Product management",
    summary: "Seller-side listing and catalogue tools.",
    shots: [],
    request: { device: "Desktop", brief: "Seller dashboard product list, or the add/edit product form." },
  },
  {
    id: "checkout",
    title: "Cart & checkout",
    summary: "Cart and checkout across multiple sellers.",
    shots: [],
    request: { device: "Desktop", brief: "Cart with items from two or more sellers, plus the checkout page." },
  },
  {
    id: "reels",
    title: "Reels-based commerce",
    summary: "Short-form video linked to shoppable products.",
    shots: [screenshots.reelsPlayer],
  },
  {
    id: "admin",
    title: "Admin dashboard",
    summary: "Platform oversight: sales, moderation and reporting.",
    shots: [screenshots.adminDashboard],
  },
  {
    id: "campaigns",
    title: "Promotional campaigns",
    summary: "Flash deals and campaign placements.",
    shots: [],
    request: { device: "Desktop", brief: "Flash Deals page with countdown, or the admin campaign set-up screen." },
  },
  {
    id: "mobile",
    title: "Responsive mobile experience",
    summary: "The customer experience on a phone.",
    shots: [],
    request: { device: "Mobile", brief: "Homepage and product page at phone width (about 390px)." },
  },
];

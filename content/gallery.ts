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
    shots: [screenshots.sellerStorefront],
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
    summary: "Seller-side listings, stock and approval status.",
    shots: [screenshots.sellerProducts],
  },
  {
    id: "checkout",
    title: "Cart & checkout",
    summary: "Cart review and order summary before checkout.",
    shots: [screenshots.cart],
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
    summary: "Scheduled promotions managed from the admin panel.",
    shots: [screenshots.adminPromotions],
  },
  {
    id: "mobile",
    title: "Responsive mobile experience",
    summary: "The customer website on a phone.",
    shots: [screenshots.homeMobile],
  },
];

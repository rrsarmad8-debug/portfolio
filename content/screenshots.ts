import type { StaticImageData } from "next/image";

import homeDesktop from "@/public/screenshots/home/home-desktop.webp";
import brandMarketplace from "@/public/screenshots/marketplace/brand-marketplace-desktop.webp";
import productDetails from "@/public/screenshots/product/product-details-desktop.webp";
import reelsPlayer from "@/public/screenshots/reels/reels-player-desktop.webp";
import reelsCard from "@/public/screenshots/reels/reels-card.webp";
import adminDashboard from "@/public/screenshots/admin/admin-dashboard-desktop.webp";

export type Surface = "Customer website" | "Seller dashboard" | "Admin panel" | "Mobile app";
export type Device = "Desktop" | "Mobile";

export type Screenshot = {
  id: string;
  image: StaticImageData;
  alt: string;
  caption: string;
  surface: Surface;
  device: Device;
};

/**
 * Registry of every real platform screenshot used on the site.
 * To replace one, overwrite the file in /public/screenshots with a new image
 * (any size; aspect ratio is read from the file). To add one, import it here
 * and reference it from content/gallery.ts or content/scope.ts.
 */
export const screenshots = {
  homeDesktop: {
    id: "home-desktop",
    image: homeDesktop,
    alt: "MERKATO customer homepage on desktop showing search, category navigation, campaign banners and the Flash Deals row.",
    caption:
      "Customer homepage: search, category navigation, Brand Marketplace entry point, campaign banners and Flash Deals.",
    surface: "Customer website",
    device: "Desktop",
  },
  brandMarketplace: {
    id: "brand-marketplace-desktop",
    image: brandMarketplace,
    alt: "MERKATO Brand Marketplace page listing verified seller brands with category filters and follow buttons.",
    caption:
      "Brand Marketplace: seller directory with category filters, verified-seller badges and store follow.",
    surface: "Customer website",
    device: "Desktop",
  },
  productDetails: {
    id: "product-details-desktop",
    image: productDetails,
    alt: "MERKATO product details page with image gallery, size and colour options, price panel, seller card and related reels.",
    caption:
      "Product details: variant selection, pricing and cart actions, seller card with store metrics, and reels featuring the product.",
    surface: "Customer website",
    device: "Desktop",
  },
  reelsPlayer: {
    id: "reels-player-desktop",
    image: reelsPlayer,
    alt: "MERKATO Reels player showing a short product video with a linked product card and View button.",
    caption:
      "Reels player: short-form video with seller follow, engagement actions and a linked, shoppable product card.",
    surface: "Customer website",
    device: "Desktop",
  },
  reelsCard: {
    id: "reels-card",
    image: reelsCard,
    alt: "Close-up of a MERKATO reel with the linked product card and View button.",
    caption: "Reel with a linked product card, cropped from the Reels player.",
    surface: "Customer website",
    device: "Desktop",
  },
  adminDashboard: {
    id: "admin-dashboard-desktop",
    image: adminDashboard,
    alt: "MERKATO admin dashboard with sales overview, reels moderation summary, store statistics chart and top-selling products.",
    caption:
      "Admin dashboard: sales overview, reels moderation queue, store statistics and top-selling products.",
    surface: "Admin panel",
    device: "Desktop",
  },
} as const satisfies Record<string, Screenshot>;

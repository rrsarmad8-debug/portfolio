import type { StaticImageData } from "next/image";

import homeDesktop from "@/public/screenshots/home/home-desktop.webp";
import brandMarketplace from "@/public/screenshots/marketplace/brand-marketplace-desktop.webp";
import productDetails from "@/public/screenshots/product/product-details-desktop.webp";
import reelsPlayer from "@/public/screenshots/reels/reels-player-desktop.webp";
import reelsCard from "@/public/screenshots/reels/reels-card.webp";
import adminDashboard from "@/public/screenshots/admin/admin-dashboard-desktop.webp";
import sellerStorefront from "@/public/screenshots/storefront/seller-storefront-desktop.webp";
import sellerProducts from "@/public/screenshots/seller/seller-products-desktop.webp";
import cartDesktop from "@/public/screenshots/checkout/cart-desktop.webp";
import adminPromotions from "@/public/screenshots/campaigns/admin-promotions-desktop.webp";
import homeMobile from "@/public/screenshots/mobile/home-mobile.webp";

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

/** Light interfaces (admin panel, seller dashboard) get a light browser frame. */
export function frameTone(shot: Screenshot): "light" | "dark" {
  return shot.surface === "Admin panel" || shot.surface === "Seller dashboard" ? "light" : "dark";
}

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
  sellerStorefront: {
    id: "seller-storefront-desktop",
    image: sellerStorefront,
    alt: "MERKATO seller storefront for Xiaomi with brand banner, verified badge, location, follow button and a row of the brand's reels.",
    caption:
      "Seller storefront: brand banner with verified badge and location, share, contact, report and follow actions, and the brand's own reels.",
    surface: "Customer website",
    device: "Desktop",
  },
  sellerProducts: {
    id: "seller-products-desktop",
    image: sellerProducts,
    alt: "MERKATO seller dashboard product list showing SKU, price, stock, ID and status badges for each product.",
    caption:
      "Seller dashboard product list: SKU, price, stock and ID for each listing, with its status and approval state (Active / Disapproved).",
    surface: "Seller dashboard",
    device: "Desktop",
  },
  cart: {
    id: "cart-desktop",
    image: cartDesktop,
    alt: "MERKATO cart page with two selected items, quantity controls and a cart summary with coupon, delivery, tax and grand total.",
    caption:
      "Cart: selected items with quantity controls, and a summary with shipping and tax estimate, coupon and grand total.",
    surface: "Customer website",
    device: "Desktop",
  },
  adminPromotions: {
    id: "admin-promotions-desktop",
    image: adminPromotions,
    alt: "MERKATO admin panel Marketing > Promotions screen listing a scheduled catalog rule with start date, end date, status and priority.",
    caption:
      "Admin promotions: a scheduled catalog rule (\u201c50 OFF\u201d) with start and end dates, status and priority.",
    surface: "Admin panel",
    device: "Desktop",
  },
  homeMobile: {
    id: "home-mobile",
    image: homeMobile,
    alt: "MERKATO customer website on a phone: delivery location, search, campaign carousel and bottom navigation with Reels and Cart.",
    caption:
      "Customer website at phone width: delivery location, search, campaign carousel and bottom navigation with Home, Categories, Reels, Cart and Account.",
    surface: "Customer website",
    device: "Mobile",
  },
} as const satisfies Record<string, Screenshot>;

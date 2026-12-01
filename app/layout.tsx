import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";

import { Providers } from "@/components/Providers";
import { project, site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${site.name} | ${site.role} Case Study`;
const description = `How ${site.name} supported the delivery of ${project.name}, a multi-vendor e-commerce platform, as ${site.role}: requirements documentation, development coordination, QA, stakeholder communication and UAT support (${project.timeline.short}).`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: `${site.name} Case Study`,
  authors: [{ name: site.name, url: site.url }],
  keywords: [
    "Associate Project Manager",
    "Project Coordinator",
    "Junior Project Manager",
    "Software project delivery",
    "Multi-vendor e-commerce",
    "Requirements documentation",
    "User stories",
    "Bug reporting",
    "Teamwork",
    "UAT",
    site.name,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${site.name} Case Study`,
    title,
    description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f0",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

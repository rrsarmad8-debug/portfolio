import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Contact } from "@/components/sections/Contact";
import { Delivery } from "@/components/sections/Delivery";
import { Documents } from "@/components/sections/Documents";
import { Execution } from "@/components/sections/Execution";
import { Hero } from "@/components/sections/Hero";
import { Platform } from "@/components/sections/Platform";
import { Role } from "@/components/sections/Role";
import { Scope } from "@/components/sections/Scope";
import { getDocuments } from "@/content/documents";
import { galleryModules } from "@/content/gallery";
import { navItems, site } from "@/content/site";

export default function Page() {
  // Placeholders (missing screenshots/documents) only render while site.showPlaceholders is true.
  const docs = getDocuments().filter((d) => site.showPlaceholders || !d.placeholder);
  const modules = galleryModules.filter((m) => site.showPlaceholders || m.shots.length > 0);
  const nav = navItems.filter((item) => item.id !== "documents" || docs.length > 0);
  const hasDocs = docs.length > 0;
  // Section numbers stay sequential when the Documents section is hidden.
  const n = (i: number) => String(hasDocs || i < 6 ? i : i - 1).padStart(2, "0");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    sameAs: [site.contact.linkedin],
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <SiteHeader items={nav} />
      <main id="main">
        <Hero evidenceHref={hasDocs ? "#documents" : "#platform"} />
        <Scope />
        <Role />
        <Execution />
        <Platform modules={modules} />
        {hasDocs ? <Documents docs={docs} index={n(6)} /> : null}
        <Delivery index={n(7)} />
        <Contact index={n(8)} />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

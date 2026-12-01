import { ArrowUp } from "lucide-react";
import { project, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-4 py-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 {site.name} · {site.domain}
        </p>
        <p>
          {project.name} case study. {project.confidentialityNote}
        </p>
        <a href="#overview" className="inline-flex items-center gap-1.5 font-medium text-ink-soft hover:text-ink">
          Back to top <ArrowUp className="size-3.5" aria-hidden />
        </a>
      </div>
    </footer>
  );
}

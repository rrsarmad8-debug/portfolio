"use client";

import { AnimatePresence, motion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import type { NavItem } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function SiteHeader({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "overview");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // The last section can be too short to reach the trigger line; treat the page end as "contact".
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...items.map((i) => i.id), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-38% 0px -58% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  // Close the menu first, then scroll, so the closing animation never interrupts the scroll.
  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    setMenuOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || menuOpen ? "border-line bg-paper/88 backdrop-blur-md" : "border-transparent bg-paper",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a href="#overview" className="flex min-w-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink font-mono text-[11px] font-medium tracking-wide text-paper">
            {site.initials}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[0.875rem] font-semibold">{site.name}</span>
            <span className="block truncate text-xs text-muted lg:hidden xl:block">{site.role}</span>
          </span>
        </a>

        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-3 py-1.5 text-[0.8125rem] font-medium transition-colors",
                      isActive ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-ink/[0.06]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className={cn(
              "hidden h-9 items-center rounded-full px-4 text-[0.8125rem] font-medium transition-colors sm:inline-flex",
              active === "contact" ? "bg-accent text-white" : "bg-ink text-paper hover:bg-ink-soft",
            )}
          >
            Contact
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-line bg-surface lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Case study sections"
            className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-paper/97 shadow-card backdrop-blur-md lg:hidden"
            // Opacity/translate only: animating height to "auto" makes Motion restore the
            // scroll position after measuring, which would cancel the section scroll.
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-page grid grid-cols-1 gap-0.5 py-3">
              {[...items, { id: "contact", label: "Contact" }].map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => goTo(e, item.id)}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium",
                      active === item.id ? "bg-ink/[0.05] text-ink" : "text-ink-soft",
                    )}
                  >
                    {item.label}
                    <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
      />
    </header>
  );
}

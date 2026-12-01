import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";

import { CopyButton } from "@/components/ui/CopyButton";
import { LinkedInMark } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function Contact({ index }: { index: string }) {
  const { contact } = site;

  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-16 pt-4 md:pb-24">
      <div className="container-page">
        <Reveal>
          <div className="overflow-hidden rounded-[28px] bg-night text-white">
            <div className="grid grid-cols-1 gap-12 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
              <div className="lg:col-span-6">
                <p className="label-mono flex items-center gap-3 text-night-muted">
                  <span className="text-accent">{index}</span>
                  <span aria-hidden className="h-px w-8 bg-current opacity-40" />
                  Contact
                </p>
                <h2
                  id="contact-title"
                  className="mt-5 text-[clamp(2rem,1.35rem+2.1vw,3.1rem)] font-semibold leading-[1.04] tracking-[-0.033em]"
                >
                  Let&rsquo;s talk about how I can support your projects.
                </h2>
                <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-night-muted">
                  For Associate Project Manager, Project Coordinator and Junior Project Manager opportunities.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-white/90"
                  >
                    <Mail className="size-4" aria-hidden />
                    Email me
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium transition-colors hover:border-white/50"
                  >
                    <LinkedInMark className="size-4" />
                    LinkedIn
                  </a>
                  {site.cvFile ? (
                    <a
                      href={site.cvFile}
                      download
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium transition-colors hover:border-white/50"
                    >
                      <Download className="size-4" aria-hidden />
                      Download CV
                    </a>
                  ) : null}
                </div>
              </div>

              <ul className="divide-y divide-night-line self-end border-y border-night-line lg:col-span-6">
                <ContactRow icon={<Mail className="size-4" aria-hidden />} label="Email">
                  <a href={`mailto:${contact.email}`} className="truncate hover:text-accent">
                    {contact.email}
                  </a>
                  <CopyButton value={contact.email} label="Copy email address" />
                </ContactRow>
                <ContactRow icon={<Phone className="size-4" aria-hidden />} label="Phone">
                  <a href={contact.phoneHref} className="hover:text-accent">
                    {contact.phone}
                  </a>
                </ContactRow>
                <ContactRow icon={<LinkedInMark className="size-4" />} label="LinkedIn">
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-0 items-center gap-1.5 hover:text-accent"
                  >
                    <span className="truncate">{contact.linkedinLabel}</span>
                    <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </ContactRow>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-4 py-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-night-line text-night-muted">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="label-mono text-night-muted">{label}</p>
        <div className="mt-1 flex min-w-0 items-center justify-between gap-3 text-[0.9375rem] font-medium sm:text-base">
          {children}
        </div>
      </div>
    </li>
  );
}

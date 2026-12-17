import Link from "next/link";
import {
  ShieldCheck,
  ArrowUpRight,
  ChevronRight,
  MessageCircle,
  CalendarDays,
} from "lucide-react";

import PageHero from "@/components/PageHero";

export interface LegalSection { title: string; paragraphs?: string[]; items?: string[] }

export default function LegalPage({ title, sections, lastUpdated }: { title: string; sections: LegalSection[]; lastUpdated?: string }) {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        breadcrumb={title}
        title={title}
        description="Our commitment to clarity and transparency."
      />

      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14 lg:px-8 lg:py-14">
        {/* Table of Contents */}
        <aside className="min-w-0 lg:sticky lg:top-[calc(var(--header-offset,96px)+20px)]">
          <div className="relative isolate overflow-hidden rounded-2xl border border-primary/15 bg-linear-to-br from-accent-light to-accent p-5">
            {/* Background Grid */}
            <div
              aria-hidden="true"
              className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
            />

            <div className="flex items-center justify-between gap-3">
              <h2 className="font-heading text-lg font-bold tracking-tight text-secondary">
                Contents
              </h2>

              <span className="rounded-lg border border-primary/10 bg-white/80 px-2.5 py-1 font-sans text-xs font-semibold text-primary">
                {String(sections.length).padStart(2, "0")} Sections
              </span>
            </div>

            <nav aria-label="Policy contents" className="mt-5 space-y-1">
              {sections.map((section, index) => (
                <a
                  key={index}
                  href={`#policy-heading-${index}`}
                  className="group flex items-center gap-3 rounded-lg px-2.5 py-3 transition-colors duration-300 hover:bg-white/80"
                >
                  <span className="shrink-0 font-heading text-xs font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1 font-sans text-[13px] font-medium leading-snug text-secondary transition-colors group-hover:text-primary">
                    {section.title}
                  </span>

                  <ChevronRight
                    size={14}
                    strokeWidth={1.7}
                    className="shrink-0 text-primary/50 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </nav>

            {lastUpdated && (
              <div className="mt-4 flex items-center gap-3 border-t border-primary/15 pt-4">
                <CalendarDays
                  size={18}
                  strokeWidth={1.7}
                  className="shrink-0 text-primary"
                />

                <div>
                  <p className="text-sm text-muted">Last updated</p>

                  <time className="mt-0.5 block text-sm font-semibold text-secondary">
                    {lastUpdated}
                  </time>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Policy Content */}
        <article className="min-w-0">
          {/* Document Header */}
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-primary/15 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <ShieldCheck size={24} strokeWidth={1.6} />
              </span>

              <div>
                <p className="font-heading text-base font-bold text-secondary">
                  Pursuit Biolabs
                </p>

                <p className="mt-0.5 font-sans text-xs text-muted">
                  Legal Documentation
                </p>
              </div>
            </div>
          </div>

          {/* Policy Sections */}
          <div className="divide-y divide-border">
            {sections.map((section, index) => (
              <section
                key={index}
                aria-labelledby={`policy-heading-${index}`}
                className="scroll-mt-[calc(var(--header-offset,96px)+24px)] py-7 first:pt-0 sm:py-9"
              >
                {/* Section Heading */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-accent-light font-heading text-sm font-bold text-primary sm:size-11 sm:text-base">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2
                    id={`policy-heading-${index}`}
                    className="self-center font-heading text-xl font-bold leading-tight tracking-tight text-secondary sm:text-2xl"
                  >
                    {section.title}
                  </h2>
                </div>

                {/* Section Content */}
                <div className="mt-5 space-y-4 sm:pl-[60px]">
                  {section.paragraphs?.map((paragraph, i) => (
                    <p
                      key={i}
                      className="font-sans text-sm leading-[1.9] text-muted wrap-break-word sm:text-[15px]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {Boolean(section.items?.length) && (
                    <ul className="space-y-3 rounded-xl border border-primary/10 bg-accent-light/60 p-4 sm:p-5">
                      {section.items?.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 font-sans text-sm leading-7 text-muted sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[10px] size-1.5 shrink-0 rounded-full bg-primary"
                          />

                          <span className="min-w-0 wrap-break-word">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          {/* Support Panel */}
          <section className="relative isolate mt-6 overflow-hidden rounded-2xl border border-primary/15 bg-linear-to-br from-accent-light via-white to-accent p-5 sm:p-7">
            <div
              aria-hidden="true"
              className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
            />

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-white text-primary">
                  <MessageCircle size={25} strokeWidth={1.6} />
                </span>

                <div>
                  <h2 className="font-heading text-xl font-bold tracking-tight text-secondary">
                    Need Clarification?
                  </h2>

                  <p className="mt-1 font-sans text-sm text-muted">
                    Connect with our team for assistance.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="btn-primary group w-full sm:w-auto"
              >
                Contact Us
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}

import Link from "next/link";

function Molecule() {
  return (
    <svg
      viewBox="0 0 400 260"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 -right-16 w-[260px] -translate-y-1/2 text-primary/10 sm:right-0 sm:w-[320px] lg:right-[8%] lg:w-[380px] lg:text-primary/20"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M40 160 90 130l50 30v58l-50 30-50-30z" />
        <path d="M140 160l50-30 50 30M240 160v58l50 30 50-30v-58l-50-30" />
        <path d="M190 130V70l50-30M290 130V80" />
      </g>

      <g fill="currentColor">
        <circle cx="40" cy="160" r="5" />
        <circle cx="90" cy="130" r="5" />
        <circle cx="140" cy="160" r="5" />
        <circle cx="190" cy="130" r="5" />
        <circle cx="240" cy="160" r="5" />
        <circle cx="290" cy="130" r="5" />
        <circle cx="340" cy="160" r="5" />
        <circle cx="190" cy="70" r="5" />
        <circle cx="240" cy="40" r="5" />
        <circle cx="290" cy="80" r="5" />
        <circle cx="90" cy="248" r="5" />
        <circle cx="290" cy="248" r="5" />
      </g>
    </svg>
  );
}

export default function PageHero({
  title,
  highlight,
  description,
  breadcrumb,
}: {
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: string;
}) {
  return (
    <header className="relative isolate w-full overflow-hidden border-b border-border bg-white">
      {/* Top Left Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_10%_0%,var(--color-primary)_0%,transparent_50%)] opacity-25"
      />

      {/* Bottom Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_100%,var(--color-primary-light)_0%,transparent_40%)] opacity-15"
      />

      {/* Top Right Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_90%_10%,var(--color-primary)_0%,transparent_50%)] opacity-25"
      />

      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
      />

      {/* Molecular Structure */}
      <Molecule />

      {/* Page Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-[calc(var(--header-offset,88px)+24px)] pb-9 sm:px-8 sm:pb-10 lg:pb-12">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 font-sans text-xs font-medium text-muted sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>

            <span aria-hidden="true" className="text-primary/40">
              /
            </span>

            <span aria-current="page" className="text-primary">
              {breadcrumb}
            </span>
          </nav>
        )}

        <h1 className="max-w-[850px] font-heading text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.04em] text-secondary">
          {title}{" "}
          {highlight && <span className="text-primary">{highlight}</span>}
        </h1>

        {description && (
          <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}

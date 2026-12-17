import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Target,
  Microscope,
  ShieldCheck,
  FileCheck2,
  FlaskConical,
  Fingerprint,
  CheckCircle2,
} from "lucide-react";

const purpose = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "Make reliable research compounds and clear documentation accessible to the scientific community.",
  },
  {
    icon: Microscope,
    title: "Our Vision",
    description:
      "Build a trusted research brand through consistency, transparency, and responsible practices.",
  },
];

const values = [
  {
    icon: FlaskConical,
    title: "Precision First",
    description: "Quality and consistency at every stage.",
  },
  {
    icon: FileCheck2,
    title: "Open Documentation",
    description: "Clear information. Accessible laboratory reports.",
  },
  {
    icon: ShieldCheck,
    title: "Research Focused",
    description: "Committed to responsible scientific exploration.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* About Hero */}
      <section
        aria-labelledby="about-heading"
        className="px-4 pt-[calc(var(--header-offset,88px)+24px)] pb-10 sm:px-6 lg:px-8"
      >
        <div className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-primary/10 bg-accent-light">
          {/* Desktop Banner */}
          <Image
            src="/assets-p/about-banner.png"
            alt=""
            fill
            priority
            unoptimized
            className="hidden object-cover object-center lg:block"
          />

          {/* Mobile Banner */}
          <Image
            src="/assets-p/about-banner-mobile.png"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover object-bottom lg:hidden"
          />

          {/* Mobile Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/80 via-white/10 to-transparent lg:hidden"
          />

          {/* Banner Content */}
          <div className="relative z-10 flex w-full flex-col items-start px-6 pt-9 pb-58 sm:px-10 sm:pt-12 sm:pb-[400px] lg:min-h-[440px] lg:justify-center lg:px-16 lg:py-12">
            <div className="w-full max-w-[520px]">
              <h1
                id="about-heading"
                data-aos="fade-up"
                className="font-heading text-[clamp(2.3rem,4.5vw,4rem)] font-bold leading-[1.08] tracking-[-0.045em] text-secondary"
              >
                Driven by Science.{" "}
                <span className="text-primary">Defined by Quality.</span>
              </h1>

              <p
                data-aos="fade-up"
                data-aos-delay="100"
                className="mt-4 max-w-[450px] font-sans text-sm leading-[1.8]  sm:text-base"
              >
                Pursuit Biolabs brings together research compounds, scientific
                transparency, and dedicated support for the modern research
                community.
              </p>

              <div data-aos="fade-up" data-aos-delay="200" className="mt-6">
                <Link href="/shop" className="btn-primary group">
                  Explore Compounds
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Purpose & Values */}
      <section
        aria-labelledby="our-purpose-heading"
        className="px-4 py-6 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-5">
            {/* Brand Introduction */}
            <div
              data-aos="fade-up"
              className="relative isolate flex flex-col justify-center overflow-hidden rounded-2xl bg-linear-to-br from-primary-light via-primary to-primary-light p-6 text-white sm:p-8 lg:p-9"
            >
              {/* Background Squares */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[36px_36px]"
              />

              {/* Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.18),transparent_75%)]"
              />

              <span className="font-sans text-xs font-semibold tracking-[0.15em] text-white/90 uppercase">
                The Pursuit Philosophy
              </span>

              <h2
                id="our-purpose-heading"
                className="mt-3 font-heading text-[clamp(1.8rem,3.2vw,2.8rem)] font-bold leading-[1.12] tracking-tight text-white"
              >
                Science Is at the Heart of Everything We Do.
              </h2>

              <p className="mt-4 max-w-sm font-sans text-sm leading-[1.8] text-white/90">
                Built for researchers who value precision, clarity, and a
                dependable approach to scientific discovery.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid gap-4">
              {purpose.map(({ icon: Icon, title, description }, index) => (
                <article
                  key={title}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-linear-to-r from-white to-accent-light p-5 transition-colors duration-300 hover:border-primary/30 sm:gap-5 sm:p-6"
                >
                  <span className="flex size-13 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-accent text-primary transition-colors duration-300 group-hover:bg-primary/15 sm:size-15">
                    <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-lg font-bold tracking-tight text-secondary sm:text-xl">
                      {title}
                    </h3>

                    <p className="mt-2 max-w-md font-sans text-sm leading-[1.7] text-muted">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-6 grid divide-y divide-primary/10 rounded-2xl border border-primary/10 bg-accent-light/60 md:grid-cols-3 md:divide-x md:divide-y-0">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group flex min-w-0 items-center gap-4 p-5 transition-colors duration-300 hover:bg-accent/60 sm:p-6"
              >
                <Icon
                  size={30}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover:scale-110"
                />

                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold tracking-tight text-secondary sm:text-lg">
                    {title}
                  </h3>

                  <p className="mt-1 font-sans text-xs leading-relaxed text-muted sm:text-sm">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="standards-heading"
        className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          {/* Research Content */}
          <div data-aos="fade-up" className="min-w-0">
            <h2 id="standards-heading" className="section-heading">
              Committed to{" "}
              <span className="text-primary">Better Research.</span>
            </h2>

            <p className="mt-4 max-w-lg font-sans text-sm leading-[1.85] text-muted sm:text-base">
              At Pursuit Biolabs, we believe scientific progress starts with
              attention to detail, responsible practices, and access to clear
              product information.
            </p>

            <div className="mt-6 space-y-4">
              {[
                "Careful compound selection and quality standards.",
                "Accessible batch-specific laboratory documentation.",
                "Responsible sourcing for scientific applications.",
                "Dedicated support throughout your research journey.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    strokeWidth={1.6}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <p className="font-sans text-sm leading-relaxed text-secondary/80 sm:text-[15px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <Link href="/coa" className="btn-primary group mt-7">
              Explore Lab Reports
              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Laboratory Image */}
          <figure
            data-aos="fade-right"
            className="relative overflow-hidden rounded-2xl"
          >
            <Image
              src="/assets-p/lab.png"
              alt="Scientific laboratory research"
              width={900}
              height={650}
              className="h-auto w-full object-contain"
            />
          </figure>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  FileCheck2,
  Fingerprint,
  FlaskConical,
  GraduationCap,
  Headphones,
  Landmark,
  Microscope,
  PackageCheck,
  Plus,
  ScanLine,
  ShieldCheck,
  Truck,
} from "lucide-react";

/* ==========================================
   METADATA
========================================== */

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Pep Dept., our commitment to research peptides, transparent analytical documentation, responsible sourcing, and the scientific community.",
};

/* ==========================================
   BRAND PRINCIPLES
========================================== */

const principles = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    mobileTitle: "Quality",
  },
  {
    icon: Microscope,
    title: "Scientific Precision",
    mobileTitle: "Precision",
  },
  {
    icon: FileCheck2,
    title: "Transparent Records",
    mobileTitle: "Transparency",
  },
];

/* ==========================================
   RESEARCH COMMUNITY
========================================== */

const community = [
  {
    icon: GraduationCap,
    title: "Academic Researchers",
  },
  {
    icon: Microscope,
    title: "Independent Labs",
  },
  {
    icon: FlaskConical,
    title: "Biotech Innovators",
  },
  {
    icon: Landmark,
    title: "Research Institutions",
  },
];

/* ==========================================
   QUALITY STANDARDS
========================================== */

const standards = [
  {
    icon: FlaskConical,
    title: "Compound Purity",
    description:
      "Purity is an important consideration when selecting research materials. We emphasize access to available analytical information so researchers can evaluate compounds against the requirements of their work.",
  },
  {
    icon: Fingerprint,
    title: "Product Identity",
    description:
      "Clear product identification, specifications, and labeling help researchers distinguish between compounds and select the appropriate materials for their laboratory requirements.",
  },
  {
    icon: ScanLine,
    title: "Batch-Level Traceability",
    description:
      "Batch and lot information helps connect individual research products with their supporting documentation, making it easier to review and maintain accurate laboratory records.",
  },
  {
    icon: FileCheck2,
    title: "Certificates of Analysis",
    description:
      "Our COA library provides access to available Certificates of Analysis and supporting laboratory documentation. Researchers can review relevant reports and compare batch information before conducting their work.",
  },
];

/* ==========================================
   RESEARCH APPLICATIONS
========================================== */

const applications = [
  {
    title: "Cellular Signaling",
    description:
      "Research into cellular communication, signaling pathways, and molecular responses.",
  },
  {
    title: "Metabolic Research",
    description:
      "Investigation of metabolic regulation, cellular energy, and biochemical processes.",
  },
  {
    title: "Structural Biology",
    description:
      "Exploration of molecular structures, extracellular matrices, and structural interactions.",
  },
  {
    title: "Protein Interactions",
    description:
      "Laboratory studies involving protein interactions, receptor binding, and molecular recognition.",
  },
  {
    title: "Biochemical Pathways",
    description:
      "Research into enzymatic activity, regulatory mechanisms, and biochemical pathways.",
  },
  {
    title: "Experimental Models",
    description:
      "Scientific investigation across a range of controlled laboratory and in-vitro models.",
  },
];

/* ==========================================
   CUSTOMER EXPERIENCE
========================================== */

const experience = [
  {
    icon: PackageCheck,
    title: "Careful Packaging",
    description:
      "Protective packaging designed to help preserve product integrity throughout transit.",
  },
  {
    icon: Truck,
    title: "Domestic Fulfillment",
    description:
      "US shipping options with clear delivery information and available shipment tracking.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Assistance with product information, order inquiries, and research documentation.",
  },
];

/* ==========================================
   SHARED STYLES
========================================== */

const goldText =
  "bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent";

const sectionTitle =
  "font-heading text-[clamp(2rem,3.7vw,3.35rem)] leading-[1.12] font-bold tracking-[-0.055em] text-[#211D18]";

const bodyText =
  "font-sans text-[15px] leading-[1.85] font-normal text-[#655B4D] sm:text-[16px]";

const eyebrow =
  "font-sans text-[11px] font-bold tracking-[0.18em] text-[#896531] uppercase sm:text-xs";

/* ==========================================
   ABOUT PAGE
========================================== */

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white font-sans text-[#29251F]">
      {/* ==========================================
          HERO
      ========================================== */}

      <section
        aria-labelledby="about-heading"
        className="px-4 pt-[calc(var(--header-offset,88px)+20px)] sm:px-6 lg:px-8 lg:pt-[calc(var(--header-offset,88px)+24px)]"
      >
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[26px] border border-[#E9DFCE] bg-[#F8F1E5] sm:rounded-[34px] lg:rounded-[40px]">
          {/* Desktop Banner */}

          <Image
            src="/assets-d/about-banner.png"
            alt=""
            fill
            priority
            unoptimized
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="hidden object-cover object-right lg:block"
          />

          {/* Mobile Banner */}

          <Image
            src="/assets-d/about-banner-mobile.png"
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-bottom lg:hidden"
          />

          {/* Mobile Readability */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#FCF8F0]/90 via-[#FCF8F0]/10 to-transparent lg:hidden"
          />

          {/* Desktop Readability */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-[#FCF8F0]/55 via-transparent to-transparent lg:block"
          />

          {/* Hero Content */}

          <div className="relative z-10 flex min-w-0 flex-col items-center px-5 pt-9 pb-[72vw] text-center sm:px-10 sm:pt-12 sm:pb-[52vw] lg:min-h-[470px] lg:items-start lg:justify-center lg:px-14 lg:py-14 lg:text-left xl:min-h-[510px] xl:px-16">
            <div className="w-full max-w-[570px]">
              {/* Heading */}

              <h1
                id="about-heading"
                data-aos="fade-up"
                data-aos-delay="80"
                className="section-heading"
              >
                Research driven.
                <span className={`block ${goldText}`}>Pep Dept.</span>
              </h1>

              {/* Description */}

              <p
                data-aos="fade-up"
                data-aos-delay="150"
                className="mx-auto mt-5 max-w-[465px] font-sans text-[15px] leading-[1.8] font-medium text-[#5F5444] sm:text-[17px] lg:mx-0"
              >
                We bring together research peptides, clear documentation, and
                dependable support for the people behind scientific discovery.
              </p>

              {/* CTA */}

              <div
                data-aos="fade-up"
                data-aos-delay="220"
                className="mt-7 flex justify-center lg:justify-start"
              >
                <Link
                  href="#our-story"
                  className="btn-primary h-[52px] min-w-[205px] px-7 text-[15px]"
                >
                  Get to Know Us
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            BRAND PRINCIPLES
        ========================================== */}

        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-3 divide-x divide-[#E8DECD] py-6 sm:py-8 lg:py-9">
            {principles.map(({ icon: Icon, title, mobileTitle }, index) => (
              <div
                key={title}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className="group flex min-w-0 flex-col items-center justify-center gap-2 px-1 text-center sm:flex-row sm:gap-3 sm:px-4"
              >
                <Icon
                  size={24}
                  strokeWidth={1.55}
                  aria-hidden="true"
                  className="shrink-0 text-[#A48250] transition-transform duration-500 group-hover:-translate-y-1 sm:size-7"
                />

                <h2 className="font-heading text-[12px] font-bold tracking-[-0.025em] text-[#352B1D] sm:text-[16px] lg:text-[18px]">
                  <span className="sm:hidden">{mobileTitle}</span>

                  <span className="hidden sm:inline">{title}</span>
                </h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          OUR STORY
      ========================================== */}

      <section
        id="our-story"
        aria-labelledby="story-heading"
        className="scroll-mt-[calc(var(--header-offset,88px)+20px)] px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-9 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 xl:gap-24">
            {/* Editorial Photography */}

            <figure
              data-aos="fade-up"
              className="group relative order-2 min-w-0 lg:order-1"
            >
              <div className="relative aspect-[1/1.05] overflow-hidden rounded-[26px] bg-[#F4E9D8] sm:aspect-[1/0.9] sm:rounded-[34px] lg:aspect-[1/1.12]">
                <Image
                  src="/assets-d/research-gate.png"
                  alt="Pep Dept. research peptide vials"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-[1.045]"
                />

                {/* Bottom Glass Caption */}

                <figcaption className="absolute inset-x-3 bottom-3 rounded-[19px] border border-white/80 bg-white/65 px-5 py-4 shadow-[0_5px_20px_rgba(110,79,30,0.06)] backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:rounded-[23px] sm:px-6 sm:py-5">
                  <p className="font-heading text-[17px] leading-snug font-bold tracking-[-0.035em] text-[#29251F] sm:text-[21px]">
                    Made for research.
                    <span className="block text-[#805D2D]">
                      Crafted with precision.
                    </span>
                  </p>
                </figcaption>
              </div>
            </figure>

            {/* Story Content */}

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="order-1 min-w-0 lg:order-2"
            >
              <h2 id="story-heading" className={sectionTitle}>
                A clear mission.
                <span className={`block ${goldText}`}>A shared vision.</span>
              </h2>

              <p className={`mt-5 ${bodyText}`}>
                At Pep Dept., our mission is simple. Make research peptides and
                supporting documentation more accessible to the scientific
                community.
              </p>

              <p className={`mt-4 ${bodyText}`}>
                We believe researchers should be able to understand what they
                are purchasing, review the available analytical information, and
                find support when they need it.
              </p>

              {/* Research Community */}

              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-[#E9DFCE] py-6 sm:gap-x-6 sm:gap-y-5">
                {community.map(({ icon: Icon, title }) => (
                  <div
                    key={title}
                    className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
                  >
                    <Icon
                      size={21}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="shrink-0 text-[#A48250] transition-transform duration-300 group-hover:-translate-y-0.5"
                    />

                    <span className="font-sans text-[13px] leading-snug font-semibold text-[#493C2A] sm:text-[15px]">
                      {title}
                    </span>
                  </div>
                ))}
              </div>

              <p className={`mt-6 ${bodyText}`}>
                From independent laboratories to established research
                institutions, we aim to support the people asking new questions,
                investigating complex systems, and advancing scientific
                understanding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          BRAND STATEMENT
      ========================================== */}

      <section
        aria-label="Our commitment"
        className="px-4 py-5 sm:px-6 lg:px-8 lg:py-8"
      >
        <div className="relative mx-auto max-w-7xl border-y border-[#E9DFCE] py-10 sm:py-14 lg:py-16">
          <blockquote
            data-aos="fade-up"
            className="mx-auto max-w-5xl text-center"
          >
            <p className="font-heading text-[clamp(1.65rem,3.5vw,3.2rem)] leading-[1.3] font-bold tracking-[-0.05em] text-[#211D18]">
              Made for research.
              <br className="sm:hidden" />{" "}
              <span className={goldText}>Crafted with precision.</span>
              <span className="block">Delivered with confidence.</span>
            </p>
          </blockquote>
        </div>
      </section>

      {/* ==========================================
          QUALITY & TRANSPARENCY
      ========================================== */}

      <section
        aria-labelledby="quality-heading"
        className="px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
          {/* Quality Information */}

          <div data-aos="fade-up" className="min-w-0">
            <h2 id="quality-heading" className={sectionTitle}>
              Quality you can
              <span className={`block ${goldText}`}>look into.</span>
            </h2>

            <p className={`mt-5 max-w-[540px] ${bodyText}`}>
              Research starts with understanding the materials involved. Our
              approach emphasizes clear specifications, accessible
              documentation, and visibility into available batch-level
              information.
            </p>

            {/* Quality Accordion */}

            <div className="mt-7 divide-y divide-[#E9DFCE] border-y border-[#E9DFCE]">
              {standards.map(({ icon: Icon, title, description }, index) => (
                <details
                  key={title}
                  name="quality-standards"
                  open={index === 0}
                  className="group/quality"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 transition-colors duration-300 [&::-webkit-details-marker]:hidden">
                    <span className="flex min-w-0 items-center gap-3.5">
                      <Icon
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="shrink-0 text-[#A48250] transition-colors duration-300 group-open/quality:text-[#805D2D]"
                      />

                      <span className="font-heading text-[16px] font-bold tracking-[-0.035em] text-[#29251F] transition-colors duration-300 group-hover/quality:text-[#896531] sm:text-[18px]">
                        {title}
                      </span>
                    </span>

                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#E5D8C0] bg-[#FCF8F0] text-[#896531] transition-all duration-500 group-open/quality:rotate-45 group-open/quality:border-[#D9B77F] group-open/quality:bg-[#EAD1A7] group-open/quality:text-[#49371F]">
                      <Plus size={17} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </summary>

                  <div className="pr-3 pb-5 pl-[36px] sm:pr-12">
                    <p className="font-sans text-[14px] leading-[1.85] text-[#655B4D] sm:text-[15px]">
                      {description}
                    </p>
                  </div>
                </details>
              ))}
            </div>

            <Link
              href="/coa"
              className="btn-primary mt-7 h-[52px] min-w-[215px] px-7 text-[15px]"
            >
              Explore COA Library
            </Link>
          </div>

          {/* Laboratory Photography */}

          <figure
            data-aos="fade-up"
            data-aos-delay="100"
            className="group relative min-w-0"
          >
            <div className="relative aspect-[1/1.05] overflow-hidden rounded-[26px] border border-[#E9DFCE] bg-[#F6EFE2] sm:aspect-[1/0.85] sm:rounded-[34px] lg:aspect-[1/1.2]">
              <Image
                src="/assets-d/lab.png"
                alt="Scientific laboratory and analytical research equipment"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-[1.045]"
              />

              {/* Image Caption */}

              <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-[20px] border border-white/80 bg-white/75 p-4 shadow-[0_8px_25px_rgba(110,79,30,0.08)] backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:p-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[15px] border border-[#E6D4B3] bg-[#F8EDD8] text-[#896531]">
                    <FileCheck2
                      size={24}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>

                  <div>
                    <p className="font-heading text-[16px] font-bold tracking-[-0.035em] text-[#29251F] sm:text-[18px]">
                      Precision in the details.
                    </p>

                    <p className="mt-1 font-sans text-[13px] font-medium text-[#655743] sm:text-sm">
                      Batch-specific documentation
                    </p>
                  </div>
                </div>

                <Link
                  href="/coa"
                  aria-label="Explore Certificates of Analysis"
                  className="group/arrow flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#EAD1A7] to-[#D9B77F] text-[#49371F] transition-all duration-300 hover:shadow-md sm:size-11"
                >
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover/arrow:rotate-12"
                  />
                </Link>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* ==========================================
          RESEARCH APPLICATIONS
      ========================================== */}

      <section
        aria-labelledby="applications-heading"
        className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
      >
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#E9DFCE] bg-linear-to-br from-[#FBF6ED] via-[#FCF9F3] to-[#F6EAD6] px-5 py-9 sm:rounded-[36px] sm:px-9 sm:py-12 lg:px-14 lg:py-16">
          {/* Section Header */}

          <div
            data-aos="fade-up"
            className="grid items-end gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#B99762]" />

                <span className={eyebrow}>What We Offer</span>
              </div>

              <h2 id="applications-heading" className={sectionTitle}>
                Supporting
                <span className={`block ${goldText}`}>scientific inquiry.</span>
              </h2>
            </div>

            <p className={`max-w-[540px] lg:ml-auto ${bodyText}`}>
              Our collection of research peptides supports a range of scientific
              investigations across molecular biology, biochemistry, and
              controlled laboratory applications.
            </p>
          </div>

          {/* Research Areas */}

          <div className="mt-8 grid border-t border-[#E3D5BB] sm:mt-10 md:grid-cols-2 md:gap-x-10 lg:gap-x-16">
            {applications.map(({ title, description }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-delay={(index % 2) * 80}
                className="group flex min-w-0 items-start gap-4 border-b border-[#E3D5BB] py-6 sm:gap-5 sm:py-8"
              >
                {/* Number */}

                <span className="shrink-0 font-heading text-[22px] leading-tight font-bold tracking-[-0.055em] text-[#AC8A55] tabular-nums transition-colors duration-300 group-hover:text-[#805D2D] sm:text-[28px]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 transition-transform duration-500 ease-out motion-safe:group-hover:translate-x-1">
                  <h3 className="font-heading text-[18px] leading-tight font-bold tracking-[-0.04em] text-[#29251F] sm:text-[21px]">
                    {title}
                  </h3>

                  <p className="mt-2 max-w-[420px] font-sans text-[14px] leading-[1.75] text-[#655B4D] sm:text-[15px]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Research Disclaimer */}

          <div className="mt-7 flex items-start gap-3 sm:mt-9 sm:items-center">
            <ShieldCheck
              size={22}
              strokeWidth={1.6}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#896531] sm:mt-0"
            />

            <p className="font-sans text-[13px] leading-[1.8] text-[#655743] sm:text-[14px]">
              <strong className="font-bold text-[#352B1D]">
                Research Use Only.
              </strong>{" "}
              All products are supplied exclusively for scientific and
              laboratory research. They are not intended for human consumption,
              veterinary use, or clinical applications.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          OUR COMMITMENT
      ========================================== */}

      <section
        aria-labelledby="commitment-heading"
        className="px-4 pb-8 sm:px-6 lg:px-8 "
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24">
          {/* Commitment Content */}

          <div data-aos="fade-up" className="min-w-0">
            <h2 id="commitment-heading" className={sectionTitle}>
              Beyond the
              <span className={`block ${goldText}`}>product itself.</span>
            </h2>

            <p className={`mt-5 max-w-[500px] ${bodyText}`}>
              Choosing a research supplier involves more than selecting a
              compound. It also means understanding the documentation, knowing
              how an order will be handled, and having someone to contact when
              questions arise.
            </p>

            <p className={`mt-4 max-w-[500px] ${bodyText}`}>
              At Pep Dept., we bring these details together to create a
              straightforward experience from your first inquiry to delivery.
            </p>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2.5 border-b border-[#C6A36A] pb-1 font-sans text-[15px] font-bold text-[#805D2D] transition-colors duration-300 hover:border-[#352B1D] hover:text-[#352B1D]"
            >
              Connect With Our Team
              <ArrowUpRight
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Fulfillment & Support */}

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="relative min-w-0"
          >
            {/* Connecting Line */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-8 bottom-8 left-[27px] w-px bg-linear-to-b from-[#D9B77F] via-[#E6D5B8] to-[#D9B77F] sm:left-[31px]"
            />

            <div className="relative space-y-8 sm:space-y-10">
              {experience.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="group flex min-w-0 items-start gap-5 sm:gap-6"
                >
                  <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full border border-[#E5D4B5] bg-[#FFFDF9] text-[#896531] shadow-[0_4px_14px_rgba(137,100,42,0.06)] transition-all duration-500 group-hover:border-[#C6A36A] group-hover:bg-[#F7ECD7] sm:size-16">
                    <Icon
                      size={25}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="transition-transform duration-500 motion-safe:group-hover:scale-110"
                    />
                  </span>

                  <div className="min-w-0 pt-1">
                    <h3 className="font-heading text-[19px] font-bold tracking-[-0.04em] text-[#29251F] sm:text-[22px]">
                      {title}
                    </h3>

                    <p className="mt-2 max-w-md font-sans text-[15px] leading-[1.8] text-[#655B4D]">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

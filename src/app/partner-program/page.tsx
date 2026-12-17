"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  FileCheck2,
  Gift,
  Handshake,
  Link2,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

const tiers = [
  {
    name: "Associate",
    rate: 10,
    minimum: 0,
    range: "Under $2,500 / month",
    perks: [
      "Personal referral link",
      "Approved brand assets",
      "Available COA access",
    ],
  },
  {
    name: "Partner",
    rate: 12.5,
    minimum: 2500,
    range: "$2,500–$9,999 / month",
    perks: [
      "All Associate benefits",
      "Audience discount code*",
      "Priority partner support",
    ],
  },
  {
    name: "Senior",
    rate: 15,
    minimum: 10000,
    range: "$10,000–$49,999 / month",
    perks: [
      "All Partner benefits",
      "Dedicated account contact",
      "Early product updates",
    ],
  },
  {
    name: "Laboratory",
    rate: 18,
    minimum: 50000,
    range: "$50,000+ / month",
    perks: [
      "All Senior benefits",
      "Co-branded materials*",
      "Custom volume discussions",
    ],
  },
];

const benefits = [
  {
    icon: BarChart3,
    title: "Referral Insights",
    description:
      "Monitor qualifying referrals, sales, and estimated partner earnings.",
  },
  {
    icon: Link2,
    title: "Your Own Link",
    description:
      "Share a dedicated referral link with your research community.",
  },
  {
    icon: FileCheck2,
    title: "COA Access",
    description:
      "Explore available analytical reports and batch-specific research documentation.",
  },
  {
    icon: Gift,
    title: "Creative Resources",
    description:
      "Access approved brand imagery and useful partner marketing materials.",
  },
  {
    icon: Handshake,
    title: "Partner Assistance",
    description:
      "Get guidance on partnership requirements and program-related questions.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Growth",
    description:
      "Build partnerships aligned with appropriate laboratory research-use guidelines.",
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

function EarningsCalculator() {
  const [referralSales, setReferralSales] = useState(5000);
  const activeTier =
    [...tiers].reverse().find((tier) => referralSales >= tier.minimum) ||
    tiers[0];
  const commission = (referralSales * activeTier.rate) / 100;
  const percentage = (referralSales / 50000) * 100;

  return (
    <section
      id="earnings"
      aria-labelledby="earnings-heading"
      data-aos="fade-up"
      className="relative mx-auto w-full max-w-[540px] scroll-mt-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-3xl bg-linear-to-br from-accent via-primary/20 to-primary/40"
      />
      <div className="relative rounded-3xl border border-primary/15 bg-white p-5 sm:p-7">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Wallet size={23} strokeWidth={1.7} />
            </span>
            <div>
              <h2
                id="earnings-heading"
                className="font-heading text-lg font-bold text-secondary"
              >
                Earnings Calculator
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Explore your referral potential.
              </p>
            </div>
          </div>
          <span className="rounded-full bg-accent-light px-2.5 py-1 text-[10px] font-semibold text-primary">
            Estimate
          </span>
        </header>
        <div className="relative isolate mt-6 overflow-hidden rounded-2xl bg-linear-to-br from-accent-light via-accent to-primary/20 p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
          />
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-secondary">
              Estimated Monthly Earnings
            </p>
            <TrendingUp size={23} strokeWidth={1.6} className="text-primary" />
          </div>
          <p
            aria-live="polite"
            className="mt-3 font-heading text-[clamp(2.5rem,5vw,3.5rem)] font-bold leading-none tracking-tight text-primary-dark"
          >
            {formatCurrency(commission)}
          </p>
        </div>
        <div className="mt-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="referral-sales"
              className="text-sm font-semibold text-secondary"
            >
              Monthly Referral Sales
            </label>
            <span className="font-heading font-bold text-primary">
              {formatCurrency(referralSales)}
            </span>
          </div>
          <input
            id="referral-sales"
            type="range"
            min={0}
            max={50000}
            step={100}
            value={referralSales}
            onChange={(event) => setReferralSales(Number(event.target.value))}
            aria-valuetext={formatCurrency(referralSales)}
            className="mt-5 block h-2 w-full cursor-pointer appearance-none rounded-full accent-primary [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            style={{
              background: `linear-gradient(to right, var(--color-primary) ${percentage}%, var(--color-accent) ${percentage}%)`,
            }}
          />
          <div className="mt-3 flex justify-between text-[11px] text-muted">
            <span>$0</span>
            <span>$25,000</span>
            <span>$50,000</span>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-2 divide-x divide-border border-t border-border pt-5">
          <div>
            <dt className="text-xs text-muted">Commission Rate</dt>
            <dd className="mt-1 font-heading text-2xl font-bold text-secondary">
              {activeTier.rate}%
            </dd>
          </div>
          <div className="pl-5">
            <dt className="text-xs text-muted">Partner Level</dt>
            <dd className="mt-1 font-heading text-xl font-bold text-secondary">
              {activeTier.name}
            </dd>
          </div>
        </dl>
        <p className="mt-5 text-[11px] leading-relaxed text-muted">
          Illustrative estimates on qualifying sales, subject to program
          approval and terms.
        </p>
      </div>
    </section>
  );
}

function PartnerHero() {
  return (
    <header className="relative isolate overflow-hidden bg-white px-4 pt-[calc(var(--header-offset,88px)+32px)] pb-14 sm:px-6 lg:px-8 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_85%_45%,var(--color-primary)_0%,transparent_70%)] opacity-10"
      />
      <div
        aria-hidden="true"
        className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div data-aos="fade-up" className="text-center lg:text-left">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-accent-light px-3 py-1.5 text-xs font-semibold text-primary">
            <Handshake size={15} strokeWidth={1.7} /> Pursuit Partner Program
          </p>
          <h1 className="font-heading text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.04em] text-secondary">
            Shared Vision. <span className="text-primary">Greater Reach.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-[1.8] text-muted sm:text-base lg:mx-0">
            Connect your research community with Pursuit Biolabs and explore
            commission opportunities through qualifying referrals.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link href="/contact" className="btn-primary">
              Become a Partner <ArrowUpRight size={17} />
            </Link>
            <a
              href="#commission-tiers"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary/20 bg-white px-5 text-sm font-semibold text-primary transition-colors hover:bg-accent sm:h-13 sm:px-7"
            >
              View Commission Tiers
            </a>
          </div>
          <dl className="mx-auto mt-8 grid max-w-lg grid-cols-3 divide-x divide-primary/15 rounded-2xl border border-primary/15 bg-linear-to-br from-accent-light via-white to-accent px-3 py-5 sm:px-5 sm:py-6 lg:mx-0">
            {[
              ["18%", "Top example rate"],
              ["04", "Partner levels"],
              ["01", "Referral link"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="group flex flex-col items-center px-2 text-center"
              >
                <dd className="bg-linear-to-br from-primary-light to-primary-dark bg-clip-text font-heading text-3xl font-extrabold leading-none tracking-tight text-transparent sm:text-4xl">
                  {value}
                </dd>

                <dt className="mt-2 font-sans text-[11px] font-medium leading-tight text-muted sm:text-sm">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
        <EarningsCalculator />
      </div>
    </header>
  );
}

function CommissionCard({
  tier,
  index,
}: {
  tier: (typeof tiers)[number];
  index: number;
}) {
  const featured = index === tiers.length - 1;
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="group relative isolate flex h-full min-w-0 pb-2 pr-2"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 -z-10 rounded-2xl bg-linear-to-br from-accent via-primary/20 to-primary/45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 motion-reduce:transform-none"
      />
      <article
        className={`relative flex w-full min-w-0 flex-col rounded-2xl border p-5 transition-colors duration-300 sm:p-6 ${featured ? "border-primary/25 bg-linear-to-br from-white to-accent" : "border-border bg-white group-hover:border-primary/30"}`}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-xl font-bold text-secondary">
            {tier.name}
          </h3>
        </div>
        <p className="mt-5 font-heading text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none tracking-tighter text-primary">
          {tier.rate}
          <span className="text-2xl">%</span>
        </p>
        <p className="mt-2 text-xs text-muted">Illustrative commission rate</p>
        <div className="mt-5 border-y border-primary/10 py-4">
          <p className="text-[11px] text-muted">Monthly qualifying sales</p>
          <p className="mt-1 text-sm font-semibold text-secondary">
            {tier.range}
          </p>
        </div>
        <ul className="mt-5 flex-1 space-y-3">
          {tier.perks.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-2 text-sm leading-relaxed text-secondary"
            >
              <Check
                size={16}
                strokeWidth={2}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              {perk}
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className={
            featured
              ? "btn-primary mt-7 w-full px-3!"
              : "mt-7 inline-flex h-12 w-full items-center justify-center rounded-full border border-primary/20 bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary hover:text-white"
          }
        >
          Become a Partner
        </Link>
      </article>
    </div>
  );
}

function CommissionTiers() {
  return (
    <section
      id="commission-tiers"
      aria-labelledby="commission-heading"
      className="scroll-mt-32 px-4 sm:px-6 lg:px-8 "
    >
      <div className="mx-auto max-w-7xl">
        <header data-aos="fade-up" className="text-center">
          <h2 id="commission-heading" className="section-heading">
            Your Reach. <span className="text-primary">Your Rewards.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            Four illustrative partner levels, with benefits that grow alongside
            qualifying referrals.
          </p>
        </header>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {tiers.map((tier, index) => (
            <CommissionCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/10 bg-accent-light p-4">
          <ShieldCheck
            size={19}
            strokeWidth={1.7}
            className="mt-0.5 shrink-0 text-primary"
          />
          <p className="text-xs leading-relaxed text-muted">
            Rates and benefits are illustrative. Final eligibility, commission
            terms, discount codes and partner resources are subject to the
            approved partner agreement.
          </p>
        </div>
      </div>
    </section>
  );
}

function PartnerBenefits() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      <div className="mx-auto max-w-7xl">
        <header data-aos="fade-up" className="text-center">
          <h2 id="benefits-heading" className="section-heading">
            More Than <span className="text-primary">a Referral.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            Resources and support for responsible research partnerships.
          </p>
        </header>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="group relative isolate flex h-full min-w-0 pb-2 pr-2"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 -z-10 rounded-2xl bg-linear-to-br from-accent via-primary/15 to-primary/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 motion-reduce:transform-none"
              />
              <article className="relative flex w-full flex-col rounded-2xl border border-border bg-white p-5 transition-colors duration-300 group-hover:border-primary/30 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-light text-primary transition-colors group-hover:bg-accent">
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-secondary transition-colors group-hover:text-primary sm:text-xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-[1.75] text-muted">
                  {description}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PartnerProgramPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <PartnerHero />
      <CommissionTiers />
      <PartnerBenefits />
    </main>
  );
}

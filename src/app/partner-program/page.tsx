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

/* ==========================================
   INTERACTIVE EARNINGS METER
========================================== */

function EarningsMeter({
  percentage,
  commission,
}: {
  percentage: number;
  commission: number;
}) {
  const totalSegments = 65;

  const centerX = 200;
  const centerY = 190;

  const radius = 162;

  const normalized = Math.min(100, Math.max(0, percentage));

  const angle = 180 + (normalized / 100) * 180;

  const radians = (angle * Math.PI) / 180;

  const indicatorX = centerX + radius * Math.cos(radians);
  const indicatorY = centerY + radius * Math.sin(radians);

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      {/* Ambient Light */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[15%] bottom-0 h-[85%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,209,167,0.32)_0%,transparent_72%)]"
      />

      <svg
        viewBox="0 0 400 220"
        aria-hidden="true"
        className="relative block h-auto w-full overflow-visible"
      >
        <defs>
          {/* Gold Progress Gradient */}

          <linearGradient
            id="earnings-progress"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#E5C896" />
            <stop offset="45%" stopColor="#CBA56A" />
            <stop offset="100%" stopColor="#896531" />
          </linearGradient>

          {/* Marker Gradient */}

          <linearGradient
            id="earnings-marker"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#D9B77F" />
            <stop offset="100%" stopColor="#896531" />
          </linearGradient>

          {/* Marker Shadow */}

          <filter
            id="earnings-shadow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="4"
              floodColor="#896531"
              floodOpacity="0.25"
            />
          </filter>
        </defs>

        {/* Outer Decorative Arc */}

        <path
          d="M 14 190 A 186 186 0 0 1 386 190"
          fill="none"
          stroke="#E9DFCE"
          strokeWidth="1"
        />

        {/* Background Arc */}

        <path
          d="M 38 190 A 162 162 0 0 1 362 190"
          fill="none"
          stroke="#F0E9DC"
          strokeWidth="24"
          strokeLinecap="round"
        />

        {/* Animated Gold Arc */}

        <path
          d="M 38 190 A 162 162 0 0 1 362 190"
          fill="none"
          stroke="url(#earnings-progress)"
          strokeWidth="24"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - normalized}
          opacity={normalized === 0 ? 0 : 1}
          className="transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
        />

        {/* Precision Meter Segments */}

        {Array.from({ length: totalSegments }).map((_, index) => {
          const segmentProgress = index / (totalSegments - 1);

          const segmentAngle = Math.PI + segmentProgress * Math.PI;

          const isMajor = index % 8 === 0;

          const innerRadius = 149;
          const outerRadius = 175;

          const x1 = centerX + innerRadius * Math.cos(segmentAngle);
          const y1 = centerY + innerRadius * Math.sin(segmentAngle);

          const x2 = centerX + outerRadius * Math.cos(segmentAngle);
          const y2 = centerY + outerRadius * Math.sin(segmentAngle);

          return (
            <line
              key={index}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#FFFDF9"
              strokeWidth={isMajor ? 3.5 : 2}
            />
          );
        })}

        {/* Inner Measurement Ticks */}

        {Array.from({ length: 33 }).map((_, index) => {
          const tickAngle = Math.PI + (index / 32) * Math.PI;

          const isMajor = index % 4 === 0;

          const innerRadius = isMajor ? 132 : 136;
          const outerRadius = 141;

          return (
            <line
              key={index}
              x1={centerX + innerRadius * Math.cos(tickAngle)}
              y1={centerY + innerRadius * Math.sin(tickAngle)}
              x2={centerX + outerRadius * Math.cos(tickAngle)}
              y2={centerY + outerRadius * Math.sin(tickAngle)}
              stroke={isMajor ? "#B99A68" : "#DBCFBA"}
              strokeWidth={isMajor ? 1.6 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {/* Moving Indicator */}

        <g
          style={{
            transform: `translate(${indicatorX}px, ${indicatorY}px)`,
          }}
          className="transition-transform duration-300 ease-out motion-reduce:transition-none"
        >
          <circle r="15" fill="#C6A36A" opacity="0.16" />

          <circle
            r="10"
            fill="#FFFFFF"
            stroke="#D9B77F"
            strokeWidth="1.5"
            filter="url(#earnings-shadow)"
          />

          <circle r="5.5" fill="url(#earnings-marker)" />
        </g>

        {/* Meter Limits */}

        <text
          x="38"
          y="218"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#81735E"
          className="font-sans"
        >
          $0
        </text>

        <text
          x="362"
          y="218"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#81735E"
          className="font-sans"
        >
          $50K
        </text>
      </svg>

      {/* Center Earnings Content */}

      <div className="pointer-events-none absolute inset-x-0 bottom-[12%] flex flex-col items-center justify-center text-center">
        <span className="font-sans text-[10px] font-semibold tracking-[0.09em] text-[#81735E] uppercase sm:text-[12px]">
          Est. Monthly Earnings
        </span>

        <p
          aria-live="polite"
          className="mt-2 font-heading text-[clamp(1.75rem,7vw,3.2rem)] leading-none font-extrabold tracking-[-0.065em] text-[#211D18] tabular-nums"
        >
          {formatCurrency(commission)}
        </p>

        <span className="mt-2 font-sans text-[11px] font-medium text-[#896531] sm:text-[13px]">
          Per month
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   EARNINGS CALCULATOR
========================================== */

interface EarningsCalculatorProps {
  referralSales: number;
  setReferralSales: (value: number) => void;
  activeTier: (typeof tiers)[number];
}

function EarningsCalculator({
  referralSales,
  setReferralSales,
  activeTier,
}: EarningsCalculatorProps) {
  const commission = (referralSales * activeTier.rate) / 100;

  const percentage = (referralSales / 50000) * 100;

  return (
    <section
      id="earnings"
      aria-labelledby="earnings-heading"
      data-aos="fade-up"
      data-aos-delay="150"
      className="relative mx-auto w-full max-w-[550px] scroll-mt-32"
    >
      {/* Background Lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 -z-10 rounded-[45px] bg-[#EAD1A7]/30 blur-3xl"
      />

      {/* Main Calculator */}

      <div className="relative isolate overflow-hidden rounded-[28px] border border-[#E7DCC8] bg-[#FFFDF9]/95 p-5 shadow-[0_20px_60px_rgba(112,80,30,0.10),0_4px_12px_rgba(112,80,30,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl sm:rounded-[34px] sm:p-7">
        {/* Soft Ambient Highlight */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 -z-10 size-[350px] rounded-full bg-[radial-gradient(circle,rgba(234,209,167,0.32)_0%,transparent_70%)]"
        />

        {/* Calculator Header */}

        <header className="flex items-center justify-between gap-3">
          <div>
            <h2
              id="earnings-heading"
              className="font-heading text-[20px] leading-tight font-bold tracking-[-0.04em] text-[#211D18] sm:text-[24px]"
            >
              Earnings Calculator
            </h2>

            <p className="mt-1 font-sans text-[13px] font-medium text-[#746B5E]">
              Explore your referral potential.
            </p>
          </div>

          <span className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-[#E5D1AC] bg-linear-to-br from-[#FFFDF9] to-[#EAD1A7] text-[#896531]">
            <TrendingUp size={23} strokeWidth={1.7} />
          </span>
        </header>

        {/* Interactive Meter */}

        <div className="mt-6">
          <EarningsMeter percentage={percentage} commission={commission} />
        </div>

        {/* ==========================================
            SALES SLIDER
        ========================================== */}

        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="referral-sales"
              className="font-sans text-[13px] font-semibold text-[#514638] sm:text-[15px]"
            >
              Monthly Referral Sales
            </label>

            <span className="font-heading text-[20px] font-bold tracking-[-0.04em] text-[#896531] tabular-nums sm:text-[24px]">
              {formatCurrency(referralSales)}
            </span>
          </div>

          {/* Range Input */}

          <input
            id="referral-sales"
            type="range"
            min={0}
            max={50000}
            step={100}
            value={referralSales}
            onChange={(event) => setReferralSales(Number(event.target.value))}
            aria-valuetext={formatCurrency(referralSales)}
            className="pep-earnings-slider mt-5 block h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#A48250]"
            style={{
              background: `linear-gradient(to right, #B68A49 0%, #D9B77F ${percentage}%, #EEE6D8 ${percentage}%, #EEE6D8 100%)`,
            }}
          />

          {/* Slider Labels */}

          <div className="mt-3 flex justify-between font-sans text-[11px] font-medium text-[#81735E]">
            <span>$0</span>
            <span>$25,000</span>
            <span>$50,000</span>
          </div>
        </div>

        {/* ==========================================
            COMMISSION DETAILS
        ========================================== */}

        <dl className="mt-6 grid grid-cols-2 divide-x divide-[#E5D5B9] rounded-[20px] border border-[#E9DFCE] bg-linear-to-br from-[#FCF9F3] to-[#F5E9D5] py-4 sm:py-5">
          {/* Commission Rate */}

          <div className="px-3 text-center sm:px-5">
            <dt className="font-sans text-[11px] font-medium text-[#746B5E] sm:text-[13px]">
              Commission Rate
            </dt>

            <dd className="mt-1.5 font-heading text-[25px] leading-tight font-extrabold tracking-[-0.045em] text-[#896531] sm:text-[30px]">
              {activeTier.rate}%
            </dd>
          </div>

          {/* Partner Level */}

          <div className="flex flex-col justify-center px-3 text-center sm:px-5">
            <dt className="font-sans text-[11px] font-medium text-[#746B5E] sm:text-[13px]">
              Partner Level
            </dt>

            <dd className="mt-1.5 font-heading text-[19px] leading-tight font-bold tracking-[-0.04em] text-[#211D18] sm:text-[24px]">
              {activeTier.name}
            </dd>
          </div>
        </dl>

        {/* Disclaimer */}

        <p className="mt-4 text-center font-sans text-[11px] leading-[1.7] font-medium text-[#81735E] sm:text-xs">
          Illustrative estimates on qualifying sales, subject to program
          approval and terms.
        </p>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER HERO
========================================== */

function PartnerHero({
  referralSales,
  setReferralSales,
  activeTier,
}: EarningsCalculatorProps) {
  return (
    <header className="relative isolate overflow-hidden border-b border-[#E9DFCE] bg-[#FCF9F3] px-4 pt-[calc(var(--header-offset,88px)+32px)] pb-12 sm:px-6 lg:px-8 lg:pb-16">
      {/* Background Gradient */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(115deg,#FFFDF9_0%,#FCF9F3_38%,#F8F1E5_72%,#F3E7D2_100%)]"
      />

      {/* Champagne Lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[35%] -right-[15%] -z-20 h-[170%] w-[80%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,183,127,0.32)_0%,transparent_70%)]"
      />

      {/* Scientific Texture */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.20)_0.8px,transparent_0.8px)] [background-size:17px_17px] [mask-image:linear-gradient(to_right,transparent_15%,black_90%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
        {/* Left Content */}

        <div data-aos="fade-up" className="min-w-0 text-center lg:text-left">
          {/* Heading */}

          <h1 className="font-heading text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[1.06] font-bold tracking-[-0.06em] text-[#211D18]">
            Shared Vision.
            <span className="mt-1 block bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text pb-2 text-transparent">
              Greater Reach.
            </span>
          </h1>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-lg font-sans text-[15px] leading-[1.8] font-medium tracking-[-0.015em] text-[#746B5E] sm:text-[17px] lg:mx-0">
            Connect your research community with Pep Dept. and explore
            commission opportunities through qualifying referrals.
          </p>

          {/* Action Buttons */}

          <div className="mt-7 flex flex-nowrap items-center justify-center gap-2 sm:gap-3 lg:justify-start">
            <Link
              href="/contact"
              className="btn-primary h-11! min-w-0! flex-1 px-2! text-[13px]! whitespace-nowrap sm:h-[52px]! sm:flex-none sm:px-7! sm:text-[15px]!"
            >
              Become a Partner
            </Link>

            <a
              href="#commission-tiers"
              className="group inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-[#DCC9A8] bg-white/70 px-2 font-sans text-[13px] font-semibold whitespace-nowrap text-[#49371F] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F5E9D5] sm:h-[52px] sm:flex-none sm:px-6 sm:text-[14px]"
            >
              <span className="sm:hidden">Commission Tiers</span>
              <span className="hidden sm:inline">View Commission Tiers</span>

              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="hidden shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:block"
              />
            </a>
          </div>

          {/* Program Statistics */}

          <dl className="mx-auto mt-9 grid max-w-[500px] grid-cols-3 divide-x divide-[#DFCEB0] border-t border-[#E5D8C1] pt-7 lg:mx-0">
            {[
              ["18%", "Top example rate"],
              ["04", "Partner levels"],
              ["01", "Referral link"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="flex min-w-0 flex-col-reverse items-center px-2 text-center"
              >
                <dt className="mt-2 font-sans text-[11px] leading-snug font-medium text-[#746B5E] sm:text-[13px]">
                  {label}
                </dt>

                <dd className="font-heading text-[30px] leading-none font-bold tracking-[-0.055em] text-[#29251F] sm:text-[38px]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Earnings Meter */}

        <EarningsCalculator
          referralSales={referralSales}
          setReferralSales={setReferralSales}
          activeTier={activeTier}
        />
      </div>
    </header>
  );
}

/* ==========================================
   COMMISSION CARD
========================================== */

function CommissionCard({
  tier,
  index,
  active,
}: {
  tier: (typeof tiers)[number];
  index: number;
  active: boolean;
}) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 80}
      className={`group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[26px] border p-5 transition-all duration-500 sm:p-6 ${
        active
          ? "border-[#C6A36A] bg-linear-to-br from-[#FFFDF9] via-[#FBF3E5] to-[#F1DFC0] shadow-[0_12px_35px_rgba(137,101,49,0.12)]"
          : "border-[#E9DFCE] bg-white shadow-[0_4px_15px_rgba(112,80,30,0.035)] hover:border-[#D6BE94] hover:shadow-[0_10px_25px_rgba(112,80,30,0.08)]"
      }`}
    >
      {/* Active Highlight */}

      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[4px] bg-linear-to-r from-[#EAD1A7] via-[#C6A36A] to-[#896531] transition-opacity duration-500 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle Texture */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 -z-10 h-40 w-40 bg-[radial-gradient(rgba(153,115,58,0.20)_0.8px,transparent_0.8px)] [background-size:13px_13px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]"
      />

      {/* Tier Heading */}

      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-[22px] leading-tight font-bold tracking-[-0.04em] text-[#211D18]">
          {tier.name}
        </h3>

        {/* Tier Indicator */}

        <div
          aria-label={`Level ${index + 1} of ${tiers.length}`}
          className="flex h-6 items-end gap-1"
        >
          {tiers.map((level, levelIndex) => (
            <span
              key={level.name}
              className={`w-1.5 rounded-full transition-colors duration-300 ${
                levelIndex <= index ? "bg-[#B99051]" : "bg-[#E9DFCE]"
              }`}
              style={{
                height: `${8 + levelIndex * 5}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Commission Rate */}

      <div className="mt-6">
        <p className="font-heading text-[52px] leading-none font-extrabold tracking-[-0.065em] text-[#211D18]">
          {tier.rate}

          <span className="ml-1 text-[30px] font-bold text-[#A48250]">%</span>
        </p>

        <p className="mt-2 font-sans text-[13px] font-medium text-[#746B5E]">
          Illustrative commission rate
        </p>
      </div>

      {/* Monthly Requirements */}

      <div className="my-5 border-y border-[#E5D8C1] py-4">
        <p className="font-sans text-[11px] font-semibold tracking-[0.05em] text-[#81735E] uppercase">
          Monthly Qualifying Sales
        </p>

        <p className="mt-1.5 font-sans text-[14px] font-bold text-[#352B1D]">
          {tier.range}
        </p>
      </div>

      {/* Benefits */}

      <ul className="flex-1 space-y-3">
        {tier.perks.map((perk) => (
          <li
            key={perk}
            className="flex items-start gap-2.5 font-sans text-[14px] leading-relaxed font-medium text-[#625747]"
          >
            <span className="mt-0.5 flex size-[19px] shrink-0 items-center justify-center rounded-full bg-[#F0DFC0] text-[#765323]">
              <Check size={12} strokeWidth={2.4} aria-hidden="true" />
            </span>

            {perk}
          </li>
        ))}
      </ul>

      {/* CTA */}

      <Link
        href="/contact"
        className={
          active
            ? "btn-primary mt-7 h-12 w-full px-3! text-[14px]"
            : "mt-7 inline-flex h-12 w-full items-center justify-center rounded-full border border-[#DCC9A8] bg-[#FAF7F0] px-3 font-sans text-[14px] font-bold text-[#49371F] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F0DFC0]"
        }
      >
        Become a Partner
      </Link>
    </article>
  );
}

/* ==========================================
   COMMISSION TIERS
========================================== */

function CommissionTiers({
  activeTier,
}: {
  activeTier: (typeof tiers)[number];
}) {
  return (
    <section
      id="commission-tiers"
      aria-labelledby="commission-heading"
      className="scroll-mt-[calc(var(--header-offset,88px)+24px)] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}

        <header data-aos="fade-up" className="text-center">
          <h2
            id="commission-heading"
            className="section-heading text-[#211D18]"
          >
            Your Reach.{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
              Your Rewards.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-sans text-[15px] leading-relaxed font-medium text-[#746B5E] sm:text-[17px]">
            Four illustrative partner levels, with benefits that grow alongside
            qualifying referrals.
          </p>
        </header>

        {/* Commission Cards */}

        <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {tiers.map((tier, index) => (
            <CommissionCard
              key={tier.name}
              tier={tier}
              index={index}
              active={activeTier.name === tier.name}
            />
          ))}
        </div>

        {/* Program Disclaimer */}

        <div className="mx-auto mt-7 flex max-w-4xl items-start justify-center gap-2.5">
          <ShieldCheck
            size={18}
            strokeWidth={1.7}
            className="mt-0.5 shrink-0 text-[#A48250]"
          />

          <p className="font-sans text-[12px] leading-[1.75] font-medium text-[#746B5E] sm:text-[13px]">
            Rates and benefits are illustrative. Final eligibility, commission
            terms, discount codes and partner resources are subject to the
            approved partner agreement.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER BENEFITS
========================================== */

function PartnerBenefits() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16"
    >
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-[#E7DCC8] bg-linear-to-br from-[#FCF9F3] via-[#FAF5EB] to-[#F3E6CF] px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
        {/* Ambient Highlight */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[550px] rounded-full bg-[radial-gradient(circle,rgba(217,183,127,0.25)_0%,transparent_70%)]"
        />

        {/* Section Header */}

        <header data-aos="fade-up" className="text-center">
          <h2 id="benefits-heading" className="section-heading text-[#211D18]">
            More Than{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
              a Referral.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg font-sans text-[15px] leading-relaxed font-medium text-[#746B5E] sm:text-[17px]">
            Resources and support for responsible research partnerships.
          </p>
        </header>

        {/* Benefits Grid */}

        <div className="mt-9 grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-[#E5D8C1] bg-[#E5D8C1] sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 80}
              className="group relative flex min-w-0 flex-col bg-[#FCF9F3] p-6 transition-colors duration-300 hover:bg-[#FFFDF9] sm:p-7 lg:p-8"
            >
              {/* Icon */}

              <Icon
                size={31}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-[#A48250] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none"
              />

              {/* Title */}

              <h3 className="mt-5 font-heading text-[20px] leading-tight font-bold tracking-[-0.04em] text-[#211D18] sm:text-[22px]">
                {title}
              </h3>

              {/* Description */}

              <p className="mt-2 max-w-sm font-sans text-[14px] leading-[1.8] font-medium text-[#746B5E] sm:text-[15px]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER PROGRAM PAGE
========================================== */

export default function PartnerProgramPage() {
  const [referralSales, setReferralSales] = useState(5000);

  const activeTier =
    [...tiers].reverse().find((tier) => referralSales >= tier.minimum) ||
    tiers[0];

  return (
    <main className="min-h-screen overflow-hidden bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white">
      <PartnerHero
        referralSales={referralSales}
        setReferralSales={setReferralSales}
        activeTier={activeTier}
      />

      <CommissionTiers activeTier={activeTier} />

      <PartnerBenefits />

      {/* Custom Premium Range Slider */}

      <style jsx global>{`
        .pep-earnings-slider::-webkit-slider-thumb {
          appearance: none;
          width: 23px;
          height: 23px;
          border-radius: 50%;
          border: 4px solid #fffdf9;
          background: linear-gradient(135deg, #d9b77f, #896531);
          box-shadow:
            0 0 0 1px #c6a36a,
            0 3px 10px rgba(137, 101, 49, 0.25);
          cursor: grab;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .pep-earnings-slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow:
            0 0 0 5px rgba(198, 163, 106, 0.16),
            0 3px 12px rgba(137, 101, 49, 0.3);
        }

        .pep-earnings-slider:active::-webkit-slider-thumb {
          cursor: grabbing;
          transform: scale(1.1);
        }

        .pep-earnings-slider::-moz-range-thumb {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          border: 4px solid #fffdf9;
          background: linear-gradient(135deg, #d9b77f, #896531);
          box-shadow:
            0 0 0 1px #c6a36a,
            0 3px 10px rgba(137, 101, 49, 0.25);
          cursor: grab;
        }

        .pep-earnings-slider:active::-moz-range-thumb {
          cursor: grabbing;
        }
      `}</style>
    </main>
  );
}

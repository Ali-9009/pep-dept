"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import {
  FileCheck2,
  Check,
  MessageCircle,
  Mail,
  ArrowUpRight,
  Activity,
  Headphones,
} from "lucide-react";

/* ==========================================
   SHOP — ANIMATED RESEARCH CHART
========================================== */

function ShopVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Main Chart Card */}

      <div className="page-hero-float absolute top-5 left-[4%] w-[80%] -rotate-6">
        <div className="relative isolate overflow-hidden rounded-[24px] border border-[#E8DCC7] bg-linear-to-br from-white via-[#FFFDF9] to-[#F8F0E2] p-5 shadow-[0_5px_15px_rgba(112,80,30,0.04),0_20px_45px_-10px_rgba(112,80,30,0.14)]">
          {/* Ambient Highlight */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-[#EAD1A7]/35 blur-3xl"
          />

          {/* Card Heading */}

          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#81735E] uppercase">
            Collection Insights
          </p>

          <h3 className="mt-1.5 font-heading text-lg font-bold tracking-tight text-[#29251F]">
            Research in motion.
          </h3>

          {/* Collection Badge */}

          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#29251F] px-3 py-1.5 text-[10px] font-semibold text-white shadow-sm">
              <Activity size={12} className="text-[#EAD1A7]" />
              Explore Collection
            </span>

            <span className="text-[9px] text-[#81735E]">
              Illustrative chart
            </span>
          </div>

          {/* Animated Chart */}

          <svg
            viewBox="0 0 300 120"
            aria-hidden="true"
            className="mt-4 h-[100px] w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="shop-chart-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#C6A36A" stopOpacity="0.35" />

                <stop offset="100%" stopColor="#C6A36A" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Chart Grid */}

            {[20, 45, 70, 95].map((y) => (
              <line
                key={y}
                x1="0"
                x2="300"
                y1={y}
                y2={y}
                stroke="#896531"
                strokeOpacity="0.13"
                strokeDasharray="4 5"
              />
            ))}

            {/* Gradient Area */}

            <path
              d="M0 110 L40 87 L75 94 L115 58 L153 65 L190 32 L230 43 L270 12 L300 5 L300 120 L0 120 Z"
              fill="url(#shop-chart-gradient)"
              className="page-chart-area"
            />

            {/* Animated Line */}

            <path
              d="M0 110 L40 87 L75 94 L115 58 L153 65 L190 32 L230 43 L270 12 L300 5"
              fill="none"
              stroke="#B48A4D"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              className="page-chart-line"
            />

            {/* Chart Endpoint */}

            <circle cx="300" cy="5" r="8" fill="#C6A36A" opacity="0.2" />

            <circle
              cx="300"
              cy="5"
              r="4"
              fill="#A47B3D"
              className="page-chart-point"
            />
          </svg>

          {/* Footer */}

          <div className="mt-2 flex items-center gap-2 border-t border-[#E9DFCE] pt-3 text-[11px] font-medium text-[#746B5E]">
            <Activity size={14} className="text-[#896531]" />
            Research Collection
          </div>
        </div>
      </div>

      {/* Floating Product */}

      <div className="page-hero-product absolute right-[1%] bottom-2 z-20 h-[90%] w-[46%]">
        <div className="relative size-full rotate-12">
          <Image
            src="/prod-pngs/bpc.png"
            alt=""
            fill
            priority
            draggable={false}
            sizes="220px"
            className="object-contain drop-shadow-[0_18px_24px_rgba(89,60,24,0.18)]"
          />
        </div>
      </div>

      {/* Floating Research Label */}

      <div className="page-hero-float-reverse absolute right-0 bottom-6 z-30 flex items-center gap-2.5 rounded-full border border-[#E9DFCE] bg-white/95 px-4 py-3 shadow-[0_4px_12px_rgba(112,80,30,0.05),0_12px_30px_rgba(112,80,30,0.08)] backdrop-blur-md">
        <span className="relative flex size-2 items-center justify-center">
          <span className="absolute size-full rounded-full bg-[#C6A36A] opacity-50 motion-safe:animate-ping" />

          <span className="relative size-2 rounded-full bg-[#B48A4D]" />
        </span>

        <span className="font-sans text-[10px] font-bold tracking-wider text-[#352B1D] uppercase">
          Research Use Only
        </span>

        <ArrowUpRight size={14} className="text-[#896531]" />
      </div>
    </div>
  );
}

/* ==========================================
   COA — ANIMATED LABORATORY REPORT
========================================== */

const reportRows = [
  "Compound Identification",
  "Analytical Method",
  "Purity Documentation",
  "Batch Information",
];

function CoaVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Background Document */}

      <div className="absolute top-4 left-[16%] h-[85%] w-[65%] rotate-12 rounded-[24px] border border-[#E8DCC7] bg-linear-to-br from-white to-[#F4E7CF] p-5 shadow-[0_8px_25px_rgba(112,80,30,0.08)]">
        <div className="h-2 w-24 rounded-full bg-[#C6A36A]/35" />

        <div className="mt-3 h-1.5 w-full rounded-full bg-[#896531]/10" />

        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#896531]/10" />
      </div>

      {/* Main Certificate */}

      <div className="page-hero-float absolute top-2 left-[8%] w-[72%] -rotate-6">
        <div className="relative isolate overflow-hidden rounded-[24px] border border-[#E8DCC7] bg-linear-to-br from-white via-[#FFFDF9] to-[#F8F0E2] p-5 shadow-[0_5px_15px_rgba(112,80,30,0.04),0_20px_45px_-10px_rgba(112,80,30,0.14)]">
          {/* Ambient Highlight */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-[#EAD1A7]/35 blur-3xl"
          />

          {/* Certificate Heading */}

          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#29251F] text-[#EAD1A7] shadow-sm">
              <FileCheck2 size={23} strokeWidth={1.5} />
            </span>

            <div>
              <p className="font-sans text-[11px] font-semibold tracking-widest text-[#81735E] uppercase">
                Laboratory Report
              </p>

              <h3 className="mt-1 font-heading text-base font-bold tracking-tight text-[#29251F]">
                Certificate of Analysis
              </h3>
            </div>
          </div>

          {/* Report Label */}

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#E9DFCE] bg-[#F8F1E5] px-3 py-2">
            <span className="relative flex size-2 shrink-0 items-center justify-center">
              <span className="absolute size-full rounded-full bg-[#C6A36A] opacity-50 motion-safe:animate-ping" />

              <span className="relative size-1.5 rounded-full bg-[#A47B3D]" />
            </span>

            <span className="text-[10px] font-semibold text-[#896531]">
              Sample report layout
            </span>
          </div>

          {/* Animated Report Rows */}

          <ul className="mt-2 divide-y divide-[#E9DFCE]">
            {reportRows.map((label, index) => (
              <li
                key={label}
                className="flex items-center justify-between gap-3 py-2"
              >
                <span className="font-sans text-[11px] font-medium text-[#49371F]">
                  {label}
                </span>

                <span
                  className="page-report-check flex size-6 shrink-0 items-center justify-center rounded-full border border-[#E6D4B5] bg-[#F5E9D5] text-[#896531]"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <Check size={13} strokeWidth={2} />
                </span>
              </li>
            ))}
          </ul>

          {/* Report Footer */}

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#E9DFCE] pt-3">
            <div className="space-y-1.5">
              <div className="h-1.5 w-20 rounded-full bg-[#C6A36A]/40" />

              <div className="h-1.5 w-12 rounded-full bg-[#896531]/15" />
            </div>

            <span className="text-[10px] font-medium text-[#746B5E]">
              Research Documentation
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   FAQ — ANIMATED CONVERSATION CARDS
========================================== */

function FaqVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Background Question Card */}

      <div className="page-hero-float-reverse absolute top-3 right-[3%] w-[82%] rotate-6">
        <div className="rounded-[24px] border border-[#E8DCC7] bg-linear-to-br from-white to-[#F8F0E2] p-4 shadow-[0_8px_25px_rgba(112,80,30,0.08)]">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#29251F] text-[#EAD1A7] shadow-sm">
              <MessageCircle size={23} strokeWidth={1.5} />
            </span>

            <div>
              <p className="font-sans text-[11px] font-semibold tracking-widest text-[#81735E] uppercase">
                Research Questions
              </p>

              <p className="mt-1 font-heading text-sm font-bold text-[#29251F]">
                How can we help?
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main FAQ Card */}

      <div className="page-hero-float absolute top-[27%] left-[2%] z-10 w-[85%] -rotate-3">
        <div className="relative isolate overflow-hidden rounded-[24px] border border-[#E8DCC7] bg-linear-to-br from-white via-[#FFFDF9] to-[#F8F0E2] p-5 shadow-[0_5px_15px_rgba(112,80,30,0.04),0_20px_45px_-10px_rgba(112,80,30,0.14)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-[#EAD1A7]/35 blur-3xl"
          />

          <p className="font-sans text-[10px] font-bold tracking-wider text-[#896531] uppercase">
            Frequently Asked
          </p>

          {/* Question & Answer */}

          <div className="mt-3 rounded-xl border border-[#E9DFCE] bg-white/90 p-3.5 shadow-sm">
            <p className="font-heading text-[13px] font-semibold text-[#29251F]">
              What does research use only mean?
            </p>

            <p className="mt-2 font-sans text-xs leading-relaxed text-[#746B5E]">
              Products intended exclusively for scientific and laboratory
              research.
            </p>
          </div>

          {/* Animated Typing Indicator */}

          <div className="mt-3 flex w-fit items-center gap-1.5 rounded-full border border-[#E6D4B5] bg-[#F5E9D5] px-3 py-2.5">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="page-typing-dot size-1.5 rounded-full bg-[#A47B3D]"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Support Badge */}

      <div className="page-hero-float-reverse absolute right-0 bottom-3 z-20 flex items-center gap-2.5 rounded-full border border-[#E9DFCE] bg-white/95 px-4 py-3 shadow-[0_4px_12px_rgba(112,80,30,0.05),0_12px_30px_rgba(112,80,30,0.08)] backdrop-blur-md">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#29251F] text-[#EAD1A7]">
          <Headphones size={17} strokeWidth={1.7} />
        </span>

        <span className="font-sans text-xs font-semibold text-[#29251F]">
          Research Support
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   CONTACT — FLOATING MESSAGE CARDS
========================================== */

function ContactVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Main Contact Card */}

      <div className="page-hero-float absolute top-5 left-[4%] w-[85%] -rotate-6">
        <div className="relative isolate overflow-hidden rounded-[24px] border border-[#E8DCC7] bg-linear-to-br from-white via-[#FFFDF9] to-[#F8F0E2] p-5 shadow-[0_5px_15px_rgba(112,80,30,0.04),0_20px_45px_-10px_rgba(112,80,30,0.14)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-[#EAD1A7]/35 blur-3xl"
          />

          {/* Contact Heading */}

          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#29251F] text-[#EAD1A7] shadow-sm">
              <Mail size={24} strokeWidth={1.5} />
            </span>

            <div>
              <p className="font-sans text-[11px] font-semibold tracking-widest text-[#81735E] uppercase">
                Get in Touch
              </p>

              <h3 className="mt-1 font-heading text-lg font-bold tracking-tight text-[#29251F]">
                Let&apos;s Connect.
              </h3>
            </div>
          </div>

          {/* Contact Form Illustration */}

          <div aria-hidden="true" className="mt-5 space-y-3">
            <div className="flex h-9 items-center rounded-xl border border-[#E9DFCE] bg-white/90 px-3 shadow-sm">
              <span className="h-1.5 w-[40%] rounded-full bg-[#896531]/15" />
            </div>

            <div className="flex h-9 items-center rounded-xl border border-[#E9DFCE] bg-white/90 px-3 shadow-sm">
              <span className="h-1.5 w-[55%] rounded-full bg-[#896531]/15" />
            </div>

            <div className="space-y-2.5 rounded-xl border border-[#E9DFCE] bg-white/90 p-3 shadow-sm">
              <div className="h-1.5 w-[85%] rounded-full bg-[#896531]/15" />

              <div className="h-1.5 w-[65%] rounded-full bg-[#896531]/15" />

              <div className="h-1.5 w-[40%] rounded-full bg-[#896531]/15" />
            </div>
          </div>

          {/* Decorative Submit Button */}

          <div
            aria-hidden="true"
            className="mt-4 flex h-7 w-24 items-center justify-center rounded-full bg-linear-to-br from-[#EAD1A7] to-[#D9B77F] shadow-sm"
          >
            <span className="h-1.5 w-12 rounded-full bg-[#765323]/45" />
          </div>
        </div>
      </div>

      {/* Floating Support Card */}

      <div className="page-hero-float-reverse absolute right-0 bottom-5 z-20 flex items-center gap-3 rounded-2xl border border-[#E9DFCE] bg-white/95 p-3.5 shadow-[0_4px_12px_rgba(112,80,30,0.05),0_12px_30px_rgba(112,80,30,0.08)] backdrop-blur-md">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#29251F] text-[#EAD1A7]">
          <MessageCircle size={20} strokeWidth={1.7} />
        </span>

        <div>
          <p className="font-heading text-xs font-bold text-[#29251F]">
            Research Support
          </p>

          <p className="mt-1 flex items-center gap-1.5 font-sans text-[11px] text-[#746B5E]">
            <span className="relative flex size-1.5 shrink-0 items-center justify-center">
              <span className="absolute size-full rounded-full bg-[#C6A36A] opacity-50 motion-safe:animate-ping" />

              <span className="relative size-full rounded-full bg-[#A47B3D]" />
            </span>
            We&apos;re here to help.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   VISUAL MAPPING
========================================== */

const HERO_VISUALS = {
  shop: ShopVisual,
  coa: CoaVisual,
  faq: FaqVisual,
  contact: ContactVisual,

  // Existing icon prop compatibility

  flask: ShopVisual,
  file: CoaVisual,
  headphones: ContactVisual,
  package: ShopVisual,
  snowflake: CoaVisual,
  cloud: FaqVisual,
};

/* ==========================================
   MAIN PAGE HERO
========================================== */

type HeroVisualKey = keyof typeof HERO_VISUALS;

interface PageHeroProps {
  title: ReactNode;
  highlight?: ReactNode;
  description?: ReactNode;
  features?: string[];
  icon?: HeroVisualKey;
  variant?: HeroVisualKey;
}

export default function PageHero({
  title,
  highlight,
  description,
  icon = "flask",
  variant,
}: PageHeroProps) {
  const Visual = HERO_VISUALS[variant || icon] || (() => null);

  return (
    <header className="relative isolate overflow-hidden border-b border-[#E9DFCE] bg-[#FCF9F3] pt-[calc(var(--header-offset,88px)+8px)]">
      {/* ==========================================
          PREMIUM CREAM BACKGROUND
      ========================================== */}

      {/* Base Gradient */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(115deg,#FFFDF9_0%,#FCF9F3_38%,#F8F1E5_72%,#F3E7D2_100%)]"
      />

      {/* Top Left Ambient Light */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[70%] -left-[20%] -z-20 h-[180%] w-[75%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,209,167,0.38)_0%,transparent_70%)]"
      />

      {/* Right Champagne Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[35%] -right-[12%] -z-20 h-[160%] w-[65%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,183,127,0.32)_0%,transparent_70%)]"
      />

      {/* Bottom Ivory Highlight */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[90%] left-[10%] -z-20 h-[190%] w-[75%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_0%,transparent_70%)]"
      />

      {/* Scientific Dot Texture */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.20)_0.8px,transparent_0.8px)] [background-size:16px_16px] [mask-image:linear-gradient(to_right,transparent_10%,black_90%)]"
      />

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 px-5 pt-4 pb-7 sm:px-8 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8 lg:pt-0 lg:pb-3 xl:grid-cols-[minmax(0,1fr)_440px]">
        {/* LEFT — PAGE CONTENT */}

        <div className="mx-auto w-full min-w-0 text-center lg:mx-0 lg:text-left">
          {/* Heading */}

          <h1
            data-aos="fade-up"
            className="font-heading text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.1] font-bold tracking-[-0.055em] text-[#211D18]"
          >
            {title}

            {highlight && (
              <>
                {" "}
                <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
                  {highlight}
                </span>
              </>
            )}
          </h1>

          {/* Description */}

          {description && (
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-3 font-sans text-[14px] leading-relaxed font-medium tracking-[-0.015em] text-[#746B5E] sm:text-[16px] lg:text-[17px]"
            >
              {description}
            </p>
          )}
        </div>

        {/* RIGHT — ANIMATED ILLUSTRATION */}

        <div
          aria-hidden="true"
          data-aos="fade-up"
          data-aos-delay="150"
          className="pointer-events-none relative hidden h-[340px] min-w-0 select-none lg:block xl:h-[350px]"
        >
          {/* Ambient Lighting */}

          <div className="absolute top-1/2 left-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,183,121,0.25)_0%,rgba(239,218,183,0.15)_45%,transparent_72%)]" />

          {/* Outer Decorative Ring */}

          <div className="absolute top-1/2 left-1/2 size-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B99051]/15 xl:size-[430px]" />

          {/* Inner Decorative Ring */}

          <div className="absolute top-1/2 left-1/2 size-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#B99051]/25 xl:size-[365px]" />

          {/* Full Size Visual */}

          <div className="relative z-10 mx-auto h-full w-full max-w-[410px]">
            <Visual />
          </div>
        </div>
      </div>

      {/* Bottom Gold Hairline */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#C6A36A]/60 to-transparent"
      />
    </header>
  );
}

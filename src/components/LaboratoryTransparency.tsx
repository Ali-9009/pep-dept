"use client";

import Link from "next/link";
import Marquee from "react-fast-marquee";
import { ArrowUpRight, FileCheck2, QrCode } from "lucide-react";

import { products } from "@/data/products";

/* ==========================================
   LABORATORY REPORTS
========================================== */

const reports = products
  .filter((product) => product.active !== false)
  .map((product) => {
    const variant =
      product.variants?.[product.defaultVariant ?? 0] || product.variants?.[0];

    return {
      id: product.slug,
      name: product.name,
      strength: variant?.label || variant?.strength || "",
    };
  });

const firstRow = reports.filter((_, index) => index % 2 === 0);
const secondRow = reports.filter((_, index) => index % 2 !== 0);

const reportDetails = ["Identity", "Purity", "Batch Records"];

/* ==========================================
   ILLUSTRATIVE CHARTS
========================================== */

const charts = [
  "M0 69 Q10 63 20 69 T40 68 T60 69 Q75 69 85 58 Q95 48 105 67 L135 68 Q151 68 160 28 Q168 -3 176 28 Q185 68 200 68 L260 68",

  "M0 70 Q12 65 24 70 T48 69 L75 69 Q88 69 96 42 Q104 24 113 53 Q120 69 135 69 L155 69 Q169 69 177 22 Q185 0 193 25 Q202 69 218 69 L260 69",

  "M0 69 Q10 65 20 69 T40 69 L65 69 Q78 69 85 59 Q95 47 105 65 L130 69 Q152 69 163 18 Q171 -2 180 23 Q190 69 210 69 L260 69",

  "M0 70 Q10 65 20 70 T45 69 L70 69 Q81 69 90 60 Q101 49 110 65 L142 69 Q155 69 164 32 Q173 4 182 32 Q190 69 205 69 L260 69",
];

/* ==========================================
   REPORT CARD
========================================== */

function ReportCard({
  report,
  index,
}: {
  report: (typeof reports)[number];
  index: number;
}) {
  const chart = charts[index % charts.length];

  return (
    <article className="group relative mx-2 flex h-[295px] w-[230px] shrink-0 flex-col overflow-hidden rounded-[20px] border border-white/90 bg-linear-to-br from-white via-[#fffefa] to-[#f7edd9] p-4 shadow-[0_5px_18px_rgba(115,83,34,0.08)] transition-all duration-500 hover:-translate-y-1 hover:border-[#c9a66d] hover:shadow-[0_12px_28px_rgba(137,100,42,0.15)] motion-reduce:transform-none sm:mx-2.5 sm:h-[290px] sm:w-[255px] sm:rounded-[22px] sm:p-5">
      {/* Product Header */}

      <div className="flex min-h-[50px] items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="line-clamp-2 font-heading text-[16px] leading-tight font-extrabold tracking-[-0.04em] text-[#30291f] transition-colors duration-300 group-hover:text-[#906b35] sm:text-[18px]">
            {report.name}
          </h3>

          {report.strength && (
            <p className="mt-1 font-sans text-[12px] leading-none font-bold tracking-[0.04em] text-[#97713a] uppercase">
              {report.strength}
            </p>
          )}
        </div>

        {/* Report Icon */}

        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-[#edddbe] bg-[#f8efde] text-[#98713b] transition-all duration-300 group-hover:bg-[#e8d0a5] sm:size-9">
          <FileCheck2 size={18} strokeWidth={1.7} />
        </span>
      </div>

      {/* Chromatogram */}

      <div className="relative mt-2 overflow-hidden rounded-[13px] border border-[#eee3cf] bg-linear-to-b from-[#fffefa] to-[#f7efdf] px-2 py-1.5">
        <svg
          viewBox="0 0 260 85"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="h-[65px] w-full sm:h-[70px]"
        >
          {/* Horizontal Lines */}

          {[15, 35, 55, 75].map((y) => (
            <line
              key={y}
              x1="0"
              x2="260"
              y1={y}
              y2={y}
              stroke="#c3a572"
              strokeOpacity="0.18"
              strokeDasharray="3 5"
            />
          ))}

          {/* Chart Fill */}

          <path d={`${chart} L260 85 L0 85 Z`} fill="#dfbc80" opacity="0.28" />

          {/* Chart Line */}

          <path
            d={chart}
            fill="none"
            stroke="#ac8040"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Report Information */}

      <div className="mt-3">
        <div className="flex items-center justify-between border-b border-[#e9dfcd] pb-2">
          <span className="font-sans text-[13px] font-medium text-[#766b58]">
            Report Type
          </span>

          <span className="font-sans text-[13px] font-bold text-[#382d1c]">
            COA
          </span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="font-sans text-[13px] font-medium text-[#766b58]">
            Documentation
          </span>

          <span className="rounded-md bg-[#ecdbb9] px-2 py-1 font-sans text-[11px] leading-none font-bold text-[#765323]">
            Batch-specific
          </span>
        </div>
      </div>

      {/* Report Labels */}

      <div className="mt-3 flex flex-wrap items-center gap-1">
        {reportDetails.map((detail) => (
          <span
            key={detail}
            className="inline-flex items-center rounded-full border border-[#e9ddc5] bg-white/80 px-2 py-1 font-sans text-[11px] leading-none font-semibold text-[#675432]"
          >
            {detail}
          </span>
        ))}
      </div>
    </article>
  );
}

/* ==========================================
   LABORATORY TRANSPARENCY
========================================== */

export default function LaboratoryTransparency() {
  return (
    <section
      aria-labelledby="laboratory-heading"
      className="relative isolate w-full overflow-hidden bg-linear-to-b from-[#fcf9f3] via-[#f8f1e4] to-[#fffdf9] py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        {/* Section Heading */}

        <header className="mx-auto mb-6 max-w-4xl px-5 text-center sm:mb-8">
          <h2
            id="laboratory-heading"
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-[#30291f]"
          >
            Science Behind{" "}
            <span className="bg-linear-to-r from-[#795528] via-[#a47c40] to-[#795528] bg-clip-text text-transparent">
              Every Vial.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed tracking-[-0.015em] text-[#706148] md:text-xl"
          >
            Explore our compounds and laboratory documentation.
          </p>
        </header>

        {/* Dual Marquee */}

        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
        >
          {/* First Row — Moving Left */}

          {firstRow.length > 0 && (
            <div className="py-2.5 motion-reduce:hidden">
              <Marquee
                speed={32}
                direction="left"
                pauseOnHover
                pauseOnClick
                gradient={false}
                autoFill
              >
                {firstRow.map((report, index) => (
                  <ReportCard key={report.id} report={report} index={index} />
                ))}
              </Marquee>
            </div>
          )}

          {/* Second Row — Moving Right */}

          {secondRow.length > 0 && (
            <div className="py-2.5 motion-reduce:hidden">
              <Marquee
                speed={28}
                direction="right"
                pauseOnHover
                pauseOnClick
                gradient={false}
                autoFill
              >
                {secondRow.map((report, index) => (
                  <ReportCard
                    key={report.id}
                    report={report}
                    index={index + 1}
                  />
                ))}
              </Marquee>
            </div>
          )}

          {/* Reduced Motion */}

          <div className="hidden snap-x snap-mandatory overflow-x-auto px-5 py-4 motion-reduce:flex">
            {reports.map((report, index) => (
              <div key={report.id} className="shrink-0 snap-center">
                <ReportCard report={report} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}

        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-7 flex flex-col items-center px-5 text-center sm:mt-9"
        >
          <Link href="/coa" className="btn-primary">
            Explore Testing Reports
            <ArrowUpRight size={20} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  FileCheck2,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

import { coaRecords } from "@/data/coa-records";

/* ==========================================
   TYPES
========================================== */

interface Certificate {
  lot: string;
  pdfUrl: string;
  demo?: boolean;
  productName?: string;
  name?: string;
  purity?: number | string;
  laboratory?: string;
  lab?: string;
  measured?: string;
  netContent?: string;
  completed?: string;
  date?: string;
  identity?: boolean;
  heavyMetals?: boolean;
  endotoxins?: boolean;
  sterility?: boolean;
  fentanyl?: boolean;
}

/* ==========================================
   CERTIFICATE HELPERS
========================================== */

function getPurity(value?: number | string) {
  if (value == null) return null;

  const number = Number.parseFloat(String(value));

  return Number.isFinite(number) && number >= 0 && number <= 100
    ? number
    : null;
}

function normalizeLot(value: string) {
  return value.trim().toLowerCase();
}

/* ==========================================
   VERIFICATION CENTER
========================================== */

export default function VerificationCenter() {
  const [lotNumber, setLotNumber] = useState("");

  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  const [error, setError] = useState("");

  /* ==========================================
     AVAILABLE CERTIFICATES
  ========================================== */

  const certificates = useMemo(() => {
    const records: (Omit<Certificate, "pdfUrl"> & {
      pdfUrl: string | null;
      testDate?: string;
    })[] = Object.values(coaRecords);

    const unique = new Map<string, Certificate>();

    records.forEach((record) => {
      if (!record?.lot || !record.pdfUrl || record.demo) return;

      const key = `${normalizeLot(record.lot)}:${record.pdfUrl}`;

      if (!unique.has(key)) {
        unique.set(key, {
          ...record,
          pdfUrl: record.pdfUrl,
          completed: record.completed || record.testDate || record.date,
        });
      }
    });

    return Array.from(unique.values()).sort((a, b) => {
      const dateA = Date.parse(a.completed || a.date || "") || 0;
      const dateB = Date.parse(b.completed || b.date || "") || 0;

      return dateB - dateA;
    });
  }, []);

  const totalCertificates = certificates.length;

  const totalProducts = new Set(
    certificates
      .map((record) => record.productName || record.name)
      .filter(Boolean)
  ).size;

  const activeCertificate = selectedCertificate || certificates[0] || null;

  const purity = getPurity(activeCertificate?.purity);

  const laboratory = activeCertificate?.laboratory || activeCertificate?.lab;

  const measured = activeCertificate?.measured || activeCertificate?.netContent;

  const completed = activeCertificate?.completed || activeCertificate?.date;

  /* ==========================================
     CERTIFICATE REPORTS
  ========================================== */

  const reports = [
    {
      title: "Purity",
      description: "HPLC purity of the target compound",
      count: certificates.filter((record) => getPurity(record.purity) !== null)
        .length,
    },
    {
      title: "Identity",
      description: "Compound identification",
      count: certificates.filter((record) => record.identity).length,
    },
    {
      title: "Net Content",
      description: "Measured versus labeled quantity",
      count: certificates.filter(
        (record) => record.measured || record.netContent
      ).length,
    },
    {
      title: "Heavy Metals",
      description: "Arsenic, cadmium, mercury and lead",
      count: certificates.filter((record) => record.heavyMetals).length,
    },
    {
      title: "Fentanyl Screen",
      description: "Contamination screening",
      count: certificates.filter((record) => record.fentanyl).length,
    },
    {
      title: "Sterility",
      description: "Reported sterility testing",
      count: certificates.filter((record) => record.sterility).length,
    },
    {
      title: "Endotoxins",
      description: "Reported endotoxin levels",
      count: certificates.filter((record) => record.endotoxins).length,
    },
    {
      title: "Published",
      description: "Certificates available by lot number",
      count: totalCertificates,
    },
    {
      title: "Laboratory Records",
      description: "Reports identifying the testing laboratory",
      count: certificates.filter((record) => record.laboratory || record.lab)
        .length,
    },
  ];

  /* ==========================================
     VERIFY LOT NUMBER
  ========================================== */

  const handleVerify = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = normalizeLot(lotNumber);

    if (!value) {
      setError("Please enter a lot number.");
      return;
    }

    const match = certificates.find(
      (record) => normalizeLot(record.lot) === value
    );

    if (!match) {
      setError("No matching certificate found. Check your lot number.");
      setSelectedCertificate(null);
      return;
    }

    setError("");
    setSelectedCertificate(match);

    if (window.innerWidth < 1024) {
      document.getElementById("certificate-preview")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  return (
    <section
      aria-labelledby="verification-heading"
      className="relative isolate px-4 pt-10 sm:px-6 md:pt-14 lg:px-8 "
    >
      <div
        data-aos="fade-up"
        className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#E8DCC7] bg-[#FFFEFB] px-5 py-7 shadow-[0_12px_45px_rgba(110,79,30,0.06)] sm:rounded-[34px] sm:px-9 sm:py-10 lg:rounded-[40px] lg:px-12 lg:py-12 xl:px-14 xl:py-14"
      >
        {/* ==========================================
            BACKGROUND
        ========================================== */}

        {/* Top Left Glow */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_0%_0%,#F2E2C6_0%,transparent_50%)] opacity-55"
        />

        {/* Top Right Glow */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_100%_0%,#EAD0A3_0%,transparent_48%)] opacity-55"
        />

        {/* Bottom Glow */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_20%_100%,#F6E9D3_0%,transparent_50%)] opacity-40"
        />

        {/* Subtle Dot Texture */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#B99A64_0.8px,transparent_0.8px)] bg-size-[22px_22px] opacity-[0.08] [mask-image:linear-gradient(135deg,black,transparent_65%)]"
        />

        {/* ==========================================
            TOP LAYOUT
        ========================================== */}

        <div className="grid min-w-0 items-start gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 xl:gap-24">
          {/* ==========================================
              LEFT CONTENT
          ========================================== */}

          <div className="min-w-0">
            {/* Verification Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDC49B] bg-[#F6E8CF]/80 px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
              <ShieldCheck
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
                className="text-[#896531]"
              />

              <span className="font-sans text-[10px] leading-none font-bold tracking-[0.16em] text-[#805D2D] uppercase sm:text-[11px]">
                Verification Center
              </span>
            </div>

            {/* Heading */}

            <h2
              id="verification-heading"
              className="mt-5 font-heading text-[clamp(1.95rem,3.7vw,3.4rem)] leading-[1.1] font-bold tracking-[-0.055em] text-[#211D18]"
            >
              Research documented.
              <span className="block bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent">
                Trace every lot.
              </span>
            </h2>

            {/* Description */}

            <p className="mt-5 max-w-[490px] font-sans text-[15px] leading-[1.8] font-medium text-[#655B4D] sm:text-[17px]">
              Enter the lot number printed on your vial to find its Certificate
              of Analysis and review available purity, identity, net content and
              laboratory testing information.
            </p>

            {/* ==========================================
                LOT VERIFICATION SEARCH
            ========================================== */}

            <form onSubmit={handleVerify} className="mt-7 max-w-[500px]">
              <div className="group/search relative flex h-[58px] min-w-0 items-center gap-2 rounded-full border border-[#DECBAB] bg-white/90 p-1.5 shadow-[0_3px_14px_rgba(137,100,42,0.07),0_0_0_4px_rgba(226,201,155,0.14)] transition-all duration-300 focus-within:border-[#B58B4D] focus-within:shadow-[0_3px_16px_rgba(137,100,42,0.10),0_0_0_4px_rgba(217,183,127,0.22)] sm:h-[64px]">
                <ScanLine
                  size={21}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="ml-3 shrink-0 text-[#A48250] transition-colors duration-300 group-focus-within/search:text-[#805D2D] sm:ml-4"
                />

                <label htmlFor="verification-lot" className="sr-only">
                  Enter your lot number
                </label>

                <input
                  id="verification-lot"
                  type="text"
                  value={lotNumber}
                  onChange={(event) => {
                    setLotNumber(event.target.value);
                    setError("");
                  }}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={`Enter lot · e.g. ${certificates[0]?.lot || "LOT001"}`}
                  className="h-full min-w-0 flex-1 border-none bg-transparent px-1 font-sans text-[14px] font-medium text-[#29251F] outline-none placeholder:text-[#978B79] sm:px-2 sm:text-[15px]"
                />

                <button
                  type="submit"
                  className="btn-primary h-[44px]! min-w-[88px]! shrink-0 px-5! text-[14px]! sm:h-[50px]! sm:min-w-[110px]! sm:px-7! sm:text-[15px]!"
                >
                  Verify
                </button>
              </div>

              {/* Search Feedback */}

              {error && (
                <p
                  role="alert"
                  className="mt-3 px-3 font-sans text-[13px] font-medium text-[#A34535]"
                >
                  {error}
                </p>
              )}

              {selectedCertificate && !error && (
                <p
                  role="status"
                  className="mt-3 flex items-center gap-2 px-3 font-sans text-[13px] font-semibold text-[#805D2D]"
                >
                  <Check size={16} strokeWidth={2.2} />
                  Certificate found for lot {selectedCertificate.lot}
                </p>
              )}
            </form>

            {/* ==========================================
                STATISTICS
            ========================================== */}

            <div className="mt-8 grid max-w-[530px] grid-cols-3 gap-3 border-t border-[#E5D9C4] pt-6 sm:gap-6">
              {/* Certificates */}

              <div>
                <strong className="block font-heading text-[clamp(1.65rem,2.8vw,2.35rem)] leading-none font-bold tracking-[-0.055em] text-[#211D18] tabular-nums">
                  {String(totalCertificates).padStart(2, "0")}
                </strong>

                <p className="mt-2 font-sans text-[11px] leading-[1.5] font-medium text-[#746B5E] sm:text-[13px]">
                  Certificates published
                </p>
              </div>

              {/* Products */}

              <div>
                <strong className="block font-heading text-[clamp(1.65rem,2.8vw,2.35rem)] leading-none font-bold tracking-[-0.055em] text-[#211D18] tabular-nums">
                  {totalProducts > 0
                    ? String(totalProducts).padStart(2, "0")
                    : "—"}
                </strong>

                <p className="mt-2 font-sans text-[11px] leading-[1.5] font-medium text-[#746B5E] sm:text-[13px]">
                  Products covered
                </p>
              </div>

              {/* Lots */}

              <div>
                <strong className="block font-heading text-[clamp(1.65rem,2.8vw,2.35rem)] leading-none font-bold tracking-[-0.055em] text-[#896531] tabular-nums">
                  {String(
                    new Set(
                      certificates.map((record) => normalizeLot(record.lot))
                    ).size
                  ).padStart(2, "0")}
                </strong>

                <p className="mt-2 font-sans text-[11px] leading-[1.5] font-medium text-[#746B5E] sm:text-[13px]">
                  Published lots
                </p>
              </div>
            </div>

            {/* Laboratory Link */}

            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <p className="font-sans text-[13px] leading-relaxed font-medium text-[#746B5E]">
                {laboratory ? (
                  <>
                    Tested by{" "}
                    <strong className="font-bold text-[#352B1D]">
                      {laboratory}.
                    </strong>
                  </>
                ) : (
                  "Explore available batch documentation."
                )}
              </p>

              <Link
                href="/coa"
                className="group inline-flex items-center gap-1 font-sans text-[13px] font-bold text-[#896531] transition-colors duration-300 hover:text-[#352B1D]"
              >
                View lab reports
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          {/* ==========================================
              RIGHT CERTIFICATE CARD
          ========================================== */}

          <div
            id="certificate-preview"
            className="relative mx-auto w-full max-w-[480px] scroll-mt-[calc(var(--header-offset,88px)+20px)] lg:ml-auto"
          >
            {/* Background Glow */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 rounded-[40px] bg-[#D9B77F]/15 blur-3xl"
            />

            <article className="relative isolate overflow-hidden rounded-[25px] border border-[#E3D5BD] bg-white/85 shadow-[0_16px_45px_rgba(110,79,30,0.09)] backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_55px_rgba(110,79,30,0.13)] sm:rounded-[30px]">
              {/* Certificate Header */}

              <header className="relative isolate flex min-h-[54px] items-center justify-between gap-3 overflow-hidden bg-linear-to-r from-[#C69D60] via-[#E4C48F] to-[#D3AA6F] px-5 py-3.5 sm:px-7">
                {/* Light Reflection */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-white/25 via-transparent to-transparent"
                />

                <span className="font-sans text-[10px] leading-relaxed font-extrabold tracking-[0.15em] text-[#3B2A12] uppercase sm:text-[11px]">
                  Certificate of Analysis
                </span>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/50 bg-white/30 px-2.5 py-1.5 font-sans text-[10px] leading-none font-bold whitespace-nowrap text-[#49371F] backdrop-blur-sm sm:text-[11px]">
                  <BadgeCheck size={14} strokeWidth={1.8} aria-hidden="true" />

                  {selectedCertificate
                    ? "Matched lot"
                    : completed
                      ? "Latest lot"
                      : "COA"}
                </span>
              </header>

              {/* Certificate Content */}

              <div className="relative p-5 sm:p-7">
                {activeCertificate ? (
                  <>
                    {/* Product Name */}

                    <div>
                      <h3 className="font-heading text-[21px] leading-[1.3] font-bold tracking-[-0.045em] text-[#211D18] sm:text-[25px]">
                        {activeCertificate.productName ||
                          activeCertificate.name ||
                          "Research Compound"}
                      </h3>

                      <p className="mt-2 font-sans text-[14px] font-medium text-[#746B5E]">
                        Lot{" "}
                        <span className="font-mono text-[13px] font-bold tracking-wide text-[#49371F]">
                          {activeCertificate.lot}
                        </span>
                      </p>
                    </div>

                    {/* Purity Progress */}

                    <div className="mt-7">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="font-sans text-[14px] font-medium text-[#655B4D]">
                          Purity (HPLC)
                        </span>

                        <strong className="font-heading text-[18px] font-bold tracking-[-0.035em] text-[#896531] tabular-nums">
                          {purity !== null
                            ? `${purity.toFixed(2)}%`
                            : "See report"}
                        </strong>
                      </div>

                      {purity !== null && (
                        <div
                          role="progressbar"
                          aria-label="Reported purity"
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={purity}
                          className="relative h-2 w-full overflow-hidden rounded-full bg-[#F0E8DA]"
                        >
                          <div
                            className="relative h-full overflow-hidden rounded-full bg-linear-to-r from-[#A87E42] via-[#CDA568] to-[#E7C995] transition-[width] duration-1000 ease-out"
                            style={{
                              width: `${purity}%`,
                            }}
                          >
                            <span className="certificate-shine absolute inset-y-0 w-16 bg-linear-to-r from-transparent via-white/60 to-transparent" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Certificate Details */}

                    <dl className="mt-5 divide-y divide-[#EDE5D8]">
                      {[
                        {
                          label: "Laboratory",
                          value: laboratory || "See report",
                        },
                        {
                          label: "Measured",
                          value: measured || "See report",
                        },
                        {
                          label: "Completed",
                          value: completed || "See report",
                        },
                      ].map(({ label, value }) => (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-4 py-4"
                        >
                          <dt className="shrink-0 font-sans text-[14px] font-medium text-[#746B5E]">
                            {label}
                          </dt>

                          <dd className="text-right font-sans text-[14px] font-bold text-[#352B1D]">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Certificate Actions */}

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <a
                        href={activeCertificate.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#29251F] px-5 font-sans text-[14px] font-semibold whitespace-nowrap text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#49371F] hover:shadow-lg sm:px-6"
                      >
                        View Certificate
                        <ArrowUpRight
                          size={17}
                          strokeWidth={1.8}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>

                      <Link
                        href="/coa"
                        className="group inline-flex items-center gap-1.5 font-sans text-[13px] font-bold whitespace-nowrap text-[#896531] transition-colors duration-300 hover:text-[#352B1D] sm:text-[14px]"
                      >
                        View All
                        <ArrowRight
                          size={16}
                          strokeWidth={1.8}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </>
                ) : (
                  /* No Published Certificate */

                  <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                    <span className="flex size-16 items-center justify-center rounded-[20px] border border-[#E8D8BC] bg-[#F8F0E0] text-[#896531]">
                      <FileCheck2 size={30} strokeWidth={1.5} />
                    </span>

                    <h3 className="mt-5 font-heading text-[23px] font-bold tracking-[-0.045em] text-[#211D18]">
                      Certificate Library
                    </h3>

                    <p className="mt-3 max-w-[280px] font-sans text-[14px] leading-relaxed text-[#746B5E]">
                      Published certificates will appear here as they become
                      available.
                    </p>

                    <Link
                      href="/coa"
                      className="btn-primary mt-6 h-12 min-w-[180px] px-6 text-sm"
                    >
                      Explore COAs
                    </Link>
                  </div>
                )}
              </div>
            </article>
          </div>
        </div>

        {/* ==========================================
            CERTIFICATE REPORTING
        ========================================== */}

        <div className="mt-9 border-t border-[#E2D5BC] pt-7 sm:mt-12 sm:pt-9">
          {/* Reporting Header */}

          <div className="mb-6 flex items-center justify-between gap-3 sm:mb-8">
            <h3 className="font-heading text-[19px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[23px]">
              What the certificates report
            </h3>

            <Link
              href="/coa"
              className="group inline-flex shrink-0 items-center gap-1.5 font-sans text-[12px] font-bold whitespace-nowrap text-[#896531] transition-colors duration-300 hover:text-[#352B1D] sm:text-[14px]"
            >
              <span className="hidden sm:inline">Explore all reports</span>

              <span className="sm:hidden">View All</span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Report Grid */}

          <div className="grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-7">
            {reports.map(({ title, description, count }, index) => (
              <div
                key={title}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 70}
                className="group min-w-0"
              >
                {/* Metric Heading */}

                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-heading text-[15px] font-bold tracking-[-0.025em] text-[#29251F] transition-colors duration-300 group-hover:text-[#896531] sm:text-[16px]">
                    {title}
                  </h4>

                  {totalCertificates > 0 && (
                    <span className="shrink-0 font-sans text-[11px] font-semibold whitespace-nowrap text-[#746B5E] tabular-nums sm:text-[12px]">
                      {count}/{totalCertificates} reports
                    </span>
                  )}
                </div>

                {/* Metric Description */}

                <p className="mt-1 font-sans text-[13px] leading-relaxed font-medium text-[#746B5E]">
                  {description}
                </p>

                {/* Gold Accent Bar */}

                <div
                  aria-hidden="true"
                  className="relative mt-3 h-[5px] w-full overflow-hidden rounded-full bg-linear-to-r from-[#A77A3C] via-[#C9A064] to-[#E3C28E]"
                >
                  {/* Smooth Shine Effect */}

                  <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-linear-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-[350%] motion-reduce:transition-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==========================================
          SHINE ANIMATION
      ========================================== */}

      <style jsx>{`
        .certificate-shine {
          animation: certificateShine 4s ease-in-out infinite;
        }

        @keyframes certificateShine {
          0% {
            left: -80px;
          }

          55%,
          100% {
            left: 110%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .certificate-shine {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

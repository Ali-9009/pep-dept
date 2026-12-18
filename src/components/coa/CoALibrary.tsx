"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  X,
  ArrowUpRight,
  FileCheck2,
  FileSearch,
  FlaskConical,
  CalendarDays,
  Microscope,
  FolderOpen,
} from "lucide-react";

import { products } from "@/data/products";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

/* ==========================================
   CERTIFICATE CATALOG
========================================== */

const catalog = products
  .filter((product) => product.active !== false)
  .flatMap((product, productIndex) =>
    (product.variants?.length ? product.variants : [null]).map(
      (variant, variantIndex) => ({
        key: `${product.slug}-${variant?.id ?? variantIndex}`,
        product,
        variant,
        record: {
          lot: `DEMO-${String(productIndex + 1).padStart(3, "0")}-${variantIndex + 1}`,
          purity: ["99.2%", "99.5%", "99.7%", "99.4%"][productIndex % 4],
          testDate: "Dec 01, 2026",
          laboratory: "Sample Laboratory",
          demo: true,
          pdfUrl: "/coa/sample-coa.pdf",
        },
      })
    )
  );

/* ==========================================
   CATEGORIES
========================================== */

const categories = [
  ...new Set(
    catalog
      .map(({ product }) => product.category)
      .filter((category): category is string => Boolean(category))
  ),
];

/* ==========================================
   PREMIUM CERTIFICATE CARD
========================================== */

function CertificateCard({ item }: { item: (typeof catalog)[number] }) {
  const { product, variant, record } = item;

  return (
    <article className="group relative isolate flex h-full min-w-0 flex-col transition-transform duration-500 hover:-translate-y-1 motion-reduce:transform-none">
      {/* ==========================================
          FOLDER TAB
      ========================================== */}

      <div className="relative flex h-10 items-end justify-between gap-3">
        {/* Folder Label */}

        <div className="relative flex h-10 items-center gap-2 rounded-t-[18px] border border-b-0 border-[#E4D4B7] bg-[#F2E5CD] pr-5 pl-4">
          <FolderOpen
            size={16}
            strokeWidth={1.8}
            className="shrink-0 text-[#896531]"
          />

          <span className="font-sans text-[10px] font-bold tracking-[0.12em] whitespace-nowrap text-[#76572B] uppercase">
            Lab Report
          </span>

          {/* Folder Angle */}

          <span
            aria-hidden="true"
            className="absolute -right-4 bottom-0 -z-10 h-8 w-8 skew-x-[30deg] rounded-tr-xl border-t border-r border-[#E4D4B7] bg-[#F2E5CD]"
          />
        </div>

        {/* Record Type */}

        {record.demo && (
          <span className="mb-2 mr-2 font-sans text-[10px] font-semibold tracking-[0.08em] text-[#89795F] uppercase">
            Demo Record
          </span>
        )}
      </div>

      {/* ==========================================
          MAIN DOCUMENT
      ========================================== */}

      <div className="relative isolate flex flex-1 flex-col overflow-hidden rounded-[24px] rounded-tl-none border border-[#E7DCC8] bg-[#FFFEFA] shadow-[0_5px_18px_rgba(112,80,30,0.045)] transition-all duration-500 group-hover:border-[#CCAA74] group-hover:shadow-[0_16px_38px_rgba(125,94,48,0.12)]">
        {/* ==========================================
            PRODUCT HEADER
        ========================================== */}

        <div className="relative isolate flex min-h-[165px] items-center justify-between gap-3 overflow-hidden bg-linear-to-br from-[#FFFDF8] via-[#FBF6ED] to-[#F2E5CD] p-5 sm:p-6">
          {/* Ambient Gold Light */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 -z-10 size-[260px] rounded-full bg-[radial-gradient(circle,rgba(216,178,111,0.25)_0%,transparent_70%)]"
          />

          {/* Scientific Dot Texture */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.18)_0.8px,transparent_0.8px)] [background-size:13px_13px] [mask-image:linear-gradient(to_right,transparent_20%,black_100%)]"
          />

          {/* Product Details */}

          <div className="relative z-10 min-w-0 flex-1">
            <p className="font-sans text-[10px] font-semibold tracking-[0.14em] text-[#89704C] uppercase">
              Certificate of Analysis
            </p>

            <Link
              href={`/products/${product.slug}`}
              className="mt-2 block w-fit max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250]"
            >
              <h3 className="font-heading text-[23px] leading-[1.15] font-bold tracking-[-0.045em] text-[#211D18] transition-colors duration-300 hover:text-[#896531] sm:text-[25px] xl:text-[27px]">
                {product.name}
              </h3>
            </Link>

            {/* Product Strength */}

            {variant?.label && (
              <span className="mt-3 inline-flex min-h-7 items-center justify-center rounded-full border border-[#DDC49A] bg-linear-to-br from-[#F4E7CF] to-[#EAD1A7] px-3 py-1 font-sans text-[12px] font-bold text-[#49371F] shadow-[0_2px_5px_rgba(137,100,42,0.07)]">
                {variant.label}
              </span>
            )}
          </div>

          {/* Product Image */}

          <Link
            href={`/products/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="relative z-10 flex size-[105px] shrink-0 items-center justify-center sm:size-[115px] xl:size-[125px]"
          >
            {/* Outer Image Ring */}

            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#C6A36A]/30 transition-transform duration-700 group-hover:scale-105"
            />

            {/* Inner Image Ring */}

            <span
              aria-hidden="true"
              className="absolute inset-[5px] rounded-full border border-white/90 bg-white/45"
            />

            {/* Product Preview */}

            <div className="relative size-[84%] overflow-hidden rounded-full border border-white bg-[#F8F4EC] shadow-[0_8px_20px_rgba(112,80,30,0.09)]">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="125px"
                  className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
                />
              ) : (
                <div className="flex size-full items-center justify-center">
                  <FlaskConical
                    size={36}
                    strokeWidth={1.4}
                    className="text-[#A48250]"
                  />
                </div>
              )}
            </div>
          </Link>
        </div>

        {/* ==========================================
            BATCH INFORMATION
        ========================================== */}

        <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-sans text-[10px] font-semibold tracking-[0.13em] text-[#89795F] uppercase">
              Batch Number
            </p>

            <p className="mt-1 font-mono text-[14px] font-semibold tracking-[0.04em] text-[#352B1D]">
              {record.lot}
            </p>
          </div>

          {/* Decorative Document Barcode */}

          <div
            aria-hidden="true"
            className="h-8 w-[85px] shrink-0 bg-[repeating-linear-gradient(90deg,#896531_0_1px,transparent_1px_3px,#896531_3px_5px,transparent_5px_6px,#896531_6px_7px,transparent_7px_10px,#896531_10px_13px,transparent_13px_15px)] opacity-60"
          />
        </div>

        {/* ==========================================
            PERFORATED DOCUMENT DIVIDER
        ========================================== */}

        <div className="relative flex h-4 items-center">
          {/* Left Cutout */}

          <span
            aria-hidden="true"
            className="absolute -left-2.5 size-5 rounded-full border border-[#E7DCC8] bg-[#FFFDF9]"
          />

          {/* Dashed Line */}

          <div className="mx-5 w-full border-t border-dashed border-[#DCC9A8]" />

          {/* Right Cutout */}

          <span
            aria-hidden="true"
            className="absolute -right-2.5 size-5 rounded-full border border-[#E7DCC8] bg-[#FFFDF9]"
          />
        </div>

        {/* ==========================================
            ANALYTICAL INFORMATION
        ========================================== */}

        <div className="flex flex-1 items-center gap-4 px-5 pt-4 pb-6 sm:px-6">
          {/* Purity Information */}

          <div className="min-w-0 shrink-0">
            <div className="flex items-center gap-1.5">
              <FlaskConical
                size={14}
                strokeWidth={1.7}
                className="text-[#A48250]"
              />

              <span className="font-sans text-sm font-semibold text-[#746B5E]">
                Sample Purity
              </span>
            </div>

            <p className="mt-2 bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text font-heading text-[29px] leading-none font-extrabold tracking-[-0.055em] text-transparent tabular-nums sm:text-[32px]">
              {record.purity}
            </p>
          </div>

          {/* Vertical Divider */}

          <div className="h-16 w-px shrink-0 bg-linear-to-b from-transparent via-[#DCC9A8] to-transparent" />

          {/* Laboratory Details */}

          <div className="min-w-0 flex-1 space-y-3">
            {/* Test Date */}

            <div className="flex items-center gap-2.5">
              <CalendarDays
                size={17}
                strokeWidth={1.7}
                className="shrink-0 text-[#A48250]"
              />

              <div className="min-w-0">
                <p className="font-sans text-sm font-medium text-[#81735E]">
                  Example Test Date
                </p>

                <p className="mt-0.5 font-sans text-sm leading-snug font-bold text-[#352B1D]">
                  {record.testDate}
                </p>
              </div>
            </div>

            {/* Laboratory */}

            <div className="flex items-center gap-2.5">
              <Microscope
                size={17}
                strokeWidth={1.7}
                className="shrink-0 text-[#A48250]"
              />

              <div className="min-w-0">
                <p className="font-sans text-sm font-medium text-[#81735E]">
                  Laboratory
                </p>

                <p className="mt-0.5 font-sans text-sm leading-snug font-bold text-[#352B1D]">
                  {record.laboratory}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   COA LIBRARY
========================================== */

export default function CoALibrary({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");

  /* ==========================================
     SEARCH & FILTER
  ========================================== */

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return catalog.filter(({ product, variant, record }) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesQuery = [
        product.name,
        product.category,
        variant?.label,
        record.lot,
        record.laboratory,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero
        title="Certificates of"
        highlight="Analysis."
        description="Access laboratory reports and batch-specific documentation."
        variant="coa"
      />

      {/* ==========================================
          CERTIFICATE LIBRARY
      ========================================== */}

      <section
        aria-labelledby="coa-library-heading"
        className="relative isolate px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-7xl">
          <h2 id="coa-library-heading" className="sr-only">
            Certificate Library
          </h2>

          {/* ==========================================
              SEARCH AND FILTERS
          ========================================== */}

          <div className="relative z-30 flex min-w-0 flex-col gap-3 border-b border-[#E9DFCE] pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pb-6">
            {/* Search Field */}

            <div className="group/search relative w-full min-w-0 sm:flex-1 lg:max-w-[420px]">
              <label htmlFor="coa-search" className="sr-only">
                Search certificates
              </label>

              <Search
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[#9D8053] transition-colors duration-300 group-focus-within/search:text-[#896531] sm:left-5"
              />

              <input
                id="coa-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search product or batch number..."
                autoComplete="off"
                className="h-12 w-full min-w-0 rounded-full border border-[#E6DCCB] bg-[#FAF7F0] pr-12 pl-12 font-sans text-base font-medium tracking-[-0.01em] text-[#29251F] transition-all duration-300 outline-none placeholder:text-[#958875] hover:border-[#D6BE94] focus:border-[#C6A36A] focus:bg-[#FFFDF9] focus:shadow-[0_0_0_4px_rgba(198,163,106,0.12)] sm:h-[52px] sm:pl-13 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
              />

              {/* Clear Search */}

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E9DFCE] bg-white text-[#76572B] transition-all duration-300 hover:border-[#D9B77F] hover:bg-[#F2E5CE] active:scale-95"
                >
                  <X size={15} strokeWidth={1.8} />
                </button>
              )}
            </div>

            {/* Category Filter */}

            <CustomSelect
              id="coa-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="All Categories"
              className="w-full sm:w-[240px] sm:shrink-0"
              options={[
                { value: "all", label: "All Categories" },
                ...categories.map((name) => ({
                  value: name,
                  label: name,
                })),
              ]}
            />
          </div>

          {/* ==========================================
              RESULTS INFORMATION
          ========================================== */}

          <div className="mt-5 mb-5 flex flex-wrap items-center justify-between gap-3">
            <p
              aria-live="polite"
              className="font-sans text-sm font-medium text-[#746B5E]"
            >
              Showing{" "}
              <strong className="font-bold text-[#352B1D]">
                {filtered.length}
              </strong>{" "}
              certificate records
            </p>

            {(query || category !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D4B5] bg-[#F8F1E5] px-3.5 py-2 font-sans text-xs font-semibold text-[#76572B] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F0DFC0]"
              >
                <X size={14} strokeWidth={1.8} />
                Clear Filters
              </button>
            )}
          </div>

          {/* ==========================================
              CERTIFICATE GRID
          ========================================== */}

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-5 gap-y-7 md:grid-cols-2 lg:grid-cols-3 xl:gap-x-6 xl:gap-y-8">
              {filtered.map((item) => (
                <CertificateCard key={item.key} item={item} />
              ))}
            </div>
          ) : (
            /* ==========================================
                EMPTY SEARCH STATE
            ========================================== */

            <div className="relative isolate flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#E9DFCE] bg-linear-to-br from-[#FFFDF9] via-[#FBF7EF] to-[#F6EDDD] px-5 py-12 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,209,167,0.28)_0%,transparent_70%)]"
              />

              <span className="flex size-[76px] items-center justify-center rounded-full border border-[#E5D1AC] bg-linear-to-br from-[#FFFDF9] to-[#F1E0C1] shadow-[0_8px_25px_rgba(137,101,49,0.08)]">
                <FileSearch
                  size={34}
                  strokeWidth={1.5}
                  className="text-[#896531]"
                />
              </span>

              <h3 className="mt-6 font-heading text-[26px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[32px]">
                No records{" "}
                <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
                  found.
                </span>
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed font-medium text-[#746B5E] sm:text-base">
                Try another product name or batch number.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary mt-6 h-12 px-7 text-sm"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* ==========================================
              DOCUMENTATION NOTICE
          ========================================== */}

          <aside className="relative isolate mt-10 flex items-start gap-4 overflow-hidden rounded-[24px] border border-[#E7DCC8] bg-linear-to-br from-[#FCF9F3] via-[#FAF5EB] to-[#F2E5CD] p-5 sm:items-center sm:p-6 lg:mt-12">
            {/* Background Texture */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.18)_0.8px,transparent_0.8px)] [background-size:15px_15px] [mask-image:linear-gradient(to_right,transparent_45%,black_100%)]"
            />

            {/* Document Icon */}

            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#E6D4B5] bg-linear-to-br from-[#FFFDF9] to-[#F0DFC0] text-[#896531] shadow-sm sm:size-14">
              <FileCheck2 size={26} strokeWidth={1.6} />
            </span>

            {/* Notice Content */}

            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-[17px] font-bold tracking-[-0.035em] text-[#29251F] sm:text-xl">
                Research Documentation
              </h3>

              <p className="mt-1.5 max-w-3xl font-sans text-[13px] leading-[1.75] font-medium text-[#746B5E] sm:text-sm">
                These sample records are for demonstration only and do not
                represent actual laboratory results. Authentic certificates must
                correspond to their specific product and batch.
              </p>
            </div>

            {/* Contact Link */}

            <Link
              href="/contact"
              aria-label="Request laboratory documentation"
              className="group/link hidden size-12 shrink-0 items-center justify-center rounded-full border border-[#D8B982] bg-linear-to-br from-[#EAD1A7] to-[#D9B77F] text-[#3B2A12] shadow-[0_3px_8px_rgba(137,100,42,0.10)] transition-all duration-300 hover:shadow-lg sm:flex"
            >
              <ArrowUpRight
                size={21}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover/link:rotate-12"
              />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}

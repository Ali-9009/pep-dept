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
  BadgeCheck,
  ArrowRight,
  ScanLine,
  ChevronDown,
} from "lucide-react";

import { products } from "@/data/products";
import { coaRecords } from "@/data/coa-records";

import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

/* ==========================================
   TYPES
========================================== */

interface TestResult {
  name: string;
  value: string;
  status?: string;
}

interface Certificate {
  lot: string;
  purity?: number | string | null;
  testDate?: string;
  accession?: string;
  laboratory?: string;
  pdfUrl?: string | null;
  demo?: boolean;
  results?: TestResult[];
}

/* ==========================================
   TESTING PARAMETERS
========================================== */

const testingParameters = [
  {
    title: "Identity",
    method: "LC-MS",
    keys: ["identity", "identification"],
  },
  {
    title: "Purity",
    method: "HPLC-UV",
    keys: ["purity", "hplc"],
  },
  {
    title: "Net Content",
    method: "",
    keys: ["net content", "mass", "measured content"],
  },
  {
    title: "Endotoxin",
    method: "",
    keys: ["endotoxin", "endotoxins"],
  },
  {
    title: "Microbial",
    method: "PCR",
    keys: ["microbial", "microbiology", "pcr"],
  },
  {
    title: "Heavy Metals",
    method: "",
    keys: ["heavy metal", "heavy metals"],
  },
  {
    title: "Fentanyl",
    method: "",
    keys: ["fentanyl"],
  },
];

/* ==========================================
   CERTIFICATE HELPERS
========================================== */

const certificates: Record<string, Certificate> = coaRecords;

function getPurity(value?: number | string | null) {
  if (value == null) return null;

  const number = Number.parseFloat(String(value));

  return Number.isFinite(number) && number >= 0 && number <= 100
    ? number
    : null;
}

function getTestResult(record: Certificate | null, keys: string[]) {
  if (!record?.results?.length) return null;

  const result = record.results.find((result) => {
    const name = result.name.toLowerCase().trim();

    return keys.some((key) => name.includes(key));
  });

  return result?.value?.trim() || null;
}

function formatTestDate(value?: string) {
  if (!value) return "Pending";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/* ==========================================
   CERTIFICATE CATALOG
========================================== */

const catalog = products
  .filter((product) => product.active !== false)
  .flatMap((product) =>
    (product.variants?.length ? product.variants : [null]).map(
      (variant, variantIndex) => {
        const variantId = variant?.id;

        const certificate =
          variantId != null
            ? (certificates[`${product.slug}:${variantId}`] ??
              certificates[String(variantId)])
            : certificates[product.slug];

        const record = certificate && !certificate.demo ? certificate : null;

        return {
          key: `${product.slug}-${variantId ?? variantIndex}`,
          product,
          variant,
          record,
        };
      }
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
   CERTIFICATE CARD
========================================== */

function CertificateCard({ item }: { item: (typeof catalog)[number] }) {
  const { product, variant, record } = item;

  const [expanded, setExpanded] = useState(false);

  const purity = getPurity(record?.purity ?? getTestResult(record, ["purity"]));

  const pdfUrl = record?.pdfUrl?.trim();

  const strength = variant?.label || variant?.strength || "";

  const results = testingParameters.map((parameter) => {
    const result = getTestResult(record, parameter.keys);

    return {
      ...parameter,
      value:
        parameter.title === "Purity" && purity !== null
          ? `${purity.toFixed(2)}%`
          : result,
    };
  });

  const reportedCount = results.filter((result) => result.value).length;

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#EDE5D8] bg-white shadow-[0_4px_18px_rgba(105,78,37,0.035)] transition-all duration-500 ease-out hover:border-[#DCC49C] hover:shadow-[0_14px_36px_rgba(118,87,40,0.09)] motion-safe:hover:-translate-y-1 sm:rounded-[28px]">
      {/* ==========================================
          CERTIFICATE HEADER
      ========================================== */}

      <div className="flex items-center justify-between gap-3 border-b border-[#F0E9DD] bg-linear-to-r from-[#FCF8F0] via-[#FFFCF7] to-[#FAF5EB] px-5 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <FileCheck2
            size={17}
            strokeWidth={1.7}
            aria-hidden="true"
            className="shrink-0 text-[#9A7641]"
          />

          <span className="font-sans text-[10px] font-bold tracking-[0.13em] whitespace-nowrap text-[#775A30] uppercase sm:text-[11px]">
            Certificate of Analysis
          </span>
        </div>

        <span
          className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-full border px-2.5 py-1 font-sans text-[10px] leading-none font-bold ${
            pdfUrl
              ? "border-[#E9D9BA] bg-white text-[#806031]"
              : "border-[#EBE6DC] bg-white/80 text-[#7B7366]"
          }`}
        >
          {pdfUrl && (
            <BadgeCheck size={13} strokeWidth={1.8} aria-hidden="true" />
          )}

          {pdfUrl ? "Published" : "Pending"}
        </span>
      </div>

      {/* ==========================================
          PRODUCT PREVIEW
      ========================================== */}

      <div className="relative isolate flex min-h-[142px] items-center justify-between gap-4 overflow-hidden px-5 py-5 sm:px-6">
        {/* Subtle Background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 -z-10 size-[220px] rounded-full bg-[radial-gradient(circle,rgba(234,209,167,0.22)_0%,transparent_72%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(154,118,65,0.12)_0.8px,transparent_0.8px)] [background-size:14px_14px] [mask-image:linear-gradient(to_right,transparent_35%,black_100%)]"
        />

        {/* Product Information */}

        <div className="min-w-0 flex-1">
          <Link
            href={`/products/${product.slug}`}
            className="block w-fit max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A48250]"
          >
            <h3 className="font-heading text-[22px] leading-[1.2] font-extrabold tracking-[-0.045em] wrap-break-word text-[#211D18] transition-colors duration-300 hover:text-[#896531] sm:text-[24px]">
              {product.name}
            </h3>
          </Link>

          {strength && (
            <span className="mt-2.5 inline-flex min-h-7 items-center justify-center rounded-full border border-[#EBDDC4] bg-[#FBF6EC] px-3 py-1 font-sans text-[12px] leading-none font-bold text-[#76572B]">
              {strength}
            </span>
          )}

          {/* Lot Number */}

          <div className="mt-3 flex min-w-0 items-center gap-1.5">
            <ScanLine
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
              className="shrink-0 text-[#A48250]"
            />

            <p className="min-w-0 font-sans text-[13px] font-medium text-[#746B5E]">
              Lot{" "}
              <span className="font-mono text-[12px] font-semibold wrap-anywhere text-[#493B28]">
                {record?.lot || "Pending"}
              </span>
            </p>
          </div>
        </div>

        {/* Product Image */}

        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative flex size-[100px] shrink-0 items-center justify-center overflow-hidden rounded-[20px] border border-[#EFE8DC] bg-[#FCFAF6] transition-all duration-500 group-hover:border-[#E0CDAA] sm:size-[110px] sm:rounded-[22px]"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="110px"
              className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06]"
            />
          ) : (
            <FlaskConical
              size={36}
              strokeWidth={1.4}
              aria-hidden="true"
              className="text-[#B29668]"
            />
          )}
        </Link>
      </div>

      {/* ==========================================
          ANALYTICAL RESULTS
      ========================================== */}

      <div className="flex flex-1 flex-col px-5 pb-5 sm:px-6 sm:pb-6">
        {/* Purity Panel */}

        <div className="rounded-[18px] border border-[#F0E8D9] bg-linear-to-br from-[#FFFEFC] to-[#FCF8F0] p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FlaskConical
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[#A48250]"
              />

              <span className="font-sans text-[14px] font-semibold text-[#574B39]">
                Purity
              </span>

              <span className="font-sans text-[11px] font-medium text-[#80735F]">
                HPLC-UV
              </span>
            </div>

            {purity !== null ? (
              <span className="bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text font-heading text-[24px] leading-none font-extrabold tracking-[-0.05em] text-transparent tabular-nums">
                {purity.toFixed(2)}%
              </span>
            ) : (
              <span className="font-sans text-[13px] font-semibold text-[#756B5B]">
                Pending
              </span>
            )}
          </div>

          {/* Purity Progress */}

          {purity !== null && (
            <div
              role="progressbar"
              aria-label={`${product.name} reported purity`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={purity}
              className="mt-3.5 h-[5px] w-full overflow-hidden rounded-full bg-[#EEE7DB]"
            >
              <div
                className="relative h-full overflow-hidden rounded-full bg-linear-to-r from-[#AD8449] via-[#D1AD73] to-[#E4C591] transition-[width] duration-1000 ease-out"
                style={{ width: `${purity}%` }}
              >
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full motion-reduce:hidden" />
              </div>
            </div>
          )}
        </div>

        {/* ==========================================
            LABORATORY INFORMATION
        ========================================== */}

        <dl className="mt-3 divide-y divide-[#F0EBE2]">
          {/* Laboratory */}

          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="flex shrink-0 items-center gap-2 font-sans text-[13px] font-medium text-[#746B5E]">
              <Microscope
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[#A48250]"
              />
              Laboratory
            </dt>

            <dd className="min-w-0 text-right font-sans text-[13px] font-bold wrap-break-word text-[#352B1D]">
              {record?.laboratory || "Pending"}
            </dd>
          </div>

          {/* Test Date */}

          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="flex shrink-0 items-center gap-2 font-sans text-[13px] font-medium text-[#746B5E]">
              <CalendarDays
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[#A48250]"
              />
              Test Date
            </dt>

            <dd className="text-right font-sans text-[13px] font-bold text-[#352B1D] tabular-nums">
              {formatTestDate(record?.testDate)}
            </dd>
          </div>
        </dl>

        {/* ==========================================
            SEVEN TESTING PARAMETERS
        ========================================== */}

        <div className="mt-1 border-t border-[#F0EBE2]">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={`results-${item.key}`}
            onClick={() => setExpanded((previous) => !previous)}
            className="group/results flex w-full items-center justify-between gap-3 rounded-lg py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250]"
          >
            <span className="flex items-center gap-2">
              <span className="font-heading text-[14px] font-bold tracking-[-0.025em] text-[#352B1D]">
                Test Results
              </span>

              <span className="inline-flex items-center justify-center rounded-full border border-[#EDE0C8] bg-[#FCF7ED] px-2 py-1 font-sans text-[10px] leading-none font-bold text-[#806031] tabular-nums">
                {reportedCount}/{testingParameters.length}
              </span>
            </span>

            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                expanded
                  ? "border-[#E5CFAB] bg-[#F9F0DF] text-[#896531]"
                  : "border-[#EDE5D8] bg-[#FFFDF9] text-[#8F7041] group-hover/results:border-[#D9B77F]"
              }`}
            >
              <ChevronDown
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
                className={`transition-transform duration-500 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>

          {/* Smooth Expandable Results */}

          <div
            id={`results-${item.key}`}
            aria-hidden={!expanded}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
              expanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="mb-4 rounded-[16px] border border-[#EFE7D9] bg-[#FFFDF9] px-3.5 py-1">
                {results.map(({ title, method, value }) => (
                  <div
                    key={title}
                    className="flex items-center justify-between gap-3 border-b border-[#F0E9DD] py-2.5 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="font-sans text-[13px] font-semibold text-[#4B4030]">
                        {title}
                      </p>

                      {method && (
                        <p className="mt-0.5 font-sans text-[11px] font-medium text-[#80735F]">
                          {method}
                        </p>
                      )}
                    </div>

                    <span
                      className={`max-w-[58%] text-right font-sans text-[12px] leading-snug font-bold wrap-break-word ${
                        value ? "text-[#77572A]" : "font-medium text-[#847A6B]"
                      }`}
                    >
                      {value || (record ? "Not reported" : "Pending")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            CERTIFICATE ACTION
        ========================================== */}

        <div className="mt-auto pt-1">
          {pdfUrl ? (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View certificate for ${product.name}, lot ${record?.lot}`}
              className="group/pdf inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#E5CFA8] bg-linear-to-r from-[#F6E8CF] via-[#F2DFBD] to-[#F6E8CF] bg-[length:200%_100%] font-sans text-[14px] font-bold text-[#493216] shadow-[0_3px_8px_rgba(137,100,42,0.06)] transition-all duration-500 hover:border-[#D2AF75] hover:bg-right hover:shadow-[0_6px_16px_rgba(137,100,42,0.12)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250]"
            >
              <FileCheck2 size={17} strokeWidth={1.8} aria-hidden="true" />
              View Certificate
              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/pdf:translate-x-0.5 group-hover/pdf:-translate-y-0.5"
              />
            </a>
          ) : (
            <Link
              href="/contact"
              className="group/request inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#E8DDCA] bg-[#FCFAF6] font-sans text-[14px] font-bold text-[#76572B] transition-all duration-300 hover:border-[#D9B77F] hover:bg-[#F8F0E1] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250]"
            >
              Request Certificate
              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/request:translate-x-0.5 group-hover/request:-translate-y-0.5"
              />
            </Link>
          )}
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
     SEARCH AND FILTER
  ========================================== */

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return catalog.filter(({ product, variant, record }) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesQuery = [
        product.name,
        product.slug,
        product.category,
        variant?.label,
        variant?.strength,
        record?.lot,
        record?.laboratory,
        record?.accession,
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
    <main className="min-h-screen bg-white">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero
        title="Certificates of"
        highlight="Analysis."
        description="Match the lot on your vial to its laboratory report."
        variant="coa"
      />

      {/* ==========================================
          CERTIFICATE LIBRARY
      ========================================== */}

      <section
        aria-labelledby="coa-library-heading"
        className="relative isolate bg-linear-to-b from-white via-[#FFFDFA] to-white px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-7xl">
          <h2 id="coa-library-heading" className="sr-only">
            Certificate Library
          </h2>

          {/* ==========================================
              SEARCH AND FILTERS
          ========================================== */}

          <div className="relative z-30 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            {/* Search */}

            <div className="group/search relative w-full min-w-0 sm:flex-1 lg:max-w-[460px]">
              <label htmlFor="coa-search" className="sr-only">
                Search certificates
              </label>

              <Search
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[#9A8057] transition-colors duration-300 group-focus-within/search:text-[#896531] sm:left-5"
              />

              <input
                id="coa-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search product or lot number..."
                autoComplete="off"
                className="h-12 w-full min-w-0 rounded-full border border-[#E9E2D6] bg-[#FFFDF9] pr-12 pl-12 font-sans text-base font-medium tracking-[-0.01em] text-[#29251F] shadow-[0_2px_6px_rgba(112,80,30,0.025)] transition-all duration-300 outline-none placeholder:text-[#8D8271] hover:border-[#DCC7A3] focus:border-[#C6A36A] focus:bg-white focus:shadow-[0_0_0_4px_rgba(198,163,106,0.09)] sm:h-[52px] sm:pl-13 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#EDE5D8] bg-white text-[#76572B] transition-all duration-300 hover:border-[#D9B77F] hover:bg-[#FAF4E9] active:scale-95"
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
              className="w-full sm:w-[235px] sm:shrink-0"
              triggerClassName="h-12! rounded-full! border-[#E9E2D6]! bg-[#FFFDF9]! px-5! text-[#49371F]! sm:h-[52px]!"
              dropdownClassName="rounded-[20px]! border-[#E9DFCE]! bg-white! shadow-[0_12px_32px_rgba(112,80,30,0.08)]!"
              options={[
                {
                  value: "all",
                  label: "All Categories",
                },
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

          <div className="mt-5 mb-6 flex min-h-9 flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DE] pb-4 sm:mb-7">
            <p
              aria-live="polite"
              className="font-sans text-[14px] font-medium text-[#746B5E]"
            >
              Showing{" "}
              <strong className="font-bold text-[#352B1D]">
                {filtered.length}
              </strong>{" "}
              {filtered.length === 1 ? "product" : "products"}
            </p>

            {(query || category !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE2CF] bg-[#FCF8F0] px-3.5 py-2 font-sans text-xs font-semibold text-[#76572B] transition-all duration-300 hover:border-[#D9B77F] hover:bg-[#F8EEDC]"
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
            <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3 xl:gap-6">
              {filtered.map((item) => (
                <CertificateCard key={item.key} item={item} />
              ))}
            </div>
          ) : (
            /* ==========================================
                EMPTY SEARCH STATE
            ========================================== */

            <div className="relative isolate flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#EDE5D8] bg-linear-to-b from-white via-[#FFFCF7] to-white px-5 py-12 text-center">
              <span className="flex size-[72px] items-center justify-center rounded-[22px] border border-[#EDE0C8] bg-[#FCF7EE] shadow-[0_5px_14px_rgba(137,100,42,0.05)]">
                <FileSearch
                  size={32}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#896531]"
                />
              </span>

              <h3 className="mt-5 font-heading text-[26px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[32px]">
                No records{" "}
                <span className="bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent">
                  found.
                </span>
              </h3>

              <p className="mt-2.5 font-sans text-[15px] leading-relaxed font-medium text-[#746B5E]">
                Try another product name or lot number.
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

          <aside className="relative isolate mt-9 flex flex-col gap-5 overflow-hidden rounded-[24px] border border-[#EDE5D8] bg-linear-to-r from-[#FFFDFA] via-[#FCF8F0] to-[#FFFDFA] p-5 sm:flex-row sm:items-center sm:p-6 lg:mt-12 lg:rounded-[28px] lg:p-7">
            {/* Background Texture */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.12)_0.8px,transparent_0.8px)] [background-size:15px_15px] [mask-image:linear-gradient(to_right,transparent_45%,black_100%)]"
            />

            <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#EDE0C8] bg-white text-[#896531] shadow-[0_3px_10px_rgba(137,100,42,0.04)] sm:size-14">
                <FileCheck2 size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-[18px] font-bold tracking-[-0.035em] text-[#29251F] sm:text-[21px]">
                  Need a specific certificate?
                </h3>

                <p className="mt-1.5 max-w-2xl font-sans text-[14px] leading-relaxed font-medium text-[#746B5E] sm:text-[15px]">
                  Contact our team with your product name and lot number for
                  assistance.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="group/contact inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-[#E2D0AE] bg-white px-6 font-sans text-[14px] font-bold whitespace-nowrap text-[#65491F] shadow-[0_3px_8px_rgba(137,100,42,0.04)] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#FAF2E3] active:scale-[0.98] sm:w-auto"
            >
              Contact Us
              <ArrowRight
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/contact:translate-x-1"
              />
            </Link>
          </aside>

          {/* Certificate Disclaimer */}

          <p className="mx-auto mt-6 max-w-3xl text-center font-sans text-[13px] leading-relaxed font-medium text-[#746B5E]">
            Refer to the original certificate for assay methods, specifications
            and reporting limits. Always match the lot number printed on your
            vial.
          </p>
        </div>
      </section>
    </main>
  );
}

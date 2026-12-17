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
  Hash,
  Microscope,
  Layers3,
} from "lucide-react";

import { products } from "@/data/products";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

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

const categories = [
  ...new Set(catalog.map(({ product }) => product.category).filter((category): category is string => Boolean(category))),
];

function CertificateCard({ item }: { item: (typeof catalog)[number] }) {
  const { product, variant, record } = item;

  const details = [
    {
      icon: Hash,
      label: "Batch Number",
      value: record.lot,
    },
    {
      icon: FlaskConical,
      label: "Sample Purity",
      value: record.purity,
    },
    {
      icon: CalendarDays,
      label: "Example Test Date",
      value: record.testDate,
    },
    {
      icon: Microscope,
      label: "Laboratory",
      value: record.laboratory,
    },
  ];

  return (
    <article className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-300 hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(100,82,161,0.08)]">
      {/* Product Header */}
      <div className="relative flex items-center gap-4 border-b border-primary/10 bg-linear-to-br from-white via-accent-light to-accent p-4 sm:p-5">
        <Link
          href={`/products/${product.slug}`}
          className="relative size-[82px] shrink-0 overflow-hidden rounded-xl border border-white bg-white sm:size-[92px]"
          aria-label={`View ${product.name}`}
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="92px"
              className="object-contain"
            />
          ) : (
            <span className="flex size-full items-center justify-center">
              <FlaskConical
                size={32}
                strokeWidth={1.5}
                className="text-primary"
              />
            </span>
          )}
        </Link>

        <div className="min-w-0 flex-1">
          <span className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">
            Analytical Report
          </span>

          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1 font-heading text-lg font-bold leading-tight tracking-tight text-secondary transition-colors hover:text-primary sm:text-xl">
              {product.name}
            </h3>
          </Link>

          {variant?.label && (
            <span className="mt-2 inline-flex rounded-full border border-primary/15 bg-white/80 px-3 py-1 text-xs font-semibold text-primary">
              {variant.label}
            </span>
          )}
        </div>
      </div>

      {/* Certificate Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-5 flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <FileCheck2 size={17} strokeWidth={1.7} className="text-primary" />
            Certificate Details
          </span>

          <span className="rounded-full border border-primary/15 bg-accent-light px-2.5 py-1 text-[10px] font-semibold text-primary">
            Demo Record
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-x-3 gap-y-5">
          {details.map(({ icon: Icon, label, value }) => (
            <div key={label} className="min-w-0">
              <dt className="flex items-center gap-1.5 font-sans text-[11px] text-muted">
                <Icon
                  size={14}
                  strokeWidth={1.7}
                  className="shrink-0 text-primary/70"
                />
                {label}
              </dt>

              <dd className="mt-2 font-heading text-sm font-semibold text-secondary wrap-break-word sm:text-base">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export default function CoALibrary({ initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");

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

  const productCount = new Set(catalog.map(({ product }) => product.slug)).size;

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        breadcrumb="COA Library"
        title="Science Backed by"
        highlight="Transparency."
        description="Explore product documentation and batch-specific analytical records."
      />

      <section
        aria-labelledby="coa-library-heading"
        className="relative isolate px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
      >
        <div className="mx-auto max-w-7xl">
          {/* Search and Filters */}
          <div className="relative z-30 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-[420px]">
              <Search
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary/60"
              />

              <label htmlFor="coa-search" className="sr-only">
                Search certificates
              </label>

              <input
                id="coa-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search product or batch number..."
                className="h-12 w-full rounded-xl border border-border bg-white pr-10 pl-12 font-sans text-sm text-secondary outline-none transition-colors placeholder:text-muted focus:border-primary [&::-webkit-search-cancel-button]:hidden"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-accent hover:text-primary"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <CustomSelect
              id="coa-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="All Categories"
              className="w-full sm:w-[240px]"
              triggerClassName="h-12!"
              options={[
                { value: "all", label: "All Categories" },
                ...categories.map((name) => ({
                  value: name,
                  label: name,
                })),
              ]}
            />
          </div>

          {/* Results Information */}
          <div className="mt-6 mb-4 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="font-sans text-sm text-muted">
              Showing{" "}
              <strong className="font-semibold text-primary">
                {filtered.length}
              </strong>{" "}
              certificate records
            </p>

            {(query || category !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-accent-light px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-accent"
              >
                <X size={14} />
                Clear Filters
              </button>
            )}
          </div>

          {/* Certificate Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {filtered.map((item) => (
                <CertificateCard key={item.key} item={item} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-border bg-accent-light/50 px-5 py-10 text-center">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-accent text-primary">
                <FileSearch size={32} strokeWidth={1.5} />
              </span>

              <h3 className="mt-5 font-heading text-xl font-bold text-secondary">
                No Records Found
              </h3>

              <p className="mt-2 text-sm text-muted">
                Try another product name or batch number.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary mt-5"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Documentation Notice */}
          <aside className="mt-8 flex items-start gap-4 rounded-2xl border border-primary/15 bg-linear-to-br from-accent-light to-accent p-5 sm:items-center sm:p-6">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
              <FileCheck2 size={25} strokeWidth={1.7} />
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-lg font-semibold text-secondary">
                Research Documentation
              </h3>

              <p className="mt-1 text-sm leading-relaxed text-muted">
                These sample records are for demonstration only and do not
                represent actual laboratory results. Authentic certificates must
                correspond to their specific product and batch.
              </p>
            </div>

            <Link
              href="/contact"
              aria-label="Request laboratory documentation"
              className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-white text-primary transition-colors hover:bg-primary hover:text-white sm:flex"
            >
              <ArrowUpRight size={20} />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}

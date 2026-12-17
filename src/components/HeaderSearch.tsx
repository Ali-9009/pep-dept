"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  PackageSearch,
  FlaskConical,
  TrendingUp,
} from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

const availableProducts = products.filter(
  (product) => product.active !== false
);

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));

/* ==========================================
   PRODUCT RESULT
========================================== */

function ProductResult({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const variants = product.variants || [];
  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const inStock =
    Boolean(variant) &&
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0);

  return (
    <Link
      href={`/products/${product.slug}`}
      onClick={onClose}
      className="group flex min-w-0 items-center gap-3 rounded-[18px] p-2 transition-all duration-300 hover:bg-[#f5eddf] focus-visible:outline-2 focus-visible:outline-[#b28d53] sm:gap-4 sm:p-2.5"
    >
      {/* Product Image */}

      <div className="relative size-[58px] shrink-0 overflow-hidden rounded-[14px] border border-[#e9e0d1] bg-[#f4eee3] sm:size-[68px] sm:rounded-[16px]">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="68px"
            className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <FlaskConical
              size={26}
              strokeWidth={1.5}
              className="text-[#ad8a52]"
            />
          </div>
        )}
      </div>

      {/* Product Details */}

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 font-heading text-[15px] leading-tight font-bold tracking-[-0.035em] text-[#30291f] transition-colors duration-300 group-hover:text-[#89642e] sm:text-[17px]">
          {product.name}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {/* Strength */}

          {variant?.label && (
            <span className="inline-flex items-center rounded-md border border-[#e8d5b3] bg-[#f2e5ce] px-2 py-1 font-sans text-xs leading-none font-bold text-[#735329]">
              {variant.label}
            </span>
          )}

          {/* Stock Status */}

          <span
            className={`inline-flex items-center gap-1.5 font-sans text-xs font-medium ${
              inStock ? "text-[#537650]" : "text-[#a34c40]"
            }`}
          >
            <span
              className={`size-1.5 shrink-0 rounded-full ${
                inStock ? "bg-[#7ca175]" : "bg-[#c77c70]"
              }`}
            />

            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>

      {/* Pricing */}

      <div className="flex shrink-0 items-center gap-4">
        {variant?.price != null && (
          <span className="font-heading text-[16px] font-extrabold tracking-[-0.035em] text-[#866333] tabular-nums sm:text-[18px]">
            {formatPrice(variant.price)}
          </span>
        )}

        {/* Interactive Arrow */}

        <span className="relative hidden size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e6d9c3] bg-white/80 text-[#51402a] transition-all duration-300 group-hover:border-[#d4b17a] group-hover:bg-[#e5c793] sm:flex">
          <ArrowUpRight
            size={18}
            strokeWidth={1.8}
            className="absolute transition-transform duration-300 group-hover:translate-x-8 group-hover:-translate-y-8 motion-reduce:transform-none"
          />

          <ArrowUpRight
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
            className="absolute -translate-x-8 translate-y-8 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden"
          />
        </span>
      </div>
    </Link>
  );
}

/* ==========================================
   HEADER SEARCH
========================================== */

export default function HeaderSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Search Logic */

  const searchResults = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return [];

    return availableProducts
      .map((product) => {
        const name = product.name?.toLowerCase() || "";
        const slug = product.slug?.toLowerCase() || "";

        const searchableText = [
          product.name,
          product.slug,
          product.category,
          product.description,
          product.badge,
          ...(product.variants || []).map((variant) => variant.label),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!searchableText.includes(search)) return null;

        const score =
          name === search
            ? 100
            : name.startsWith(search)
              ? 80
              : name.includes(search)
                ? 60
                : slug.includes(search)
                  ? 40
                  : 20;

        return { ...product, searchScore: score };
      })
      .filter(
        (result): result is Product & { searchScore: number } => result !== null
      )
      .sort((a, b) => b.searchScore - a.searchScore);
  }, [query]);

  /* Suggested Products */

  const suggestedProducts = useMemo(() => {
    const featured = availableProducts.filter((product) =>
      /featured|best.?sell|popular/i.test(product.badge || "")
    );

    return (featured.length ? featured : availableProducts).slice(0, 2);
  }, []);

  /* Close Search */

  const closeSearch = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  /* Auto Focus */

  useEffect(() => {
    if (!open) return;

    const timeout = setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 100);

    return () => clearTimeout(timeout);
  }, [open]);

  /* Outside Click & Escape */

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("[data-header-search-trigger]")) return;

      if (!panelRef.current?.contains(event.target)) {
        closeSearch();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSearch();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeSearch]);

  /* Submit Search */

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!searchResults.length) return;

    router.push(`/products/${searchResults[0].slug}`);
    closeSearch();
  };

  const hasQuery = Boolean(query.trim());

  const displayedProducts = hasQuery
    ? searchResults.slice(0, 3)
    : suggestedProducts;

  return (
    <div
      ref={panelRef}
      id="header-search"
      role="region"
      aria-label="Product search"
      aria-hidden={!open}
      inert={!open}
      className={`absolute top-full left-1/2 z-[100] mt-3 flex max-h-[calc(100dvh-150px)] w-[calc(100%_-_24px)] max-w-[650px] origin-top -translate-x-1/2 flex-col overflow-hidden rounded-[24px] border border-white/80 bg-[#fffdf8]/65 shadow-[0_18px_60px_rgba(82,60,27,0.12),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(255,255,255,0.5)] backdrop-blur-[16px] backdrop-saturate-[130%] backdrop-brightness-[1.04] transition-all duration-300 ease-out motion-reduce:transition-none sm:rounded-[28px] ${
        open
          ? "visible translate-y-0 scale-100 opacity-100"
          : "invisible -translate-y-3 scale-[0.97] opacity-0"
      }`}
    >
      {/* Search Input Area */}

      <div className="shrink-0 p-3 pb-0 sm:p-4 sm:pb-0">
        <div className="flex items-center gap-2.5">
          <form
            onSubmit={handleSearch}
            role="search"
            className="min-w-0 flex-1"
          >
            <div className="flex h-[52px] items-center gap-3 rounded-full border border-[#e4d8c4] bg-[#f7f2e9] pr-1.5 pl-4 transition-all duration-300 focus-within:border-[#c6a36b] focus-within:bg-white focus-within:ring-[3px] focus-within:ring-[#dfc89d]/20 sm:h-[56px] sm:pl-5">
              <Search
                size={21}
                strokeWidth={1.8}
                className="shrink-0 text-[#987440]"
              />

              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>

              <input
                ref={inputRef}
                id="product-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search peptides..."
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent font-sans text-base font-medium text-[#30291f] outline-none placeholder:font-normal placeholder:text-[#897d69] [&::-webkit-search-cancel-button]:hidden"
              />

              {/* Clear Input */}

              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="flex size-7 shrink-0 items-center justify-center rounded-full text-[#82735d] transition-colors duration-300 hover:bg-[#eee4d3] hover:text-text"
                >
                  <X size={16} strokeWidth={1.8} />
                </button>
              )}

              {/* Submit Button */}

              <button
                type="submit"
                disabled={!searchResults.length}
                aria-label="Open first matching product"
                className="group flex size-[38px] shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#e9d0a5] to-[#d2aa6c] text-[#3b2a12] transition-all duration-300 enabled:hover:scale-105 enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:size-[42px]"
              >
                <ArrowRight
                  size={20}
                  strokeWidth={1.9}
                  className="transition-transform duration-300 group-enabled:group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </form>

          {/* Close Panel */}

          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="group flex size-10 shrink-0 items-center justify-center rounded-full border border-[#e7ddcc] bg-white/80 text-[#493b27] transition-all duration-300 hover:border-[#d2b584] hover:bg-[#efe0c4] active:scale-95 sm:size-11"
          >
            <X
              size={20}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:rotate-90"
            />
          </button>
        </div>
      </div>

      {/* Search Results */}

      <section className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4">
        {/* Results Heading */}

        <header className="mb-2 flex items-center justify-between gap-3 px-2">
          <h3 className="flex items-center gap-2 font-heading text-[15px] font-bold tracking-[-0.025em] text-[#463822]">
            {hasQuery ? (
              <PackageSearch
                size={18}
                strokeWidth={1.7}
                className="text-[#a17b43]"
              />
            ) : (
              <TrendingUp
                size={18}
                strokeWidth={1.7}
                className="text-[#a17b43]"
              />
            )}

            {hasQuery ? "Search Results" : "Suggested for You"}
          </h3>

          {hasQuery && (
            <span
              aria-live="polite"
              className="font-sans text-[13px] font-medium text-[#80735e]"
            >
              {searchResults.length}{" "}
              {searchResults.length === 1 ? "result" : "results"}
            </span>
          )}
        </header>

        {/* Product List */}

        {displayedProducts.length > 0 ? (
          <div className="divide-y divide-[#e9e0d1]/80">
            {displayedProducts.map((product) => (
              <ProductResult
                key={product.id}
                product={product}
                onClose={closeSearch}
              />
            ))}
          </div>
        ) : (
          /* Empty State */

          <div className="flex flex-col items-center px-4 py-7 text-center">
            <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-linear-to-br from-[#f5ebd9] to-[#e9d5b1]">
              <PackageSearch
                size={27}
                strokeWidth={1.5}
                className="text-[#96713b]"
              />
            </div>

            <h3 className="font-heading text-[19px] font-extrabold tracking-[-0.035em] text-[#30291f]">
              No matches found.
            </h3>

            <p className="mt-1.5 font-sans text-sm text-[#776c5a]">
              Try a different product name or strength.
            </p>

            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="mt-3 font-sans text-sm font-bold text-[#89642e] underline decoration-[#d6b47c] underline-offset-4 transition-colors hover:text-[#49371f]"
            >
              Clear Search
            </button>
          </div>
        )}
      </section>

      {/* Explore Collection Footer */}

      <footer className="shrink-0 border-t border-[#e6d9c3]">
        <Link
          href="/shop"
          onClick={closeSearch}
          className="group flex items-center justify-center gap-3 bg-linear-to-r from-[#f4ead8] via-[#f9f3e8] to-[#f4ead8] px-5 py-3.5 font-heading text-[15px] font-bold tracking-[-0.025em] text-[#594120] transition-all duration-300 hover:from-[#eedbb8] hover:via-[#f5e7ce] hover:to-[#eedbb8]"
        >
          Explore All Products
          <ArrowUpRight
            size={18}
            strokeWidth={1.9}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </footer>
    </div>
  );
}

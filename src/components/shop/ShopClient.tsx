"use client";

import { useMemo, useState } from "react";
import { Search, X, ShieldCheck } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

import ProductCard from "../ProductCard";
import QuickView from "../QuickView";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

/* ==========================================
   ACTIVE PRODUCTS
========================================== */

const catalog = products.filter((product) => product.active !== false);

/* ==========================================
   PRODUCT PRICE
========================================== */

const getProductPrice = (product: Product) => {
  const price = Number(product.variants?.[product.defaultVariant ?? 0]?.price);

  return Number.isFinite(price) ? price : null;
};

/* ==========================================
   SHOP CLIENT
========================================== */

export default function ShopClient({
  initialSearch = "",
}: {
  initialSearch?: string;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("featured");

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  /* ==========================================
     SEARCH & SORT
  ========================================== */

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    const result = catalog.filter((product) => {
      if (!term) return true;

      const searchableText = [
        product.name,
        product.slug,
        product.category,
        product.description,
        ...(product.variants ?? []).map((variant) => variant.label),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(term);
    });

    switch (sort) {
      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));

      case "price-low":
        return result.sort(
          (a, b) =>
            (getProductPrice(a) ?? Infinity) - (getProductPrice(b) ?? Infinity)
        );

      case "price-high":
        return result.sort(
          (a, b) =>
            (getProductPrice(b) ?? -Infinity) -
            (getProductPrice(a) ?? -Infinity)
        );

      default:
        return result;
    }
  }, [search, sort]);

  return (
    <main className="min-h-screen bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero
        title="Research"
        highlight="Compounds."
        description="Explore our collection of premium research peptides."
        variant="shop"
      />

      {/* ==========================================
          PRODUCT COLLECTION
      ========================================== */}

      <section
        id="shop-products"
        aria-label="Shop products"
        className="relative isolate px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-7xl">
          {/* ==========================================
              SEARCH & SORT
          ========================================== */}

          <div className="relative z-30 flex min-w-0 flex-col gap-3 border-b border-[#E9DFCE] pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pb-6">
            {/* SEARCH INPUT */}

            <div className="group/search relative w-full min-w-0 sm:flex-1 lg:max-w-[420px]">
              <label htmlFor="shop-search" className="sr-only">
                Search products
              </label>

              {/* Search Icon */}

              <Search
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[#9D8053] transition-colors duration-300 group-focus-within/search:text-[#896531] sm:left-5"
              />

              {/* Search Field */}

              <input
                id="shop-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                autoComplete="off"
                className="h-12 w-full min-w-0 rounded-full border border-[#E6DCCB] bg-[#FAF7F0] pr-12 pl-12 font-sans text-base font-medium tracking-[-0.01em] text-[#29251F] shadow-[inset_0_1px_2px_rgba(112,80,30,0.02)] transition-all duration-300 outline-none placeholder:text-[#958875] hover:border-[#D6BE94] focus:border-[#C6A36A] focus:bg-[#FFFDF9] focus:shadow-[0_0_0_4px_rgba(198,163,106,0.12)] sm:h-[52px] sm:pl-13 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
              />

              {/* Clear Search */}

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E9DFCE] bg-white text-[#76572B] transition-all duration-300 hover:border-[#D9B77F] hover:bg-[#F2E5CE] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250]"
                >
                  <X size={15} strokeWidth={1.8} />
                </button>
              )}
            </div>

            {/* SORT DROPDOWN */}

            <div className="relative w-full shrink-0 sm:w-[210px]">
              <CustomSelect
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                placeholder="Sort products"
                className="w-full sm:w-[210px] sm:shrink-0"
                options={[
                  { value: "featured", label: "Featured" },
                  { value: "name", label: "Name A–Z" },
                  { value: "price-low", label: "Price: Low to High" },
                  { value: "price-high", label: "Price: High to Low" },
                ]}
              />
            </div>
          </div>

          {/* ==========================================
              PRODUCT GRID
          ========================================== */}

          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-8 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            /* ==========================================
                NO PRODUCTS FOUND
            ========================================== */

            <div className="relative isolate mt-6 flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-[26px] border border-[#E9DFCE] bg-linear-to-br from-[#FFFDF9] via-[#FBF7EF] to-[#F6EDDD] px-5 py-12 text-center sm:mt-8 sm:min-h-[380px] sm:rounded-[32px]">
              {/* Ambient Highlight */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,209,167,0.28)_0%,transparent_70%)]"
              />

              {/* Search Icon */}

              <div className="relative flex size-[76px] items-center justify-center rounded-full border border-[#E5D1AC] bg-linear-to-br from-[#FFFDF9] to-[#F1E0C1] shadow-[0_8px_25px_rgba(137,101,49,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)]">
                <Search
                  size={31}
                  strokeWidth={1.5}
                  className="text-[#896531]"
                />
              </div>

              {/* Heading */}

              <h2 className="mt-6 font-heading text-[25px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[32px]">
                No matching{" "}
                <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
                  products.
                </span>
              </h2>

              {/* Description */}

              <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed font-medium text-[#746B5E] sm:text-base">
                Try searching for another product or strength.
              </p>

              {/* Reset Button */}

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSort("featured");
                }}
                className="btn-primary mt-6 h-12 px-7 text-sm"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* ==========================================
              RESEARCH DISCLAIMER
          ========================================== */}

          <div className="mt-10 flex items-start justify-center gap-2.5 border-t border-[#E9DFCE] pt-5 sm:mt-12 sm:items-center sm:pt-6">
            <ShieldCheck
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#A48250] sm:mt-0"
            />

            <p className="font-sans text-[12px] leading-relaxed font-medium text-[#746B5E] sm:text-[13px]">
              All products are intended for{" "}
              <strong className="font-semibold text-[#49371F]">
                scientific and laboratory research only.
              </strong>{" "}
              Not for human or veterinary use.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          PRODUCT QUICK VIEW
      ========================================== */}

      {quickViewProduct && (
        <QuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </main>
  );
}

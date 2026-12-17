"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import QuickView from "./QuickView";

const PRODUCTS_PER_PAGE = 8;

export default function ProductGrid() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);

  const activeProducts = products.filter((product) => product.active !== false);

  const displayedProducts = activeProducts.slice(0, visibleCount);

  const hasMoreProducts = visibleCount < activeProducts.length;

  const progress = activeProducts.length
    ? (displayedProducts.length / activeProducts.length) * 100
    : 0;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PRODUCTS_PER_PAGE);
  };

  return (
    <section
      id="shop"
      aria-labelledby="collection-heading"
      className="relative overflow-hidden px-4 py-12 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}

        <header
          data-aos="fade-up"
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-10"
        >
          <h2
            id="collection-heading"
            className="section-heading tracking-[-0.055em] text-text"
          >
            Our{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
              Collection.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[560px] font-sans text-md leading-relaxed tracking-[-0.01em] text-[#746b5e] md:text-xl">
            Research peptides, blends and lab essentials.
          </p>
        </header>

        {/* Product Grid */}

        {displayedProducts.length > 0 ? (
          <>
            <div
              id="collection-products"
              className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8"
            >
              {displayedProducts.map((product, index) => (
                <div
                  key={product.id}
                  data-aos="fade-up"
                  data-aos-delay={(index % 4) * 80}
                  className="h-full min-w-0"
                >
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </div>
              ))}
            </div>

            {/* Explore More Products */}

            {hasMoreProducts && (
              <div className="mx-auto mt-9 flex max-w-3xl items-center justify-center gap-4 sm:mt-12 sm:gap-7">
                {/* See More Button */}

                <button
                  type="button"
                  onClick={handleLoadMore}
                  aria-controls="collection-products"
                  className="group relative inline-flex h-[52px] shrink-0 items-center justify-center gap-5 overflow-hidden rounded-full border border-[#d9c4a0] bg-[#faf5eb] pr-1.5 pl-6 shadow-[0_4px_14px_rgba(134,99,51,0.06)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#c6a36a] hover:bg-[#f3e6cf] hover:shadow-[0_8px_22px_rgba(134,99,51,0.13)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a48250] motion-reduce:transform-none sm:h-[58px] sm:gap-7 sm:pr-2 sm:pl-8"
                >
                  <span className="font-heading text-[15px] font-bold tracking-[-0.025em] text-[#3c3020] sm:text-base">
                    Explore More
                  </span>

                  {/* Animated Arrow */}

                  <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-to-br from-[#ead1a6] via-[#dfbd86] to-[#cda365] text-[#3c2b13] transition-transform duration-500 group-hover:scale-105 sm:size-[42px]">
                    <ArrowDown
                      size={20}
                      strokeWidth={1.9}
                      aria-hidden="true"
                      className="absolute transition-transform duration-500 ease-in-out group-hover:translate-y-10 motion-reduce:transform-none"
                    />

                    <ArrowDown
                      size={20}
                      strokeWidth={1.9}
                      aria-hidden="true"
                      className="absolute -translate-y-10 transition-transform duration-500 ease-in-out group-hover:translate-y-0 motion-reduce:hidden"
                    />
                  </span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-[24px] border border-[#e8dfd1] bg-[#f7f2e9] px-6 py-16 text-center">
            <p className="font-sans text-base font-medium text-muted">
              Our collection is currently being updated. Please check back soon.
            </p>
          </div>
        )}
      </div>

      {/* Quick View Modal */}

      {quickViewProduct && (
        <QuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { ArrowUpRight, FlaskConical, ShoppingBag, Plus } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

import { useCart } from "@/context/CartContext";

/* ==========================================
   PRICE FORMATTER
========================================== */

function formatPrice(value?: number) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value));
}

/* ==========================================
   PRODUCT SHOWCASE CARD
========================================== */

function ShowcaseCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();

  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasDiscount =
    price != null && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  const canAdd =
    Boolean(variant) &&
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0) &&
    price != null &&
    Number(price) > 0;

  const handleAddToCart = () => {
    if (!variant || !canAdd) return;

    addItem(product, variant, 1);
    openCart();
  };

  return (
    <article className="group relative flex h-[168px] w-[320px] shrink-0 items-stretch gap-3 overflow-hidden rounded-[24px] border border-[#e5d8c1] bg-linear-to-br from-white via-[#fffefa] to-[#faf5ec] p-2 shadow-[0_4px_12px_rgba(128,95,43,0.05)] transition-all duration-500 hover:-translate-y-1 hover:border-[#ccaa73] hover:shadow-[0_12px_30px_rgba(137,100,42,0.14)] motion-reduce:transform-none sm:h-[190px] sm:w-[400px] sm:gap-4 sm:rounded-[28px] sm:p-2.5 lg:h-[204px] lg:w-[430px]">
      {/* Product Image */}

      <Link
        href={productUrl}
        aria-label={`View ${product.name}`}
        className="relative block w-[125px] shrink-0 overflow-hidden rounded-[18px] bg-[#f5efe4] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a48250] sm:w-[158px] sm:rounded-[21px] lg:w-[176px]"
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 125px, (max-width: 1024px) 158px, 176px"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07] motion-reduce:transform-none"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <FlaskConical
              size={44}
              strokeWidth={1.3}
              className="text-[#b6996c]"
            />
          </div>
        )}
      </Link>

      {/* Product Content */}

      <div className="flex min-w-0 flex-1 flex-col justify-between py-2 pr-2 sm:py-3 sm:pr-3">
        <div className="min-w-0">
          {/* Category */}

          <p className="truncate font-sans text-[11px] font-semibold tracking-[0.09em] text-[#89734e] uppercase sm:text-xs">
            {product.category || "Research Peptides"}
          </p>

          {/* Product Name */}

          <Link
            href={productUrl}
            className="mt-1.5 block rounded-sm focus-visible:outline-2 focus-visible:outline-[#a48250]"
          >
            <h3 className="line-clamp-2 font-heading text-[17px] leading-[1.2] font-extrabold tracking-[-0.04em] text-[#29251f] transition-colors duration-300 group-hover:text-[#876231] sm:text-[21px] lg:text-[22px]">
              {product.name}
            </h3>
          </Link>

          {/* Strength */}

          {strength && (
            <div className="mt-2.5 flex items-center gap-1.5 sm:mt-3">
              <span className="inline-flex min-h-7 items-center justify-center rounded-full border border-[#e3cca4] bg-linear-to-br from-[#f5e8d0] to-[#ead3a9] px-3 py-1 font-sans text-xs leading-tight font-bold text-[#63471e] sm:min-h-[30px] sm:px-3.5 sm:text-[13px]">
                {strength}
              </span>

              {variants.length > 1 && (
                <Link
                  href={productUrl}
                  aria-label={`View ${variants.length - 1} more strengths`}
                  className="inline-flex h-7 items-center justify-center rounded-full border border-[#e8dfd0] bg-[#faf7f0] px-2.5 font-sans text-xs font-semibold text-[#78664a] transition-colors duration-300 hover:border-[#ceb07c] hover:bg-[#f1e3ca] sm:h-[30px]"
                >
                  +{variants.length - 1}
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Price & Cart */}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          {/* Product Pricing */}

          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            {formatPrice(price) ? (
              <>
                <span className="font-heading text-[19px] leading-none font-extrabold tracking-[-0.04em] text-[#866333] tabular-nums sm:text-[23px]">
                  {formatPrice(price)}
                </span>

                {hasDiscount && (
                  <span className="font-sans text-xs leading-none font-medium text-[#938675] line-through decoration-[#ae9d83] tabular-nums sm:text-sm">
                    {formatPrice(compareAt)}
                  </span>
                )}
              </>
            ) : (
              <span className="font-sans text-sm font-semibold text-muted">
                View pricing
              </span>
            )}
          </div>

          {/* Interactive Cart Button */}

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!canAdd}
            aria-label={`Add ${product.name} to cart`}
            title={canAdd ? "Add to Cart" : "Unavailable"}
            className="group/cart relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-to-br from-[#ecd5ac] via-[#dfbc83] to-[#cba064] text-[#3b2a12] shadow-[0_3px_10px_rgba(153,108,42,0.14)] transition-all duration-300 enabled:hover:scale-105 enabled:hover:shadow-[0_6px_16px_rgba(153,108,42,0.25)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48250] sm:size-12"
          >
            <ShoppingBag
              size={20}
              strokeWidth={1.8}
              className="absolute transition-transform duration-500 group-hover/cart:-translate-y-12 motion-reduce:translate-y-0"
            />

            <Plus
              size={23}
              strokeWidth={1.8}
              aria-hidden="true"
              className="absolute translate-y-12 -rotate-90 transition-transform duration-500 group-hover/cart:translate-y-0 group-hover/cart:rotate-0 motion-reduce:hidden"
            />
          </button>
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   PRODUCT MARQUEE
========================================== */

export default function CardSlider({
  currentProduct = null,
}: {
  currentProduct?: Product | null;
}) {
  const [isFocused, setIsFocused] = useState(false);

  const sortedProducts = useMemo(() => {
    const displayProducts = products.filter(
      (product) =>
        product.active !== false && product.slug !== currentProduct?.slug
    );

    return currentProduct
      ? [...displayProducts].sort((a, b) => {
          const aMatch = a.category === currentProduct.category ? 1 : 0;
          const bMatch = b.category === currentProduct.category ? 1 : 0;

          return bMatch - aMatch;
        })
      : displayProducts;
  }, [currentProduct]);

  if (!sortedProducts.length) return null;

  return (
    <section
      id="research-favorites"
      aria-labelledby="research-favorites-title"
      className="relative isolate overflow-hidden  py-12 md:py-14"
    >
      {/* Section Header */}

      <header className="mx-auto mb-5 max-w-3xl px-5 text-center sm:mb-7">
        <h2
          id="research-favorites-title"
          data-aos="fade-up"
          className="section-heading tracking-[-0.055em] text-text"
        >
          Discover{" "}
          <span className="bg-linear-to-r from-[#896531] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
            More.
          </span>
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="mx-auto mt-3 max-w-[520px] font-sans text-md leading-relaxed tracking-[-0.015em] text-[#746b5e] md:text-xl"
        >
          Explore more from the Pep Dept. collection.
        </p>
      </header>

      {/* Continuous Product Marquee */}

      <div
        data-aos="fade-up"
        data-aos-delay="150"
        className="relative mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8"
      >
        <div
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
          className="flex w-full flex-col gap-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] motion-reduce:hidden lg:[mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
        >
          {/* First Row — Left */}

          <Marquee
            speed={38}
            direction="left"
            pauseOnHover
            pauseOnClick
            play={!isFocused}
            gradient={false}
            autoFill
          >
            {sortedProducts
              .filter((_, index) => index % 2 === 0)
              .map((product) => (
                <div
                  key={product.id ?? product.slug}
                  className="mx-2 py-2 sm:mx-2.5 sm:py-2.5 lg:mx-3"
                >
                  <ShowcaseCard product={product} />
                </div>
              ))}
          </Marquee>

          {/* Second Row — Right */}

          {sortedProducts.length > 1 && (
            <Marquee
              speed={38}
              direction="right"
              pauseOnHover
              pauseOnClick
              play={!isFocused}
              gradient={false}
              autoFill
            >
              {sortedProducts
                .filter((_, index) => index % 2 !== 0)
                .map((product) => (
                  <div
                    key={product.id ?? product.slug}
                    className="mx-2 py-2 sm:mx-2.5 sm:py-2.5 lg:mx-3"
                  >
                    <ShowcaseCard product={product} />
                  </div>
                ))}
            </Marquee>
          )}
        </div>

        {/* Reduced Motion — Manual Scrolling */}

        <div className="hidden snap-x snap-mandatory gap-4 overflow-x-auto px-4 py-5 motion-reduce:flex">
          {sortedProducts.map((product) => (
            <div
              key={product.id ?? product.slug}
              className="shrink-0 snap-start"
            >
              <ShowcaseCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Explore Collection */}

      <div
        data-aos="fade-up"
        data-aos-delay="200"
        className="mt-5 flex justify-center sm:mt-7"
      >
        <Link href="/shop" className="btn-primary">
          Explore All Products
          <ArrowUpRight size={20} strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}

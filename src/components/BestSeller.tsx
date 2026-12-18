"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { ShoppingBag, FlaskConical, ArrowUpRight } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

function formatPrice(value?: number) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value));
}

/* Product Card */

function ShowcaseCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();

  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasPrice = price != null && Number.isFinite(Number(price));

  const hasDiscount =
    price != null && compareAt != null && Number(compareAt) > Number(price);

  const inStock =
    !!variant &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) > 0);

  const canAdd = inStock && hasPrice;

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  /* Direct Add to Cart */

  const handleAddToCart = () => {
    if (!variant || !canAdd) return;

    addItem(product, variant, 1);
    openCart();
  };

  return (
    <article className="group relative flex h-full w-[225px] flex-col overflow-hidden rounded-[22px] border border-[#E9E1D5] bg-[#FFFDF9] p-2 transition-all duration-500 hover:border-[#CEB181] hover:shadow-[0_12px_35px_rgba(125,91,37,0.09)] sm:w-[265px] sm:p-2.5 lg:w-[300px]">
      {/* Product Image */}

      <Link
        href={productUrl}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden rounded-[16px]"
      >
        <figure className="relative aspect-square overflow-hidden bg-[#F5F1EA]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 225px, (max-width: 1024px) 265px, 300px"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.045]"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={52}
                strokeWidth={1.2}
                className="text-[#BA9B69]"
              />
            </div>
          )}

          {/* Strength Badge */}

          {strength && (
            <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 font-sans text-[11px] font-bold text-[#3B3020] shadow-[0_2px_8px_rgba(0,0,0,0.04)] backdrop-blur-md sm:text-xs">
              {strength}

              {variants.length > 1 && (
                <span className="font-semibold text-[#916E39]">
                  +{variants.length - 1}
                </span>
              )}
            </span>
          )}

          {/* Product Link */}

          <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#352B1D] backdrop-blur-md transition-all duration-300 group-hover:bg-[#EAD1A7] sm:size-9">
            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
          </span>
        </figure>
      </Link>

      {/* Product Information */}

      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2 sm:px-3 sm:pt-5 sm:pb-3">
        {/* Category */}

        <p className="truncate font-sans text-[10px] font-semibold tracking-[0.12em] text-[#85755E] uppercase sm:text-[11px]">
          {product.category || "Research Peptides"}
        </p>

        {/* Product Name */}

        <Link href={productUrl} className="mt-1.5 block">
          <h3 className="line-clamp-2 min-h-[2.4em] font-heading text-[19px] leading-[1.2] font-semibold tracking-[-0.035em] text-[#211D18] transition-colors duration-300 hover:text-[#926E38] sm:text-[22px] lg:text-[24px]">
            {product.name}
          </h3>
        </Link>

        {/* Price & Cart */}

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-2 border-t border-[#EAE3D8] pt-3.5 sm:pt-4">
            {/* Price */}

            <div className="flex min-w-0 flex-col items-start justify-center">
              {hasPrice ? (
                <>
                  {hasDiscount && (
                    <span className="mb-0.5 font-sans text-xs font-medium text-[#91887B] line-through sm:text-[13px]">
                      {formatPrice(compareAt)}
                    </span>
                  )}

                  <span className="font-heading text-[21px] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-[#211D18] tabular-nums sm:text-[25px]">
                    {formatPrice(price)}
                  </span>
                </>
              ) : (
                <span className="font-sans text-sm font-semibold text-[#756A58]">
                  Price pending
                </span>
              )}
            </div>

            {/* Direct Add to Cart */}

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canAdd}
              aria-label={
                !inStock
                  ? `${product.name} is out of stock`
                  : !hasPrice
                    ? `${product.name} is unavailable`
                    : `Add ${product.name} to cart`
              }
              title={
                !inStock
                  ? "Out of Stock"
                  : !hasPrice
                    ? "Unavailable"
                    : "Add to Cart"
              }
              className="group/cart relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D8B982] bg-linear-to-br from-[#EAD1A7] to-[#D9B77F] text-[#3B2A12] shadow-[0_3px_8px_rgba(137,100,42,0.10)] transition-all duration-300 enabled:hover:border-[#C49C60] enabled:hover:shadow-[0_5px_15px_rgba(137,100,42,0.20)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250] disabled:cursor-not-allowed disabled:opacity-40 sm:size-12"
            >
              <ShoppingBag
                size={21}
                strokeWidth={1.8}
                className="relative z-10 transition-transform duration-300 group-enabled/cart:group-hover/cart:scale-110"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/* Best Sellers & Related Products */

interface BestSellerProps {
  currentProduct?: Product | null;
  title?: string;
  highlight?: string;
  description?: string;
}

export default function BestSeller({
  currentProduct = null,
  title = "Related",
  highlight = "Compounds.",
  description,
}: BestSellerProps) {
  const [paused, setPaused] = useState(false);

  /* Product Filtering & Sorting */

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
  }, [currentProduct?.slug, currentProduct?.category]);

  if (!sortedProducts.length) return null;

  return (
    <section
      id="bestsellers"
      aria-labelledby="bestsellers-title"
      className="relative isolate overflow-hidden py-12 md:py-14"
    >
      {/* Section Header */}

      <header className="mx-auto mb-5 max-w-4xl px-5 text-center sm:mb-8">
        <h2
          id="bestsellers-title"
          data-aos="fade-up"
          className="section-heading text-[#211D18]!"
        >
          {title}{" "}
          <span className="bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent!">
            {highlight}
          </span>
        </h2>
      </header>

      {/* Continuous Product Marquee */}

      <div
        data-aos="fade-up"
        data-aos-delay="200"
        className="relative mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8"
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setPaused(false);
          }
        }}
      >
        <Marquee
          autoFill
          play={!paused}
          speed={38}
          direction="left"
          pauseOnHover
          pauseOnClick
          gradient={false}
          className="py-4 sm:py-5"
        >
          {sortedProducts.map((product) => (
            <div
              key={product.id ?? product.slug}
              className="mx-1.5 flex h-full sm:mx-2.5 lg:mx-3"
            >
              <ShowcaseCard product={product} />
            </div>
          ))}
        </Marquee>

        {/* Left Edge Fade */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-linear-to-r from-background via-background/60 to-transparent md:block lg:w-28"
        />

        {/* Right Edge Fade */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-linear-to-l from-background via-background/60 to-transparent md:block lg:w-28"
        />
      </div>
    </section>
  );
}

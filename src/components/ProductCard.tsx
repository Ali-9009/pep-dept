"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Eye, FlaskConical, FileCheck2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

const MAX_VISIBLE_VARIANTS = 2;

const formatPrice = (price: number) => {
  if (price == null || !Number.isFinite(Number(price))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));
};

export default function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
}) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );

  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const { addItem } = useCart();

  const variants = product.variants ?? [];
  const variant = variants[selectedVariant];

  const inStock =
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0);

  const hasPrice =
    variant?.price != null && Number.isFinite(Number(variant.price));

  const canAdd = Boolean(variant && inStock && hasPrice);

  // Always include selected dosage in the visible list.
  const visibleIndices = Array.from(
    { length: Math.min(MAX_VISIBLE_VARIANTS, variants.length) },
    (_, index) => index
  );

  if (
    selectedVariant >= MAX_VISIBLE_VARIANTS &&
    visibleIndices.length === MAX_VISIBLE_VARIANTS
  ) {
    visibleIndices[MAX_VISIBLE_VARIANTS - 1] = selectedVariant;
  }

  const hiddenCount = Math.max(0, variants.length - MAX_VISIBLE_VARIANTS);

  const handleAddToCart = () => {
    if (!canAdd || adding) return;

    try {
      setAdding(true);
      setError("");

      addItem(product, variant, 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add to cart.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group @container relative flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#e5ddcf] bg-[#fffefa] shadow-[0_2px_8px_rgba(112,87,48,0.035)] transition-all duration-500 hover:-translate-y-1 hover:border-[#cdb184] hover:shadow-[0_12px_32px_rgba(125,94,48,0.12)] motion-reduce:transform-none sm:rounded-[28px]">
      {/* Product Image */}

      <div className="relative isolate aspect-square overflow-hidden rounded-t-[21px] bg-[#f5f1e9] sm:rounded-t-[27px]">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 block rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a48250]"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transform-none"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={48}
                strokeWidth={1.2}
                className="text-[#b6996c]"
              />
            </div>
          )}
        </Link>

        {/* View COA */}

        <Link
          href="/coa"
          aria-label="View COA"
          className="group/coa absolute top-2 left-2 z-20 inline-flex h-6 items-center justify-center gap-1 rounded-full border border-white/70 bg-white/70 px-2 font-sans text-[9px] leading-none font-semibold whitespace-nowrap text-[#49371f] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#d9b77f] hover:bg-[#f7ecda] sm:top-3 sm:left-3 sm:h-7 sm:px-2.5 sm:text-[11px]"
        >
          View COA
        </Link>

        {/* Quick View */}

        <button
          type="button"
          onClick={() => onQuickView?.(product)}
          aria-label={`Quick view ${product.name}`}
          className="group/eye absolute top-2.5 right-2.5 z-20 flex size-8 items-center justify-center rounded-full border border-white/80 bg-white/65 text-[#403629] shadow-[0_3px_10px_rgba(90,65,30,0.08)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48250] sm:top-3.5 sm:right-3.5 sm:size-10"
        >
          <Eye
            size={18}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover/eye:scale-110"
          />
        </button>
      </div>

      {/* Floating Strength Selector */}

      <div className="relative z-10 -mt-4 flex min-h-8 justify-center px-2 sm:-mt-[18px] sm:min-h-9">
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-0.5 rounded-[20px] border border-[#e8dfd1] bg-[#fffdf8]/95 p-[3px] shadow-[0_3px_10px_rgba(100,75,35,0.09)] backdrop-blur-xl">
          {(variants.length === 1 ? [0] : visibleIndices).map((index) => {
            const item = variants[index];
            const selected = variants.length === 1 || selectedVariant === index;

            const unavailable =
              item.inStock === false ||
              (item.stock != null && Number(item.stock) < 1);

            return (
              <button
                key={item.id}
                type="button"
                disabled={unavailable}
                onClick={() => {
                  setSelectedVariant(index);
                  setError("");
                }}
                aria-pressed={selected}
                title={item.label}
                className={`inline-flex h-[26px] shrink-0 items-center justify-center rounded-full px-2.5 font-sans text-xs leading-none font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#a48250] sm:h-7 sm:px-3.5 sm:text-[13px] ${
                  selected
                    ? "bg-linear-to-br from-[#ead1a7] to-[#d9b77f] text-[#3b2a12] shadow-[0_1px_4px_rgba(137,100,42,0.12)]"
                    : "text-[#675a46] hover:bg-[#f2e7d3] hover:text-[#362713]"
                } ${unavailable ? "cursor-not-allowed opacity-40" : ""}`}
              >
                {item.label}
              </button>
            );
          })}

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => onQuickView?.(product)}
              aria-label={`View ${hiddenCount} more variants of ${product.name}`}
              className="inline-flex h-[26px] items-center justify-center rounded-full px-2.5 font-sans text-xs font-bold text-[#695d4c] transition-colors duration-300 hover:bg-[#f2e7d3] sm:h-7 sm:px-3 sm:text-[13px]"
            >
              +{hiddenCount}
            </button>
          )}
        </div>
      </div>

      {/* Product Information */}

      <div className="flex min-w-0 flex-1 flex-col px-3 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-4">
        {/* Product Name */}

        <Link
          href={`/products/${product.slug}`}
          className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48250]"
        >
          <h3 className="line-clamp-2 font-heading text-[16px] leading-[1.3] font-extrabold tracking-[-0.035em] text-[#29251f] transition-colors duration-300 hover:text-[#98713b] sm:text-[20px] xl:text-[21px]">
            {product.name}
          </h3>
        </Link>

        {/* Price & Add to Cart */}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5 sm:pt-3">
          {/* Pricing */}

          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-heading text-[19px] leading-tight font-extrabold tracking-[-0.04em] text-[#866333] tabular-nums sm:text-[23px]">
              {hasPrice ? formatPrice(variant.price) : "Price pending"}
            </span>

            {hasPrice &&
              variant.compareAt != null &&
              Number(variant.compareAt) > Number(variant.price) && (
                <span className="font-sans text-[12px] leading-none font-medium text-[#897e6e] line-through decoration-[#a99b84] tabular-nums sm:text-[14px]">
                  {formatPrice(variant.compareAt)}
                </span>
              )}
          </div>

          {/* Expanding Add to Cart */}

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!canAdd || adding}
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
            className="group/cart relative inline-flex h-10 shrink-0 items-center justify-end overflow-hidden rounded-full bg-linear-to-br from-[#ead0a4] via-[#dfbd86] to-[#cfa566] text-[#392910] shadow-[0_3px_10px_rgba(153,108,42,0.14)] transition-all duration-500 hover:shadow-[0_6px_18px_rgba(153,108,42,0.22)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48250] sm:h-12"
          >
            {/* Expanding Label */}

            <span className="hidden max-w-0 overflow-hidden font-sans text-sm font-bold whitespace-nowrap opacity-0 transition-all duration-500 ease-out group-hover/cart:max-w-[115px] group-hover/cart:pl-4 group-hover/cart:opacity-100 group-focus-visible/cart:max-w-[115px] group-focus-visible/cart:pl-4 group-focus-visible/cart:opacity-100 motion-reduce:transition-none @min-[290px]:block">
              {adding
                ? "Adding..."
                : !inStock
                  ? "Out of Stock"
                  : !hasPrice
                    ? "Unavailable"
                    : "Add to Cart"}
            </span>

            {/* Plus Icon */}

            <span className="flex size-10 shrink-0 items-center justify-center sm:size-12">
              {adding ? (
                <span
                  aria-hidden="true"
                  className="size-5 animate-spin rounded-full border-2 border-[#493318]/25 border-t-[#493318]"
                />
              ) : (
                <Plus
                  size={23}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover/cart:rotate-180 motion-reduce:transform-none"
                />
              )}
            </span>
          </button>
        </div>

        {/* Availability */}

        {(!inStock || !hasPrice) && (
          <p className="mt-2 font-sans text-sm font-semibold text-muted">
            {!inStock ? "Out of Stock" : "Unavailable"}
          </p>
        )}

        {/* Error Message */}

        {error && (
          <p role="alert" className="mt-2 font-sans text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    </article>
  );
}

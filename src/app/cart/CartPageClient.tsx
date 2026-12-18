"use client";

import Link from "next/link";

import {
  ArrowLeft,
  ShoppingBag,
  LockKeyhole,
  Trash2,
  Sparkles,
  PackageOpen,
  ReceiptText,
} from "lucide-react";

import { formatCartMoney, useCart } from "@/context/CartContext";

import CartLineItem from "@/components/cart/CartLineItem";
import FreeShippingProgress from "@/components/cart/FreeShippingProgress";

/* ==========================================
   EMPTY CART
========================================== */

function EmptyCart() {
  return (
    <div className="relative isolate flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-[24px] border border-[#E9DFCE] bg-linear-to-br from-[#FFFDF9] via-[#FCF8F1] to-[#F7EDDC] px-5 py-12 text-center sm:min-h-[420px] sm:rounded-[30px] sm:py-16">
      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,#EBD6B2_0%,transparent_65%)] opacity-40"
      />

      {/* Decorative Rings */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] left-1/2 -z-10 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DCC8A5]/30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] left-1/2 -z-10 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DCC8A5]/35"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] left-1/2 -z-10 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DCC8A5]/40"
      />

      {/* Empty Cart Illustration */}

      <div className="relative mb-7">
        <span
          aria-hidden="true"
          className="absolute inset-0 -rotate-[14deg] rounded-[26px] border border-[#DFC69D] bg-linear-to-br from-[#F4E5CB] to-[#E7CCA0]"
        />

        <span className="relative flex size-[88px] items-center justify-center rounded-[26px] border border-white bg-white/85 text-[#896531] shadow-[0_12px_30px_rgba(128,87,26,0.12)] backdrop-blur-md sm:size-[100px] sm:rounded-[30px]">
          <PackageOpen size={43} strokeWidth={1.35} aria-hidden="true" />
        </span>
      </div>

      <h2 className="font-heading text-[28px] leading-tight font-bold tracking-[-0.055em] text-[#211D18] sm:text-[36px]">
        Your cart is{" "}
        <span className="bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent">
          empty.
        </span>
      </h2>

      <p className="mt-3 max-w-[350px] font-sans text-[15px] leading-relaxed font-medium text-[#6D6253] sm:text-base">
        Explore our collection of research compounds to get started.
      </p>

      <Link
        href="/shop"
        className="btn-primary mt-7 h-[52px] min-w-[190px] px-7 text-[15px]"
      >
        Explore Products
      </Link>
    </div>
  );
}

/* ==========================================
   CART LOADING
========================================== */

function CartLoading() {
  return (
    <div
      role="status"
      aria-label="Loading your cart"
      className="overflow-hidden rounded-[24px] border border-[#E9DFCE] bg-[#FFFEFB] px-4 sm:rounded-[30px] sm:px-7"
    >
      <span className="sr-only">Loading your cart...</span>

      <div className="divide-y divide-[#EDE5D8]">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="flex animate-pulse items-center gap-4 py-5 motion-reduce:animate-none sm:gap-6 sm:py-7"
          >
            <div className="size-20 shrink-0 rounded-[18px] bg-[#F3EDE2] sm:size-[110px] sm:rounded-[22px]" />

            <div className="min-w-0 flex-1 space-y-3">
              <div className="h-5 w-3/5 rounded-full bg-[#EFE7D9]" />

              <div className="h-3 w-2/5 rounded-full bg-[#F3EDE2]" />

              <div className="h-9 w-24 rounded-full bg-[#F3EDE2]" />
            </div>

            <div className="hidden h-6 w-20 rounded-full bg-[#EFE7D9] sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   SHOPPING CART
========================================== */

export default function CartPageClient() {
  const { items, itemCount, subtotal, hydrated, clearCart } = useCart();

  const hasItems = hydrated && items.length > 0;

  /* ==========================================
     BUNDLE SAVINGS
  ========================================== */

  const bundleSavings = items.reduce((total, item) => {
    const packSize = Number(item.packSize) || 1;
    const unitPrice = Number(item.unitPrice);

    if (!Number.isFinite(unitPrice)) return total;

    const regularPackPrice = unitPrice * packSize;
    const packPrice = Number(item.price) || 0;

    return total + Math.max(0, regularPackPrice - packPrice) * item.quantity;
  }, 0);

  return (
    <main className="relative isolate min-h-screen bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white pt-[calc(var(--header-offset,88px)+24px)] pb-12 font-sans text-[#29251F] sm:pb-16 lg:pt-[calc(var(--header-offset,88px)+32px)] lg:pb-20">
      {/* ==========================================
          BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[450px] overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,#F0DFC1_0%,transparent_60%)] opacity-55" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,#F1E2C8_0%,transparent_55%)] opacity-55" />

        <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#FEFCF9]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
            CART HEADER
        ========================================== */}

        <header className="mb-6 flex items-center justify-between gap-3 sm:mb-8 lg:mb-9">
          <div className="min-w-0">
            <div className="flex items-center gap-3 sm:gap-4">
              <h1 className="font-heading text-[clamp(2.2rem,4.5vw,3.65rem)] leading-[1.1] font-bold tracking-[-0.055em] text-[#211D18]">
                Your{" "}
                <span className="bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent">
                  Cart.
                </span>
              </h1>

              {/* Item Count */}

              {hydrated && (
                <span className="inline-flex h-7 shrink-0 items-center justify-center rounded-full border border-[#E6D4B3] bg-[#F7ECD7] px-2.5 font-sans text-[12px] font-bold whitespace-nowrap text-[#805D2D] tabular-nums sm:h-8 sm:px-3.5 sm:text-[14px]">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
              )}
            </div>

            <p className="mt-3 hidden font-sans text-[16px] leading-relaxed font-medium text-[#746B5E] sm:block">
              Review your selected research compounds.
            </p>
          </div>

          {/* Continue Shopping */}

          <Link
            href="/shop"
            className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#E5D8C1] bg-white/75 px-3.5 font-sans text-[13px] font-semibold whitespace-nowrap text-[#49371F] shadow-[0_2px_6px_rgba(110,79,30,0.04)] backdrop-blur-md transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F8F1E5] sm:h-12 sm:gap-2.5 sm:px-5 sm:text-[14px]"
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            <span className="hidden sm:inline">Continue Shopping</span>

            <span className="sm:hidden">Shop</span>
          </Link>
        </header>

        {/* ==========================================
            CART LAYOUT
        ========================================== */}

        {!hydrated ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_370px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-8">
            <CartLoading />

            {/* Summary Skeleton */}

            <div
              aria-hidden="true"
              className="hidden animate-pulse space-y-6 rounded-[28px] border border-[#E9DFCE] bg-[#FFFEFB] p-7 motion-reduce:animate-none lg:block"
            >
              <div className="h-7 w-3/5 rounded-full bg-[#EFE7D9]" />

              <div className="h-20 rounded-[18px] bg-[#F3EDE2]" />

              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center justify-between">
                    <div className="h-4 w-20 rounded-full bg-[#F3EDE2]" />

                    <div className="h-4 w-24 rounded-full bg-[#F3EDE2]" />
                  </div>
                ))}
              </div>

              <div className="h-[52px] rounded-full bg-[#EFE7D9]" />
            </div>
          </div>
        ) : !hasItems ? (
          /* Empty Cart */

          <EmptyCart />
        ) : (
          <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-7 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-9">
            {/* ==========================================
                CART PRODUCTS
            ========================================== */}

            <section
              aria-labelledby="cart-products-heading"
              className="min-w-0"
            >
              <div className="overflow-hidden rounded-[24px] border border-[#E9DFCE] bg-[#FFFEFB] shadow-[0_4px_24px_rgba(110,79,30,0.04)] sm:rounded-[30px]">
                {/* Products Header */}

                <header className="flex items-center justify-between gap-3 border-b border-[#EDE5D8] px-4 py-4 sm:px-7 sm:py-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="hidden size-11 shrink-0 items-center justify-center rounded-[14px] border border-[#E9DABF] bg-linear-to-br from-[#FCF7EE] to-[#F3E5CC] text-[#896531] sm:flex">
                      <ShoppingBag
                        size={21}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>

                    <h2
                      id="cart-products-heading"
                      className="font-heading text-[18px] leading-tight font-bold tracking-[-0.04em] text-[#211D18] sm:text-[22px]"
                    >
                      Selected Products
                    </h2>
                  </div>

                  {/* Clear Cart */}

                  <button
                    type="button"
                    onClick={clearCart}
                    className="group inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-2 font-sans text-[12px] font-semibold whitespace-nowrap text-[#80705A] transition-all duration-300 hover:bg-[#FFF0EB] hover:text-[#A34535] sm:gap-2 sm:px-3 sm:text-[13px]"
                  >
                    <Trash2
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-rotate-12"
                    />
                    Clear Cart
                  </button>
                </header>

                {/* Cart Items */}

                <div className="divide-y divide-[#EDE5D8] px-4 sm:px-7">
                  {items.map((item) => (
                    <CartLineItem key={item.key} item={item} />
                  ))}
                </div>
              </div>
            </section>

            {/* ==========================================
                ORDER SUMMARY
            ========================================== */}

            <aside
              aria-labelledby="order-summary-heading"
              className="min-w-0 lg:sticky lg:top-[calc(var(--header-offset,96px)+16px)]"
            >
              <div className="relative isolate overflow-hidden rounded-[26px] border border-[#E5D7BF] bg-[#FFFEFB] shadow-[0_10px_35px_rgba(112,81,31,0.065)] sm:rounded-[30px]">
                {/* ==========================================
                    SUMMARY HEADER
                ========================================== */}

                <header className="relative isolate overflow-hidden border-b border-[#E8D9BE] bg-linear-to-br from-[#FCF6EB] via-[#F8EDDA] to-[#EEDBB8] px-5 py-5 sm:px-7 sm:py-6">
                  {/* Decorative Lines */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-20 -z-10 size-[240px] rounded-full border border-white/70"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-12 -z-10 size-[180px] rounded-full border border-white/80"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 -right-4 -z-10 size-[120px] rounded-full border border-white/90"
                  />

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2
                        id="order-summary-heading"
                        className="font-heading text-[24px] leading-tight font-bold tracking-[-0.05em] text-[#211D18] sm:text-[27px]"
                      >
                        Order Summary
                      </h2>

                      <p className="mt-1.5 font-sans text-[14px] font-medium text-[#6D5E48]">
                        {itemCount} {itemCount === 1 ? "item" : "items"} in your
                        cart
                      </p>
                    </div>

                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[16px] border border-white bg-white/75 text-[#896531] shadow-[0_3px_10px_rgba(137,100,42,0.07)] backdrop-blur-md">
                      <ReceiptText
                        size={25}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </header>

                {/* ==========================================
                    SHIPPING PROGRESS
                ========================================== */}

                <div className="px-5 pt-5 sm:px-7 sm:pt-6">
                  <div className="border-b border-[#EDE5D8] pb-5">
                    <FreeShippingProgress />
                  </div>
                </div>

                {/* ==========================================
                    PRICE BREAKDOWN
                ========================================== */}

                <div className="space-y-4 px-5 py-5 sm:px-7 sm:py-6">
                  {/* Subtotal */}

                  <div className="flex items-center justify-between gap-4">
                    <span className="font-sans text-[15px] font-medium text-[#625747]">
                      Subtotal
                    </span>

                    <span className="font-heading text-[16px] font-bold tracking-[-0.025em] text-[#29251F] tabular-nums">
                      {formatCartMoney(subtotal)}
                    </span>
                  </div>

                  {/* Bundle Savings */}

                  {bundleSavings > 0 && (
                    <div className="flex items-center justify-between gap-3 rounded-[13px] border border-[#EADBBC] bg-[#FAF3E4] px-3.5 py-3">
                      <span className="flex items-center gap-2 font-sans text-[14px] font-semibold text-[#805D2D]">
                        <Sparkles
                          size={16}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        Bundle Savings
                      </span>

                      <span className="shrink-0 font-heading text-[15px] font-bold tracking-tight text-[#805D2D] tabular-nums">
                        -{formatCartMoney(bundleSavings)}
                      </span>
                    </div>
                  )}

                  {/* Shipping */}

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-sans text-[15px] font-medium text-[#625747]">
                      Shipping
                    </span>

                    <span className="text-right font-sans text-[13px] font-medium text-[#746B5E]">
                      Calculated at checkout
                    </span>
                  </div>

                  {/* Taxes */}

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-sans text-[15px] font-medium text-[#625747]">
                      Taxes
                    </span>

                    <span className="text-right font-sans text-[13px] font-medium text-[#746B5E]">
                      Calculated at checkout
                    </span>
                  </div>
                </div>

                {/* ==========================================
                    RECEIPT DIVIDER
                ========================================== */}

                <div
                  aria-hidden="true"
                  className="relative flex h-5 items-center"
                >
                  <span className="absolute -left-[11px] size-[22px] rounded-full border border-[#E5D7BF] bg-[#FCFAF6]" />

                  <span className="mx-5 w-full border-t border-dashed border-[#D9C5A4] sm:mx-7" />

                  <span className="absolute -right-[11px] size-[22px] rounded-full border border-[#E5D7BF] bg-[#FCFAF6]" />
                </div>

                {/* ==========================================
                    ESTIMATED TOTAL
                ========================================== */}

                <div className="px-5 pt-4 pb-5 sm:px-7 sm:pt-5 sm:pb-7">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <span className="font-heading text-[18px] font-bold tracking-[-0.04em] text-[#211D18] sm:text-[20px]">
                      Estimated Total
                    </span>

                    <strong className="font-heading text-[28px] leading-tight font-extrabold tracking-[-0.055em] text-[#896531] tabular-nums sm:text-[32px]">
                      {formatCartMoney(subtotal)}
                    </strong>
                  </div>

                  {/* Checkout Button */}

                  <Link
                    href={hasItems ? "/cart" : "/shop"}
                    className="btn-primary mt-6 h-[54px] w-full justify-center px-5 text-[15px] sm:h-[56px] sm:text-[16px]"
                  >
                    {hasItems ? "Proceed to Checkout" : "Explore Products"}
                  </Link>

                  {/* Security Note */}

                  <div className="mt-4 flex items-center justify-center gap-2">
                    <LockKeyhole
                      size={14}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="shrink-0 text-[#896531]"
                    />

                    <p className="font-sans text-[12px] font-medium text-[#746B5E]">
                      Secure checkout
                      <span className="mx-2 text-[#BBA680]">·</span>
                      Research use only
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

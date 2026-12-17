"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ShoppingBag, ArrowUpRight, Trash2, X } from "lucide-react";
import { formatCartMoney, useCart } from "@/context/CartContext";
import CartLineItem from "./CartLineItem";
import CartSuggestions from "./CartSuggestions";
import FreeShippingProgress from "./FreeShippingProgress";

export default function CartDrawer() {
  const { isOpen, closeCart, clearCart, items, itemCount, subtotal, hydrated } =
    useCart();

  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen || !hydrated) return;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();

      if (event.key !== "Tab") return;

      const focusables = [
        ...(dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]'
        ) || []),
      ].filter((element) => element.getClientRects().length > 0);

      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen, closeCart, hydrated]);

  if (!hydrated) return null;

  // Paste the previous return block here
  return (
    <div
      className={`fixed inset-0 z-[200] transition-[visibility] duration-500 ${
        isOpen ? "visible" : "pointer-events-none invisible"
      }`}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      {/* Background Overlay */}

      <button
        type="button"
        tabIndex={-1}
        onClick={closeCart}
        aria-label="Close cart"
        className={`absolute inset-0 cursor-default bg-[#271f15]/40 backdrop-blur-[5px] transition-opacity duration-500 motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Cart Drawer */}

      <aside
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[660px] flex-col overflow-hidden bg-[#fffefa] shadow-[-15px_0_60px_rgba(66,45,17,0.15)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:rounded-l-[30px] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* ==========================================
          CART HEADER
      ========================================== */}

        <header className="relative flex shrink-0 items-center justify-between gap-3 border-b border-[#e7dac3] bg-[linear-gradient(115deg,#f3e6cf_0%,#faf5ec_55%,#eddbb9_100%)] px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-3.5">
            {/* Shopping Bag */}

            <span className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-[#dec69c] bg-linear-to-br from-[#fbf3e4] to-[#e6c894] text-[#69491e] shadow-[0_3px_10px_rgba(128,95,43,0.08),inset_0_1px_2px_rgba(255,255,255,0.8)] sm:size-13 sm:rounded-[17px]">
              <ShoppingBag size={24} strokeWidth={1.7} />
            </span>

            {/* Cart Title */}

            <div className="min-w-0">
              <h2
                id="cart-drawer-title"
                className="font-heading text-[21px] leading-tight font-extrabold tracking-[-0.045em] text-[#30291f] sm:text-[25px]"
              >
                Your Cart
              </h2>

              <p className="mt-1 font-sans text-[13px] leading-none font-medium text-[#75654b] sm:text-sm">
                {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
              </p>
            </div>
          </div>

          {/* Header Actions */}

          <div className="flex shrink-0 items-center gap-2.5">
            {items.length > 0 && (
              <button
                type="button"
                onClick={() => clearCart()}
                aria-label="Clear all items from cart"
                title="Clear Cart"
                className="group inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#e4d5c0] bg-white/60 px-3 font-sans text-[13px] font-semibold whitespace-nowrap text-[#785b3e] transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95 sm:px-4"
              >
                <Trash2
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:rotate-6"
                />

                <span className="hidden sm:inline">Clear Cart</span>
              </button>
            )}

            {/* Close Button */}

            <button
              ref={closeRef}
              type="button"
              onClick={closeCart}
              aria-label="Close cart drawer"
              className="group flex size-10 shrink-0 items-center justify-center rounded-full border border-white/90 bg-white/75 text-[#49371f] shadow-[0_2px_8px_rgba(128,95,43,0.07)] backdrop-blur-md transition-all duration-300 hover:border-[#cfaf78] hover:bg-[#ead4ae] active:scale-95 sm:size-11"
            >
              <X
                size={21}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:rotate-90 motion-reduce:transform-none"
              />
            </button>
          </div>
        </header>

        {/* ==========================================
          CART BODY
      ========================================== */}

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
          {/* Product Suggestions */}

          <aside
            aria-label="You may also like"
            className="hidden min-h-0 overflow-y-auto overscroll-contain border-r border-[#e9deca] bg-linear-to-b from-[#f8f2e7] via-[#f6eee0] to-[#f1e4cc] px-3.5 pt-5 pb-6 [scrollbar-width:thin] [scrollbar-color:#d9bf93_transparent] lg:block"
          >
            {/* Suggestions Heading */}

            <div className="mb-4 flex flex-col items-center text-center">
              <h3 className="font-heading text-[16px] font-extrabold tracking-[-0.035em] text-[#392e1e]">
                You May Also Like
              </h3>

              <span
                aria-hidden="true"
                className="mt-2.5 h-[2px] w-10 rounded-full bg-linear-to-r from-transparent via-[#bd9658] to-transparent"
              />
            </div>

            <CartSuggestions />
          </aside>

          {/* Cart Contents */}

          <div className="flex min-h-0 min-w-0 flex-col bg-[#fffefa]">
            {/* Scrollable Items */}

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-6 [scrollbar-width:thin] [scrollbar-color:#dec79e_transparent] sm:px-5 sm:pt-5">
              {/* Free Shipping Progress */}

              <FreeShippingProgress compact />

              {!items.length ? (
                /* ==========================================
                 EMPTY CART
              ========================================== */

                <div className="flex min-h-[340px] flex-col items-center justify-center px-4 py-10 text-center">
                  <div className="flex size-20 items-center justify-center rounded-[26px] border border-[#e7d4af] bg-linear-to-br from-[#fcf6eb] to-[#ead3aa] text-[#96713b] shadow-[0_8px_24px_rgba(128,95,43,0.09),inset_0_1px_2px_rgba(255,255,255,0.9)]">
                    <ShoppingBag size={36} strokeWidth={1.4} />
                  </div>

                  <h3 className="mt-6 font-heading text-[25px] leading-tight font-extrabold tracking-[-0.045em] text-[#30291f]">
                    Your cart is empty.
                  </h3>

                  <p className="mt-2.5 max-w-[260px] font-sans text-[15px] leading-[1.65] text-[#746b5e]">
                    Discover the Pep Dept. collection and find your research
                    essentials.
                  </p>

                  <button
                    type="button"
                    onClick={closeCart}
                    className="btn-primary mt-6"
                  >
                    Continue Shopping
                    <ArrowUpRight size={19} strokeWidth={2} />
                  </button>
                </div>
              ) : (
                /* Cart Items */

                <div className="mt-4">
                  {items.map((item) => (
                    <CartLineItem
                      key={item.key}
                      item={item}
                      onNavigate={closeCart}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* ==========================================
              CART FOOTER
          ========================================== */}

            <footer className="relative shrink-0 border-t border-[#e6d8bf] bg-linear-to-b from-[#fffdf9] to-[#f6ecdb] px-4 pt-5 pb-[calc(18px+env(safe-area-inset-bottom))] shadow-[0_-8px_25px_rgba(128,95,43,0.05)] sm:px-5">
              {/* Subtotal */}

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-heading text-[18px] leading-tight font-extrabold tracking-[-0.035em] text-[#30291f]">
                    Subtotal
                  </p>

                  <p className="mt-1 font-sans text-[13px] text-[#80735f]">
                    Before shipping & tax
                  </p>
                </div>

                <span className="font-heading text-[26px] leading-none font-extrabold tracking-[-0.05em] text-[#866333] tabular-nums sm:text-[30px]">
                  {formatCartMoney(subtotal)}
                </span>
              </div>

              {/* Divider */}

              <div className="my-4 h-px w-full bg-linear-to-r from-[#d9c49d] via-[#e5d6bb] to-transparent" />

              {/* Cart Actions */}

              <div className="flex items-center gap-2.5">
                {/* View Cart */}

                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-[#d9c39b] bg-white/70 px-4 font-sans text-[14px] font-bold whitespace-nowrap text-[#574120] transition-all duration-300 hover:border-[#bd9658] hover:bg-[#efdfc2] active:scale-95 sm:h-[52px] sm:px-6 sm:text-[15px]"
                >
                  View Cart
                </Link>

                {/* Checkout */}

                {items.length > 0 ? (
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="btn-primary h-12! min-w-0 flex-1 text-[14px]! sm:h-[52px]! sm:text-[15px]!"
                  >
                    Checkout
                    <ArrowUpRight size={19} strokeWidth={2} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="btn-primary h-12! min-w-0 flex-1 text-[14px]! sm:h-[52px]! sm:text-[15px]!"
                  >
                    Checkout
                    <ArrowUpRight size={19} strokeWidth={2} />
                  </button>
                )}
              </div>
            </footer>
          </div>
        </div>
      </aside>
    </div>
  );
}
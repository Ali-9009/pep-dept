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
      className={`absolute inset-0 cursor-default bg-[#271F15]/35 backdrop-blur-[4px] transition-opacity duration-500 motion-reduce:transition-none ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    />

    {/* ==========================================
        CART DRAWER
    ========================================== */}

    <aside
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className={`absolute inset-y-0 right-0 flex w-full max-w-[400px] flex-col overflow-hidden bg-[#FCF9F3] shadow-[-15px_0_60px_rgba(66,45,17,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:rounded-l-[28px] lg:max-w-[580px] ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* ==========================================
          CART HEADER
      ========================================== */}

      <header className="relative flex shrink-0 items-center justify-between gap-3 border-b border-[#EDE2CE] bg-linear-to-r from-[#F8EFDE] via-[#FCF7EE] to-[#F7ECD7] px-4 py-4 sm:px-5 sm:py-5">
        <div className="flex min-w-0 items-center gap-3">
          {/* Shopping Bag */}

          <span className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-[#E7D3AD] bg-linear-to-br from-[#FFF9EF] to-[#F3E4C9] text-[#896531] shadow-[0_3px_8px_rgba(128,95,43,0.06)] sm:size-12">
            <ShoppingBag size={23} strokeWidth={1.6} />
          </span>

          {/* Cart Title */}

          <div className="min-w-0">
            <h2
              id="cart-drawer-title"
              className="font-heading text-[21px] leading-tight font-extrabold tracking-[-0.045em] text-[#29251F] sm:text-[24px]"
            >
              Your Cart
            </h2>

            <p className="mt-1 font-sans text-[13px] leading-none font-medium text-[#74634A]">
              {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>
        </div>

        {/* Header Actions */}

        <div className="flex shrink-0 items-center gap-2">
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => clearCart()}
              aria-label="Clear all items from cart"
              title="Clear Cart"
              className="group/clear inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#E9DCC4] bg-[#FFF9EF]/80 px-3 font-sans text-[13px] font-semibold whitespace-nowrap text-[#785B3E] transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95 sm:px-4"
            >
              <Trash2
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover/clear:rotate-6"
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
            className="group/close flex size-10 shrink-0 items-center justify-center rounded-full border border-[#EADBC0] bg-[#FFFAF1] text-[#49371F] shadow-[0_2px_8px_rgba(128,95,43,0.05)] transition-all duration-300 hover:border-[#CFaf78] hover:bg-[#F3E3C6] active:scale-95"
          >
            <X
              size={20}
              strokeWidth={1.8}
              className="transition-transform duration-500 group-hover/close:rotate-90 motion-reduce:transform-none"
            />
          </button>
        </div>
      </header>

      {/* ==========================================
          CART BODY
          LEFT 220PX | RIGHT 360PX
      ========================================== */}

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* ==========================================
            LEFT PRODUCT SUGGESTIONS
        ========================================== */}

        <aside
          aria-label="You may also like"
          className="hidden min-h-0 overflow-y-auto overscroll-contain border-r border-[#EDE2CE] bg-linear-to-b from-[#FAF5EB] via-[#F8F1E4] to-[#F6EBD8] px-3.5 pt-5 pb-6 [scrollbar-width:thin] [scrollbar-color:#E1CDA8_transparent] lg:block"
        >
          {/* Suggestions Heading */}

          <div className="mb-4 flex flex-col items-center text-center">
            <h3 className="font-heading text-[16px] font-extrabold tracking-[-0.035em] text-[#352B1D]">
              You May Also Like
            </h3>

            <span
              aria-hidden="true"
              className="mt-2.5 h-[2px] w-10 rounded-full bg-linear-to-r from-transparent via-[#C5A16A] to-transparent"
            />
          </div>

          <CartSuggestions />
        </aside>

        {/* ==========================================
            RIGHT CART PANEL
        ========================================== */}

        <div className="flex min-h-0 min-w-0 flex-col bg-linear-to-b from-[#FCF8F0] via-[#FFFCF6] to-[#FCF7ED]">
          {/* Scrollable Items */}

          <div className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain px-4 pt-4 pb-5 [scrollbar-width:thin] [scrollbar-color:#E4D2AF_transparent]">
            {/* Free Shipping Progress */}

            <div className="shrink-0 [&>*]:rounded-[18px]! [&>*]:border-[#EADCC1]! [&>*]:bg-linear-to-br! [&>*]:from-[#FFFCF5]! [&>*]:via-[#FBF5E8]! [&>*]:to-[#F7ECD6]! [&>*]:shadow-none!">
              <FreeShippingProgress compact />
            </div>

            {!items.length ? (
              /* ==========================================
                  EMPTY CART
              ========================================== */

              <div className="relative isolate flex min-h-[290px] flex-1 flex-col items-center justify-center px-2 py-8 text-center">
                {/* Soft Ambient Glow */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,205,157,0.16)_0%,transparent_72%)]"
                />

                {/* Empty Bag Icon */}

                <div className="relative flex size-[96px] items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-dashed border-[#E6D2AD]"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full border border-[#EDDEC2] bg-[#FCF6E9]"
                  />

                  <span className="relative flex size-16 items-center justify-center rounded-full border border-[#E7D1A8] bg-linear-to-br from-[#FFF9ED] to-[#F1DFBC] text-[#966F35] shadow-[0_5px_15px_rgba(137,100,42,0.08)]">
                    <ShoppingBag size={30} strokeWidth={1.45} />
                  </span>
                </div>

                {/* Empty Cart Heading */}

                <h3 className="mt-5 font-heading text-[24px] leading-tight font-extrabold tracking-[-0.05em] text-[#29251F]">
                  Your cart is{" "}
                  <span className="bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent">
                    empty.
                  </span>
                </h3>

                <p className="mt-2.5 max-w-[245px] font-sans text-[14px] leading-[1.7] font-medium text-[#746B5E]">
                  Discover the Pep Dept. collection and find your research
                  essentials.
                </p>

                {/* Continue Shopping */}

                <button
                  type="button"
                  onClick={closeCart}
                  className="btn-primary mt-5 h-12! text-[14px]!"
                >
                  Continue Shopping
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </button>
              </div>
            ) : (
              /* ==========================================
                  CART ITEMS
              ========================================== */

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

          <footer className="relative shrink-0 border-t border-[#EBDDC1] bg-linear-to-b from-[#FCF8EF] via-[#FAF3E5] to-[#F7EDD9] px-4 pt-4 pb-[calc(16px+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(128,95,43,0.04)]">
            {/* Subtotal */}

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-heading text-[17px] leading-tight font-extrabold tracking-[-0.035em] text-[#30291F]">
                  Subtotal
                </p>

                <p className="mt-1 font-sans text-[12px] font-medium text-[#80735F]">
                  Before shipping &amp; tax
                </p>
              </div>

              <span className="font-heading text-[26px] leading-none font-extrabold tracking-[-0.055em] text-[#866333] tabular-nums">
                {formatCartMoney(subtotal)}
              </span>
            </div>

            {/* Divider */}

            <div className="my-4 h-px w-full bg-linear-to-r from-[#E1CCA5] via-[#EBDDC2] to-transparent" />

            {/* Cart Actions */}

            <div className="flex w-full min-w-0 items-center gap-2">
              {/* View Cart */}

              <Link
                href="/cart"
                onClick={closeCart}
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-[#DDC7A0] bg-[#FFFAF0] px-4 font-sans text-[14px] font-bold whitespace-nowrap text-[#574120] transition-all duration-300 hover:border-[#BD9658] hover:bg-[#F2E3C7] active:scale-95"
              >
                View Cart
              </Link>

              {/* Checkout */}

              {items.length > 0 ? (
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="btn-primary h-12! min-w-0 flex-1 text-[14px]!"
                >
                  Checkout
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="btn-primary h-12! min-w-0 flex-1 text-[14px]! disabled:opacity-50"
                >
                  Checkout
                  <ArrowUpRight size={18} strokeWidth={1.8} />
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
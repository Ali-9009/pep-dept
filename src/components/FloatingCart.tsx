"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FloatingCart() {
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open shopping cart, ${cartCount} items`}
      title="View Cart"
      className="group fixed right-5 bottom-5 z-50 flex size-13 cursor-pointer items-center justify-center rounded-full border border-[#d4b480] bg-linear-to-br from-[#efdbb8] via-[#e4c38e] to-[#cea568] text-[#392911] shadow-[0_6px_20px_rgba(141,99,38,0.2)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(141,99,38,0.28)] active:scale-95 motion-reduce:transform-none sm:right-7 sm:bottom-7 sm:size-14 max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
    >
      {/* Animated Shopping Bag */}

      <span className="relative flex size-full items-center justify-center overflow-hidden rounded-full">
        <ShoppingBag
          size={24}
          strokeWidth={1.8}
          className="absolute transition-transform duration-500 group-hover:-translate-y-14 motion-reduce:translate-y-0"
        />

        <ShoppingBag
          size={24}
          strokeWidth={1.8}
          aria-hidden="true"
          className="absolute translate-y-14 transition-transform duration-500 group-hover:translate-y-0 motion-reduce:hidden"
        />
      </span>

      {/* Cart Counter */}

      {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-[23px] min-w-[23px] items-center justify-center rounded-full border border-[#dec79e] bg-linear-to-br from-white to-[#f5ead5] px-1 font-sans text-[11px] leading-none font-extrabold text-[#493318] shadow-[0_2px_8px_rgba(126,91,36,0.15)] ring-2 ring-[#faf8f4]">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </button>
  );
}

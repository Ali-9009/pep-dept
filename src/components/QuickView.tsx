"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { FlaskConical, Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

export default function QuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [cartError, setCartError] = useState("");
  const titleId = useId();
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);

  const variant = product.variants[selectedVariant];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const hasPrice = variant?.price != null;
  const unitPrice = hasPrice ? Number(variant.price) : 0;

  const bundleActive = Boolean(pack && packSize > 1 && quantity >= packSize);
  const discount = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discount) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const inStock = variant?.inStock !== false && stock > 0 && quantity <= stock;

  const canAdd =
    hasPrice && Number.isFinite(unitPrice) && unitPrice >= 0 && inStock;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  useEffect(() => {
    setQuantity(packSize);
  }, [selectedVariant, packSize]);

  const handleAddToCart = () => {
    if (!canAdd) return;

    try {
      setCartError("");

      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      onClose();
    } catch (error) {
      setCartError(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#302719]/40 p-3 backdrop-blur-[6px] sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[92dvh] w-full max-w-[880px] overflow-y-auto rounded-[24px] border border-white/80 bg-[#fffefa] p-2.5 shadow-[0_25px_90px_rgba(59,43,20,0.2)] sm:rounded-[30px] sm:p-3"
      >
        {/* Close Button */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="group absolute top-4 right-4 z-30 flex size-9 items-center justify-center rounded-full border border-[#e8dece] bg-white/85 text-[#403629] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#d4b582] hover:bg-[#f1e3ca] active:scale-95 sm:top-5 sm:right-5"
        >
          <X
            size={19}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:rotate-90"
          />
        </button>

        <div className="grid grid-cols-[105px_minmax(0,1fr)] items-center gap-x-4 gap-y-4 sm:grid-cols-[145px_minmax(0,1fr)] md:grid-cols-[39%_minmax(0,1fr)] md:items-stretch md:gap-x-5 md:gap-y-0">
          {/* Product Image */}

          <div className="relative isolate aspect-square overflow-hidden rounded-[18px] bg-[#f3ede2] md:row-span-2 md:aspect-auto md:min-h-[350px] md:rounded-[22px]">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 640px) 105px, (max-width: 768px) 145px, 340px"
                className="object-cover object-center"
              />
            ) : (
              <div className="flex size-full items-center justify-center">
                <FlaskConical
                  size={60}
                  strokeWidth={1.2}
                  className="text-[#b69a6b]"
                />
              </div>
            )}

            {/* Research Label */}

            <div className="absolute inset-x-0 bottom-4 hidden justify-center md:flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 font-sans text-xs font-semibold text-[#564328] shadow-sm backdrop-blur-md">
                <FlaskConical size={15} strokeWidth={1.7} />
                Research Use Only
              </span>
            </div>
          </div>

          {/* Product Heading */}

          <div className="min-w-0 self-center pr-9 md:self-end md:pt-3 md:pr-12">
            <h2
              id={titleId}
              className="font-heading text-[21px] leading-[1.15] font-extrabold tracking-[-0.045em] text-[#29251f] sm:text-[26px] md:text-[30px]"
            >
              {product.name}
            </h2>

            <div className="mt-2 flex items-center gap-1.5 text-[#80663e] md:hidden">
              <FlaskConical size={14} strokeWidth={1.7} />

              <span className="font-sans text-xs font-semibold">
                Research Use Only
              </span>
            </div>
          </div>

          {/* Product Options */}

          <div className="col-span-2 flex min-w-0 flex-col px-1.5 pb-1.5 md:col-span-1 md:px-0 md:pt-4 md:pr-3 md:pb-3">
            {/* Strength Selection */}

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-heading text-[15px] font-bold tracking-[-0.025em] text-[#352d22]">
                Strength
              </span>

              <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#e9dfce] bg-[#f7f3eb] p-1">
                {product.variants.map((item, index) => {
                  const selected = selectedVariant === index;

                  const unavailable =
                    item.inStock === false ||
                    (item.stock != null && Number(item.stock) < 1);

                  return (
                    <button
                      key={item.id || index}
                      type="button"
                      disabled={unavailable}
                      onClick={() => setSelectedVariant(index)}
                      aria-pressed={selected}
                      className={`inline-flex h-8 shrink-0 items-center justify-center rounded-full px-4 font-sans text-[14px] leading-none font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48250] ${
                        selected
                          ? "bg-linear-to-br from-[#ead1a7] to-[#d9b77f] text-[#3b2a12] shadow-[0_2px_5px_rgba(137,100,42,0.12)]"
                          : "text-[#675a46] hover:bg-white"
                      } disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Divider */}

            <div className="my-4 h-px w-full bg-linear-to-r from-[#e2d6c2] via-[#e9e0d1] to-transparent" />

            {/* Bundle Heading */}

            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-heading text-[16px] font-extrabold tracking-[-0.035em] text-[#30291f]">
                Bundle & Save
              </h3>
            </div>

            {/* Bundle Options */}

            <div className="grid grid-cols-2 gap-2.5">
              {PACK_OPTIONS.map((item) => {
                const selected = selectedPack === item.quantity;

                const unavailable =
                  variant?.inStock === false || item.quantity > stock;

                const bottleCount = Math.min(item.quantity, 7);

                const bottlePositions = [
                  { x: 0, y: 0, z: 8 },
                  { x: -9, y: 2, z: 7 },
                  { x: 9, y: 2, z: 7 },
                  { x: -17, y: 4, z: 6 },
                  { x: 17, y: 4, z: 6 },
                  { x: -24, y: 6, z: 5 },
                  { x: 24, y: 6, z: 5 },
                ];

                const positions = bottlePositions.slice(0, bottleCount);

                const discountedUnitPrice =
                  Math.round(
                    ((unitPrice * (item.quantity - item.freeQuantity)) /
                      item.quantity) *
                      100
                  ) / 100;

                return (
                  <button
                    key={item.quantity}
                    type="button"
                    disabled={unavailable}
                    aria-pressed={selected}
                    onClick={() => setSelectedPack(item.quantity)}
                    className={`group relative flex min-w-0 items-center gap-2 overflow-hidden rounded-[17px] border p-2.5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250] disabled:cursor-not-allowed disabled:opacity-40 sm:gap-3 sm:p-3.5 ${
                      selected
                        ? "border-[#C6A36A] bg-linear-to-br from-[#FAF2E3] to-[#F0DFC0] shadow-[0_3px_12px_rgba(145,105,45,0.09)]"
                        : "border-[#E9E1D5] bg-[#FDFBF7] enabled:hover:border-[#CFB17E] enabled:hover:bg-[#F8F1E5]"
                    }`}
                  >
                    {/* Selection Indicator */}

                    <span
                      aria-hidden="true"
                      className={`absolute top-2 right-2 z-20 flex size-3.5 items-center justify-center rounded-full border transition-all duration-300 ${
                        selected
                          ? "border-[#AD864B] bg-white"
                          : "border-[#D8CDBB] bg-white/70"
                      }`}
                    >
                      <span
                        className={`size-2 rounded-full bg-[#AE8549] transition-transform duration-300 ${
                          selected ? "scale-100" : "scale-0"
                        }`}
                      />
                    </span>

                    {/* Vial Composition */}

                    <span className="relative hidden h-14 w-[64px] shrink-0 items-center justify-center transition-transform duration-500 ease-out group-enabled:group-hover:-translate-y-1 min-[380px]:flex sm:w-[82px]">
                      {positions.map((position, index) => (
                        <span
                          key={index}
                          className="absolute h-[62px] w-[32px] sm:h-[68px] sm:w-[36px]"
                          style={{
                            left: `calc(50% + ${position.x * 0.85}px)`,
                            bottom: `${position.y}px`,
                            transform: "translateX(-50%)",
                            zIndex: position.z,
                          }}
                        >
                          <Image
                            src="/assets-d/pack.png"
                            alt=""
                            fill
                            sizes="36px"
                            className="object-contain object-bottom drop-shadow-sm"
                          />
                        </span>
                      ))}
                    </span>

                    {/* Pack Details */}

                    <span className="flex min-w-0 flex-col items-start">
                      {/* Pack Label */}

                      <span className="pr-3 font-heading text-[14px] leading-tight font-extrabold tracking-[-0.035em] whitespace-nowrap text-[#352B1D] sm:text-[16px]">
                        {item.label}
                      </span>

                      {/* Discounted Unit Price */}

                      <span className="mt-1.5 font-sans text-[12px] leading-tight font-medium text-[#756A58] sm:text-[13px]">
                        {hasPrice ? (
                          <>
                            <strong className="font-bold text-[#49381E] tabular-nums">
                              {formatMoney(discountedUnitPrice)}
                            </strong>{" "}
                            each
                          </>
                        ) : (
                          "Price pending"
                        )}
                      </span>

                      {/* Free Vials Badge */}

                      <span
                        className={`mt-2 inline-flex items-center justify-center rounded-md border px-2 py-1 font-sans text-[11px] leading-none font-bold whitespace-nowrap transition-all duration-300 sm:px-2.5 sm:text-[12px] ${
                          item.freeQuantity > 0
                            ? selected
                              ? "border-[#D4AF73] bg-[#E5C58E] text-[#493113]"
                              : "border-[#E9D4AC] bg-[#F5E8CF] text-[#805D2D]"
                            : "border-[#E8E0D2] bg-[#F1ECE3] text-[#746955]"
                        }`}
                      >
                        {item.freeQuantity > 0
                          ? `${item.freeQuantity} Free`
                          : "Standard"}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Purchase Controls */}

            <div className="mt-auto pt-5">
              <div className="flex w-full min-w-0 items-center gap-2.5">
                {/* Quantity Selector */}

                <div className="flex h-12 shrink-0 items-center rounded-full border border-[#e1d5bf] bg-[#f8f4ec] px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#49371f] transition-colors duration-300 hover:bg-[#ead9bb] disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
                  >
                    <Minus size={17} strokeWidth={2} />
                  </button>

                  <span className="w-6 text-center font-sans text-base font-bold text-[#35291c] tabular-nums sm:w-8">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                    disabled={variant?.inStock === false || quantity >= stock}
                    aria-label="Increase quantity"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#49371f] transition-colors duration-300 hover:bg-[#ead9bb] disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
                  >
                    <Plus size={17} strokeWidth={2} />
                  </button>
                </div>

                {/* Add to Cart */}

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAdd}
                  className="btn-primary h-12 min-w-0 flex-1 gap-2 px-2 text-[14px] sm:h-12 sm:gap-3 sm:px-4 sm:text-[15px]"
                >
                  {!inStock ? (
                    "Out of Stock"
                  ) : !hasPrice ? (
                    "Unavailable"
                  ) : (
                    <>
                      <span>Add to Cart</span>

                      <span
                        aria-hidden="true"
                        className="h-4 w-px shrink-0 bg-[#684b22]/30"
                      />

                      <span className="font-bold tabular-nums">
                        {formatMoney(totalPrice)}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Cart Error */}

              {cartError && (
                <p role="alert" className="mt-2 font-sans text-sm text-red-600">
                  {cartError}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

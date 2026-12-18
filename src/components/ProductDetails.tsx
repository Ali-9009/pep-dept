"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Product, ProductVariant } from "@/data/products";
import Image from "next/image";
import {
  ArrowUpRight,
  FileCheck2,
  FlaskConical,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Package,
} from "lucide-react";
import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

import { useCart } from "@/context/CartContext";
import BestSeller from "./BestSeller";
import Link from "next/link";

const money = (value: number) => formatMoney(Number(value) || 0);

function Gallery({ product }: { product: Product }) {
  const images = useMemo(
    () => [
      ...new Set(
        [product.image, ...(product.gallery || [])].filter(
          (image): image is string => Boolean(image)
        )
      ),
    ],
    [product.image, product.gallery]
  );
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setActive(0);
    setZoom(false);
  }, [product.slug]);

  useEffect(() => {
    if (!zoom) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) =>
      event.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [zoom]);

  const current = images[active] || images[0];

  return (
    <div className="w-full min-w-0">
      {/* MAIN PRODUCT IMAGE */}

      <div className="group relative h-[350px] w-full overflow-hidden rounded-2xl border border-primary/10 bg-accent-light sm:h-130 lg:h-160">
        {current ? (
          <Image
            key={current}
            src={current}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
            className="object-fill transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FlaskConical size={80} className="text-primary/25" />
          </div>
        )}
      </div>

      {/* PRODUCT THUMBNAILS */}

      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`relative h-[76px] w-[76px] overflow-hidden rounded-xl border-2 bg-accent-light transition-all duration-300 ${
                active === index
                  ? "border-secondary shadow-[0_3px_12px_rgba(221,165,32,0.12)]"
                  : "border-transparent hover:border-primary/30"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="76px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Strengths({
  variants,
  index,
  setIndex,
}: {
  variants: ProductVariant[];
  index: number;
  setIndex: (index: number) => void;
}) {
  return (
    <div>
      <div className="mb-3">
        <span className="font-heading text-sm font-bold text-[#1C1917] sm:text-base">
          Select Strength
        </span>
      </div>

      <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#e9dfce] bg-[#f7f3eb] p-1">
        {variants.map((item, i) => {
          const selected = index === i;
          const soldOut = item.inStock === false;

          return (
            <button
              key={item.id || i}
              type="button"
              disabled={soldOut}
              onClick={() => setIndex(i)}
              aria-pressed={selected}
              className={`inline-flex h-8 shrink-0 items-center justify-center rounded-full px-4 font-sans text-[14px] leading-none font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48250] ${
                selected
                  ? "bg-linear-to-br from-[#ead1a7] to-[#d9b77f] text-[#3b2a12] shadow-[0_2px_5px_rgba(137,100,42,0.12)]"
                  : "text-[#675a46] hover:bg-white"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {item.label}

              {soldOut && (
                <span className="ml-1.5 text-[10px] font-normal">
                  (Sold out)
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Packs({
  price,
  selectedPack,
  setSelectedPack,
  stock,
}: {
  product: Product;
  price: number;
  selectedPack: number;
  setSelectedPack: (size: number) => void;
  stock: number;
}) {
  return (
    <section aria-labelledby="packs-title">
      <div className="mt-6 mb-4">
        <h2
          id="packs-title"
          className="font-heading text-sm font-bold text-[#211D18] sm:text-base"
        >
          Bundle &amp; Save
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {PACK_OPTIONS.map((item) => {
          const selected = selectedPack === item.quantity;
          const unavailable = item.quantity > stock;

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
              ((price * (item.quantity - item.freeQuantity)) / item.quantity) *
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

              <span className="relative hidden h-14 w-[64px] shrink-0 items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-0.5 min-[380px]:flex sm:w-[82px]">
                {positions.map((position, index) => (
                  <span
                    key={index}
                    className="absolute h-[64px] w-[34px] sm:h-[76px] sm:w-[40px]"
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
                      sizes="(min-width: 640px) 40px, 34px"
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
                  <strong className="font-bold text-[#49381E] tabular-nums">
                    {formatMoney(discountedUnitPrice)}
                  </strong>{" "}
                  each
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
    </section>
  );
}

function Quantity({
  value,
  onChange,
  max,
}: {
  value: number;
  onChange: (value: number) => void;
  max: number;
}) {
  return (
    <div className="flex h-12 shrink-0 items-center rounded-full border border-[#e1d5bf] bg-[#f8f4ec] px-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#49371f] transition-colors duration-300 hover:bg-[#ead9bb] disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
      >
        <Minus size={17} strokeWidth={2} />
      </button>

      <span className="w-6 text-center font-sans text-base font-bold text-[#35291c] tabular-nums sm:w-8">
        {value}
      </span>

      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#49371f] transition-colors duration-300 hover:bg-[#ead9bb] disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
      >
        <Plus size={17} strokeWidth={2} />
      </button>
    </div>
  );
}

function ProductInformation({
  product,
  specificationRows,
}: {
  product: Product;
  specificationRows: {
    label: string;
    value: string;
  }[];
}) {
  const [activeTab, setActiveTab] = useState<
    "record" | "storage" | "documentation"
  >("record");

  const tabs = [
    {
      id: "record" as const,
      label: "Product Record",
      icon: FlaskConical,
      subtitle: "Product identification and specifications",
    },
    {
      id: "storage" as const,
      label: "Storage & Handling",
      icon: Package,
      subtitle: "Product form and handling information",
    },
    {
      id: "documentation" as const,
      label: "Documentation",
      icon: FileCheck2,
      subtitle: "Laboratory records and certificates",
    },
  ];

  const recordRows = [
    {
      label: "PRODUCT",
      value: product.name,
    },
    {
      label: "CATEGORY",
      value: "Research Compounds",
    },
    ...specificationRows
      .filter((row) =>
        [
          "CAS Number",
          "Molecular Weight",
          "Molecular Formula",
          "Strengths",
        ].includes(row.label)
      )
      .map((row) => ({
        label: row.label.toUpperCase(),
        value: row.value,
      })),
  ];

  const storageRows = specificationRows
    .filter((row) => ["Form", "Container", "Intended Use"].includes(row.label))
    .map((row) => ({
      label: row.label.toUpperCase(),
      value: row.value,
    }));

  const currentTab = tabs.find((tab) => tab.id === activeTab)!;
  const DetailIcon = currentTab.icon;

  const rows = activeTab === "record" ? recordRows : storageRows;

  return (
    <section
      aria-label="Product information and certificates"
      className="mt-10 border-t border-[#E5E2DD] pt-8 sm:mt-16 sm:pt-10"
    >
      <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        {/* LEFT COLUMN */}
        <div className="min-w-0">
          {/* Navigation Tabs */}
          <div className="mb-5 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border px-3 py-2 text-[11px] font-semibold whitespace-nowrap transition-all duration-300 sm:min-h-11 sm:px-4 sm:text-sm ${
                  activeTab === id
                    ? "border-[#1C1917] bg-[#1C1917] text-white shadow-sm"
                    : "border-[#DFDCD6] bg-white text-[#282522] hover:border-primary hover:bg-[#FAF8F4]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Product Record */}
          <div className="overflow-hidden rounded-2xl border border-[#E1DED9] bg-white">
            <div className="flex items-center gap-3 px-5 pt-6 pb-5 sm:px-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E8E3D9] bg-[#FAF8F3] text-[#292622]">
                <DetailIcon size={22} strokeWidth={1.6} />
              </span>

              <div className="min-w-0">
                <h3 className="font-heading text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl">
                  {currentTab.label}
                </h3>

                <p className="mt-0.5 text-xs text-[#6B6761] sm:text-sm">
                  {currentTab.subtitle}
                </p>
              </div>
            </div>

            <div className="mx-5 border-t border-[#E8E5E0] sm:mx-6" />

            {activeTab !== "documentation" ? (
              <div className="px-5 py-2 sm:px-6">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-b border-[#ECEAE6] py-3.5 last:border-b-0"
                  >
                    <span className="text-[10px] font-semibold tracking-[0.04em] text-[#6A655F] uppercase sm:text-xs">
                      {row.label}
                    </span>

                    <span className="max-w-[60%] text-right text-xs font-semibold break-words text-[#1C1917] sm:text-sm">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-5 sm:p-6">
                {product.description && (
                  <p className="mb-5 text-sm leading-7 text-[#514D48]">
                    {product.description}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-heading text-sm font-bold text-[#1C1917]">
                      Certificate of Analysis
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-[#6B6761]">
                      View available laboratory documentation.
                    </p>
                  </div>

                  <Link
                    href={product.coa || "/coa"}
                    target={product.coa ? "_blank" : undefined}
                    rel={product.coa ? "noopener noreferrer" : undefined}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1C1917] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#36312B]"
                  >
                    View COA
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Research Use & Safety */}
          <details className="group mt-5 overflow-hidden rounded-2xl border border-[#E1DED9] bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 marker:hidden sm:px-6 [&::-webkit-details-marker]:hidden">
              <span className="font-heading text-sm font-semibold text-[#1C1917] sm:text-base">
                Research Use &amp; Safety
              </span>

              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FAF8F3] text-[#1C1917] transition-transform duration-300 group-open:rotate-180">
                <ChevronDown size={17} strokeWidth={1.7} />
              </span>
            </summary>

            <div className="border-t border-[#E8E5E0] px-5 py-5 sm:px-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  strokeWidth={1.6}
                  className="mt-0.5 shrink-0 text-[#1C1917]"
                />

                <div>
                  <h4 className="font-heading text-sm font-bold text-[#1C1917]">
                    For Research Use Only
                  </h4>

                  <p className="mt-2 text-xs leading-[1.8] text-[#59554F] sm:text-sm">
                    This product is supplied exclusively for appropriate
                    laboratory and in-vitro research activities.
                  </p>

                  <p className="mt-2 text-xs leading-[1.8] text-[#59554F] sm:text-sm">
                    Not intended for human consumption, clinical administration,
                    veterinary use, or diagnostic or therapeutic purposes.
                  </p>
                </div>
              </div>
            </div>
          </details>
        </div>

        {/* RIGHT COLUMN — CERTIFICATES */}
        <section className="min-w-0 overflow-hidden rounded-2xl border border-[#E1DED9] bg-white">
          <div className="px-5 pt-6 pb-5 sm:px-6">
            <h3 className="font-heading text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl">
              Certificates of Analysis
            </h3>

            <p className="mt-1 text-sm text-[#6B6761]">{product.name}</p>
          </div>

          <div className="px-5 sm:px-6">
            <div className="overflow-hidden rounded-xl border border-[#E1DED9]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[390px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#F5F3EF]">
                      {["Lot", "Assayed", "Purity", "Laboratory", "File"].map(
                        (heading) => (
                          <th
                            key={heading}
                            className="px-3 py-4 text-[10px] font-bold tracking-wide whitespace-nowrap text-[#36312B] uppercase sm:px-4 sm:text-[11px]"
                          >
                            {heading}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>

                  <tbody>
                    {product.coa ? (
                      <tr className="border-t border-[#E8E5E0]">
                        <td className="px-3 py-4 text-xs text-[#514D48] sm:px-4">
                          —
                        </td>

                        <td className="px-3 py-4 text-xs text-[#514D48] sm:px-4">
                          —
                        </td>

                        <td className="px-3 py-4 text-xs text-[#514D48] sm:px-4">
                          —
                        </td>

                        <td className="px-3 py-4 text-xs text-[#514D48] sm:px-4">
                          —
                        </td>

                        <td className="px-3 py-4 sm:px-4">
                          <a
                            href={product.coa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold text-[#1C1917] underline underline-offset-4 transition-colors hover:text-[#89682F]"
                          >
                            View
                            <ArrowUpRight size={13} />
                          </a>
                        </td>
                      </tr>
                    ) : (
                      <tr className="border-t border-[#E8E5E0]">
                        <td
                          colSpan={5}
                          className="px-4 py-5 text-xs text-[#6B6761] sm:text-sm"
                        >
                          No certificates currently listed.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 px-5 py-5 sm:px-6">
            <ShieldCheck
              size={17}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-[#635D55]"
            />

            <p className="text-xs leading-6 text-[#6B6761]">
              Review each certificate for specific analytical information.
              Missing values are preserved as unavailable.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}

export default function ProductDetails({ product }: { product: Product }) {
  const variants = product.variants || [];

  const [variantIndex, setVariantIndex] = useState(product.defaultVariant ?? 0);
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  const addToCartRef = useRef<HTMLButtonElement>(null);
  const [showStickyCart, setShowStickyCart] = useState(false);

  useEffect(() => {
    const button = addToCartRef.current;
    if (!button) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const passedButton = entry.boundingClientRect.bottom <= 0;
        setShowStickyCart(!entry.isIntersecting && passedButton);
      },
      { threshold: 0 }
    );

    observer.observe(button);

    return () => observer.disconnect();
  }, []);

  // ✅ ADD THIS NEW useEffect
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sticky-cart-offset",
      showStickyCart ? "70px" : "0px"
    );

    return () => {
      document.documentElement.style.removeProperty("--sticky-cart-offset");
    };
  }, [showStickyCart]);

  const { addItem } = useCart();

  useEffect(() => {
    setVariantIndex(product.defaultVariant ?? 0);
    setSelectedPack(1);
    setQuantity(1);
    setCartMessage("");
  }, [product.slug, product.defaultVariant]);

  useEffect(() => {
    if (!cartMessage) return;

    const id = setTimeout(() => setCartMessage(""), 3500);

    return () => clearTimeout(id);
  }, [cartMessage]);

  const variant = variants[variantIndex] || variants[0];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const unitPrice = Number(variant?.price ?? 0);
  const hasPrice = variant?.price != null && Number.isFinite(unitPrice);

  const bundleActive = Boolean(pack && quantity >= packSize);
  const discountPercent = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discountPercent) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const totalBottles = quantity;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const maxQuantity = Math.min(99, stock);

  const canAdd =
    hasPrice &&
    variant?.inStock !== false &&
    quantity >= 1 &&
    quantity <= maxQuantity;

  // Use product-specific specifications when available.
  // These fallback values are the specifications you supplied.
  // Replace them with the correct values for each product.
  const specifications = {
    casNumber: product.specifications?.casNumber ?? "137525-51-0",

    molecularWeight: product.specifications?.molecularWeight ?? "1419.5 g/mol",

    molecularFormula:
      product.specifications?.molecularFormula ?? "C62H98N16O22",

    strengths: product.specifications?.strengths ?? variant?.label ?? "10 MG",

    form: product.specifications?.form ?? "Lyophilised powder",

    container: product.specifications?.container ?? "Sealed glass vial",

    intendedUse:
      product.specifications?.intendedUse ?? "In-vitro research only",
  };

  const specificationRows = [
    {
      label: "CAS Number",
      value: specifications.casNumber,
    },
    {
      label: "Molecular Weight",
      value: specifications.molecularWeight,
    },
    {
      label: "Molecular Formula",
      value: specifications.molecularFormula,
    },
    {
      label: "Strengths",
      value: specifications.strengths,
    },
    {
      label: "Form",
      value: specifications.form,
    },
    {
      label: "Container",
      value: specifications.container,
    },
    {
      label: "Intended Use",
      value: specifications.intendedUse,
    },
  ];

  // Example:
  // coaPdf: "/certificates/product-coa.pdf"
  const certificatePdf = "/assets-p/certificate.pdf";

  const changeVariant = (index: number) => {
    setVariantIndex(index);
    setQuantity(selectedPack ?? 1);
  };

  const changePack = (size: number) => {
    setSelectedPack(size);
    setQuantity(size ?? 1);
  };
  const handleAddToCart = () => {
    if (!variant || !canAdd) {
      setCartMessage("Selected quantity is unavailable.");
      return;
    }

    try {
      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      setCartMessage("");
    } catch (error) {
      setCartMessage(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#1C1917]">
      <section className="px-4 pt-[calc(var(--header-offset,128px)+14px)] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
            {/* Sticky Product Gallery */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <Gallery product={product} />
            </div>

            {/* Product Information */}
            <div className="min-w-0">
              <header>
                <h1 className="font-heading text-[clamp(28px,3.2vw,45px)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#181716]">
                  {product.name}
                </h1>
              </header>

              {/* Product Badges */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                {[
                  {
                    icon: FlaskConical,
                    label: "PURITY ≥99%",
                    style: "border-emerald-200 bg-emerald-50 text-emerald-700",
                  },
                  {
                    icon: FileCheck2,
                    label: "Lot-linked COA",
                    style: "border-blue-200 bg-blue-50 text-blue-700",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Research use only",
                    style: "border-rose-200 bg-rose-50 text-rose-700",
                  },
                ].map(({ icon: Icon, label, style }) => (
                  <span
                    key={label}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap sm:px-3.5 sm:py-2 sm:text-xs ${style}`}
                  >
                    <Icon
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="hidden shrink-0 sm:block"
                    />

                    {label}
                  </span>
                ))}
              </div>

              {/* Testing Badge */}
              <Link
                href="/coa"
                className="mt-4 group relative inline-flex items-center gap-3.5 overflow-hidden rounded-xl border border-[#dfceb0] bg-linear-to-br from-white/80 via-[#faf5ec] to-[#ecddc3] px-4 py-2.5 shadow-[0_4px_16px_rgba(153,119,68,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all duration-300 hover:border-[#c6a673] hover:shadow-[0_6px_20px_rgba(153,119,68,0.14)]"
              >
                <span className="bg-linear-to-br from-[#b08a50] via-[#866334] to-[#b9945c] bg-clip-text font-heading text-[32px] leading-none font-extrabold tracking-[-0.07em] text-transparent sm:text-[36px]">
                  5X
                </span>

                <span className="h-8 w-px bg-linear-to-b from-transparent via-[#c5a777] to-transparent" />

                <div className="text-left">
                  <span className="block font-heading text-[13px] leading-tight font-extrabold tracking-[0.13em] text-[#49371f] uppercase">
                    Tested
                  </span>

                  <span className="mt-1 block font-sans text-[11px] leading-none font-medium text-[#75664f]">
                    Every Batch
                  </span>
                </div>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  className="ml-1 text-[#997844] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {/* Strength & Price */}
              <div className="flex w-full items-end justify-between gap-4 pt-6">
                <div className="min-w-0 flex-1">
                  <Strengths
                    variants={variants}
                    index={variantIndex}
                    setIndex={changeVariant}
                  />
                </div>

                <p className="font-heading shrink-0 pb-1 text-right text-[clamp(21px,2vw,28px)] leading-none font-semibold tracking-tight whitespace-nowrap text-[#181716] tabular-nums">
                  {hasPrice ? money(totalPrice) : "Unavailable"}
                </p>
              </div>

              {/* Bundle Options */}
              <Packs
                product={product}
                price={unitPrice}
                selectedPack={selectedPack}
                setSelectedPack={changePack}
                stock={variant?.inStock === false ? 0 : stock}
              />

              {/* Purchase Actions */}
              <div className="mt-6">
                <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
                  <div className="shrink-0">
                    <Quantity
                      value={quantity}
                      onChange={setQuantity}
                      max={maxQuantity}
                    />
                  </div>

                  <button
                    ref={addToCartRef}
                    type="button"
                    disabled={!canAdd}
                    onClick={handleAddToCart}
                    className="btn-primary h-12 min-w-0 flex-1 gap-2 px-2 text-[14px] sm:h-12 sm:gap-3 sm:px-4 sm:text-[15px]"
                  >
                    <ShoppingBag
                      size={17}
                      strokeWidth={1.8}
                      className="shrink-0"
                    />

                    <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

                    {canAdd && (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-4 w-px shrink-0 bg-[#684b22]/30"
                        />

                        <span className="font-bold tabular-nums">
                          {money(totalPrice)}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {cartMessage && (
                  <p
                    role="status"
                    className="mt-3 rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] px-4 py-3 text-xs font-semibold text-[#292622]"
                  >
                    {cartMessage}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Full Width Product Information */}
          <ProductInformation
            product={product}
            specificationRows={specificationRows}
          />
        </div>
      </section>

      {/* Best Sellers */}
      <BestSeller
        currentProduct={product}
        title="Research"
        highlight="Compounds"
        description="Explore more compounds for your research."
      />

      {/* Mobile Sticky Cart */}
      <div
        data-sticky-cart={showStickyCart ? "visible" : "hidden"}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E2DD] bg-white/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-300 lg:hidden ${
          showStickyCart
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
        inert={!showStickyCart}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-[#68635D]">
              {variant?.label} · {totalBottles} bottles
            </p>

            <p className="font-heading text-xl font-semibold text-[#1C1917]">
              {hasPrice ? money(totalPrice) : "Unavailable"}
            </p>
          </div>

          <button
            type="button"
            disabled={!canAdd}
            onClick={handleAddToCart}
            className="btn-primary h-12 shrink-0 gap-2 px-4 text-[14px] disabled:cursor-not-allowed disabled:opacity-50 sm:gap-3 sm:px-5 sm:text-[15px]"
          >
            <ShoppingBag size={17} strokeWidth={1.8} className="shrink-0" />

            <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

            {canAdd && (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-px shrink-0 bg-[#684b22]/30"
                />

                <span className="font-bold tabular-nums">
                  {money(totalPrice)}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}

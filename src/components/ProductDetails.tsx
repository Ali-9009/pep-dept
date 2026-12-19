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
  Droplets,
  Truck,
  BadgeCheck,
  Headset,
  LockKeyhole,
} from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Microscope,
  ScanLine,
  ExternalLink,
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
  const [selectedBatch, setSelectedBatch] = useState(0);

  /* ==========================================
     SAMPLE LABORATORY RECORDS
  ========================================== */

  const batches = [
    {
      id: "2611251299",
      name: "Tesamorelin",
      date: "Nov 26, 2026",
      laboratory: "Freedom Diagnostics",
      purity: 99.95,
      netContent: "10.67 mg",
      identity: "Tesamorelin",
      endotoxin: "Pass",
      microbial: "No DNA detected",
      heavyMetals: "Not detected",
      fentanyl: "Not detected",
      pdf: "https://rivnresearch.com/wp-content/uploads/2026/11/CoA-2611251299.pdf",
      demo: true,
    },
    {
      id: "Ts-10-453",
      name: "Tesamorelin",
      date: "Sep 4, 2026",
      laboratory: "Freedom Diagnostics",
      purity: 99.89,
      netContent: "13.15 mg",
      identity: "Tesamorelin",
      endotoxin: "Pass",
      microbial: "No DNA detected",
      heavyMetals: "Not detected",
      fentanyl: null,
      pdf: null,
      demo: true,
    },
  ];

  const batch = batches[selectedBatch];

  /* ==========================================
     TEST RESULTS
  ========================================== */

  const results = [
    {
      title: "Identity",
      method: "LC-MS",
      value: batch.identity,
      status: "Confirmed",
    },
    {
      title: "Purity",
      method: "HPLC-UV",
      value: `${batch.purity.toFixed(2)}%`,
      status: "Reported",
    },
    {
      title: "Net Content",
      method: "",
      value: batch.netContent,
      status: "Reported",
    },
    {
      title: "Endotoxin",
      method: "",
      value: batch.endotoxin,
      status: "",
    },
    {
      title: "Microbial",
      method: "PCR",
      value: batch.microbial,
      status: "",
    },
    {
      title: "Heavy Metals",
      method: "",
      value: batch.heavyMetals,
      status: "",
    },
    {
      title: "Fentanyl",
      method: "",
      value: batch.fentanyl,
      status: "",
    },
  ];

  /* ==========================================
     PRODUCT SPECIFICATIONS
  ========================================== */

  const recordRows = specificationRows.filter((row) =>
    [
      "CAS Number",
      "Molecular Weight",
      "Molecular Formula",
      "Strengths",
    ].includes(row.label)
  );

  const storageRows = specificationRows.filter((row) =>
    ["Form", "Container", "Intended Use"].includes(row.label)
  );

  /* ==========================================
     BATCH NAVIGATION
  ========================================== */

  const previousBatch = () => {
    setSelectedBatch(
      (previous) => (previous - 1 + batches.length) % batches.length
    );
  };

  const nextBatch = () => {
    setSelectedBatch((previous) => (previous + 1) % batches.length);
  };

  const radius = 78;
  const circumference = 2 * Math.PI * radius;

  const activeOffset = circumference - (batch.purity / 100) * circumference;

  const goldText =
    "bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent!";

  return (
    <section
      aria-label="Product information and laboratory certificates"
      className="mt-12 w-full min-w-0 border-t border-[#EDE5D8] pt-10 sm:mt-16 sm:pt-14"
    >
      {/* ==========================================
          VERIFICATION DASHBOARD
      ========================================== */}

      <div
        data-aos="fade-up"
        className="relative isolate overflow-hidden rounded-[26px] border border-[#EDE4D5] bg-linear-to-b from-[#FFFEFC] via-[#FCF8F1] to-[#FFFEFC] p-3 shadow-[0_8px_30px_rgba(112,80,30,0.045)] sm:rounded-[34px] sm:p-5 lg:p-7"
      >
        {/* Subtle Background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(158,122,65,0.11)_0.8px,transparent_0.8px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom_left,black,transparent_50%)]"
        />

        <div className="grid min-w-0 gap-4 lg:grid-cols-[0.88fr_1.12fr] lg:gap-6">
          {/* ==========================================
              DARK CERTIFICATE CARD
          ========================================== */}

          <div className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-[22px] bg-[linear-gradient(125deg,#302b25_0%,#211e1a_45%,#181715_100%)] p-5 text-white shadow-[0_12px_28px_rgba(35,29,20,0.13)] sm:rounded-[26px] sm:p-7 lg:p-8">
            {/* Ambient Gold Glow */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 -z-10 size-[350px] rounded-full bg-[radial-gradient(circle,rgba(218,178,112,0.17)_0%,transparent_70%)]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-[320px] rounded-full bg-[radial-gradient(circle,rgba(218,178,112,0.09)_0%,transparent_70%)]"
            />

            {/* Scientific Grid */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.11)_0.8px,transparent_0.8px)] [background-size:17px_17px] [mask-image:linear-gradient(to_bottom_left,black,transparent_65%)]"
            />

            {/* Certificate Header */}

            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-[#E5C58E]/20 bg-[#E5C58E]/10 text-[#E8C993]">
                  <FileCheck2 size={23} strokeWidth={1.6} aria-hidden="true" />
                </span>

                <div className="min-w-0">
                  <p className="font-heading text-[15px] leading-tight font-bold tracking-[-0.025em] text-[#FFF9EF] sm:text-[17px]">
                    Certificate of Analysis
                  </p>

                  <p className="mt-1 font-sans text-[12px] font-medium text-[#C7BBA8]">
                    {batch.laboratory}
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E6C794]/25 bg-[#E6C794]/10 px-3 py-1.5 font-sans text-[10px] font-bold tracking-[0.06em] text-[#EACD9E] uppercase">
                {batch.demo ? "Sample" : "COA"}
              </span>
            </div>

            {/* ==========================================
                CIRCULAR PURITY METER
            ========================================== */}

            <div className="relative my-6 flex flex-1 items-center justify-center sm:my-7">
              <div className="relative flex size-[205px] items-center justify-center sm:size-[225px]">
                {/* Outer Decorative Ring */}

                <div className="absolute inset-0 rounded-full border border-[#E6C794]/10" />

                <div className="absolute inset-[8px] rounded-full border border-dashed border-[#E6C794]/15" />

                {/* Inner Glow */}

                <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(225,190,132,0.09)_0%,transparent_75%)]" />

                <svg
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                  className="absolute inset-0 size-full -rotate-90"
                >
                  {/* Background Track */}

                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="5"
                  />

                  {/* Progress Track */}

                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke="#E5C28A"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={activeOffset}
                    className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
                  />

                  {/* Scientific Meter Ticks */}

                  {Array.from({ length: 60 }).map((_, index) => (
                    <line
                      key={index}
                      x1="100"
                      y1="10"
                      x2="100"
                      y2={index % 5 === 0 ? "16" : "13"}
                      stroke={
                        index % 5 === 0
                          ? "rgba(230,199,148,0.7)"
                          : "rgba(230,199,148,0.23)"
                      }
                      strokeWidth={index % 5 === 0 ? "1.4" : "0.8"}
                      transform={`rotate(${index * 6} 100 100)`}
                    />
                  ))}
                </svg>

                {/* Meter Content */}

                <div className="relative z-10 text-center">
                  <FlaskConical
                    size={21}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mx-auto mb-2 text-[#D8B77F]"
                  />

                  <p
                    aria-live="polite"
                    className="bg-linear-to-br from-[#FFF1D5] via-[#EAC993] to-[#D4AB6A] bg-clip-text font-heading text-[36px] leading-none font-extrabold tracking-[-0.065em] text-transparent tabular-nums sm:text-[40px]"
                  >
                    {batch.purity.toFixed(2)}
                    <span className="text-[22px]">%</span>
                  </p>

                  <p className="mt-2 font-sans text-[11px] font-semibold tracking-[0.12em] text-[#DDD0BA] uppercase">
                    Reported Purity
                  </p>

                  <p className="mt-1 font-sans text-[11px] text-[#B9AD9C]">
                    HPLC-UV
                  </p>
                </div>
              </div>
            </div>

            {/* ==========================================
                BATCH INFORMATION
            ========================================== */}

            <div className="mb-5 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/10 pt-5">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[#CBBDA7]">
                  <ScanLine size={15} strokeWidth={1.7} />

                  <span className="font-sans text-[12px] font-medium">
                    Lot Number
                  </span>
                </div>

                <p className="mt-1.5 font-mono text-[14px] font-semibold wrap-anywhere text-[#FFF9EF]">
                  {batch.id}
                </p>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[#CBBDA7]">
                  <CalendarDays size={15} strokeWidth={1.7} />

                  <span className="font-sans text-[12px] font-medium">
                    Test Date
                  </span>
                </div>

                <p className="mt-1.5 font-sans text-[14px] font-semibold text-[#FFF9EF]">
                  {batch.date}
                </p>
              </div>

              <div className="min-w-0">
                <p className="font-sans text-[12px] font-medium text-[#CBBDA7]">
                  Compound
                </p>

                <p className="mt-1.5 font-heading text-[15px] font-bold tracking-[-0.02em] text-[#FFF9EF]">
                  {batch.name}
                </p>
              </div>

              <div className="min-w-0">
                <p className="font-sans text-[12px] font-medium text-[#CBBDA7]">
                  Net Content
                </p>

                <p className="mt-1.5 font-heading text-[15px] font-bold text-[#FFF9EF] tabular-nums">
                  {batch.netContent}
                </p>
              </div>
            </div>

            {/* Certificate Button */}

            <Link
              href="/coa"
              className="btn-primary group h-[50px] w-full gap-2 text-[14px]"
            >
              Explore COA Library
              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* ==========================================
              ANALYTICAL RESULTS PANEL
          ========================================== */}

          <div className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#EDE5D8] bg-white p-5 shadow-[0_3px_12px_rgba(112,80,30,0.025)] sm:rounded-[26px] sm:p-7 lg:p-8">
            {/* Results Header */}

            <div className="flex items-center justify-between gap-3 border-b border-[#EEE6D9] pb-5">
              <div className="min-w-0">
                <p className="mb-1.5 font-sans text-[10px] font-bold tracking-[0.16em] text-[#99733D] uppercase sm:text-[11px]">
                  Analytical Report
                </p>

                <h3 className="font-heading text-[23px] leading-tight font-extrabold tracking-[-0.045em] text-[#211D18] sm:text-[28px]">
                  Batch Results
                </h3>
              </div>

              <span className="flex size-12 shrink-0 items-center justify-center rounded-[16px] border border-[#EDE0C8] bg-linear-to-br from-[#FFFDF9] to-[#F8EFDE] text-[#98713B] sm:size-14">
                <Microscope size={26} strokeWidth={1.5} />
              </span>
            </div>

            {/* Test Results */}

            <div className="flex flex-1 flex-col divide-y divide-[#F0EAE0]">
              {results.map(({ title, method, value, status }, index) => (
                <div
                  key={title}
                  className="group/test flex flex-1 items-center justify-between gap-3 py-3.5 sm:py-4"
                >
                  {/* Parameter */}

                  <div className="flex min-w-0 items-center gap-3">
                    <span className="hidden size-8 shrink-0 items-center justify-center rounded-[10px] border border-[#EFE5D4] bg-[#FCF9F3] font-mono text-[11px] font-semibold text-[#987341] transition-all duration-300 group-hover/test:border-[#E3C99F] group-hover/test:bg-[#F8EEDB] sm:flex">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <p className="font-heading text-[14px] leading-snug font-bold tracking-[-0.025em] text-[#30291F] sm:text-[15px]">
                        {title}
                      </p>

                      {method && (
                        <p className="mt-0.5 font-sans text-[11px] font-medium text-[#81735E] sm:text-[12px]">
                          {method}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Result */}

                  <div className="flex max-w-[60%] flex-wrap items-center justify-end gap-2 text-right sm:gap-3">
                    {status ? (
                      <>
                        <span className="font-sans text-[13px] font-bold wrap-break-word text-[#29251F] tabular-nums sm:text-[15px]">
                          {value}
                        </span>

                        <span
                          className={`hidden items-center justify-center rounded-full border px-2.5 py-1.5 font-sans text-[10px] leading-none font-bold sm:inline-flex ${
                            status === "Confirmed"
                              ? "border-[#E5D1AB] bg-[#FBF2E3] text-[#795528]"
                              : "border-[#EDE6DA] bg-[#FAF8F4] text-[#6B5A40]"
                          }`}
                        >
                          {status}
                        </span>
                      </>
                    ) : value ? (
                      <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#EAD9BA] bg-[#FCF6EA] px-2.5 py-1.5 font-sans text-[11px] leading-tight font-bold text-[#785528] transition-colors duration-300 group-hover/test:bg-[#F6E8CC] sm:px-3 sm:text-[12px]">
                        <Check
                          size={13}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="shrink-0"
                        />

                        {value}
                      </span>
                    ) : (
                      <span className="font-sans text-[12px] font-medium text-[#81735E]">
                        Not reported
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Documentation Notice */}

            <div className="mt-3 flex items-start gap-2.5 rounded-[16px] border border-[#EFE6D6] bg-[#FCFAF6] p-3.5 sm:p-4">
              <FileCheck2
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#A48250]"
              />

              <p className="font-sans text-[12px] leading-[1.7] font-medium text-[#746B5E] sm:text-[13px]">
                Refer to the original certificate for assay methods,
                specifications and reporting limits.
              </p>
            </div>
          </div>
        </div>

        {/* ==========================================
            BATCH HISTORY
        ========================================== */}

        <div className="mt-7 border-t border-[#E9DFCE] px-1 pt-6 sm:mt-9 sm:px-2 sm:pt-8">
          {/* Batch Header */}

          <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
            <div className="min-w-0">
              <h3 className="font-heading text-[21px] leading-tight font-extrabold tracking-[-0.045em] text-[#211D18] sm:text-[27px]">
                Batch <span className={goldText}>History.</span>
              </h3>

              <p className="mt-1.5 font-sans text-[13px] leading-relaxed font-medium text-[#746B5E] sm:text-[15px]">
                Select a lot to review its results.
              </p>
            </div>

            {/* Navigation */}

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={previousBatch}
                aria-label="Previous batch"
                className="flex size-10 items-center justify-center rounded-full border border-[#E7DCC8] bg-white text-[#6C5027] shadow-sm transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F9F0DE] active:scale-95 sm:size-11"
              >
                <ArrowLeft size={18} strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={nextBatch}
                aria-label="Next batch"
                className="flex size-10 items-center justify-center rounded-full border border-[#E7DCC8] bg-white text-[#6C5027] shadow-sm transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F9F0DE] active:scale-95 sm:size-11"
              >
                <ArrowRight size={18} strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Batch Cards */}

          <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2 lg:gap-5">
            {batches.map((item, index) => {
              const selected = selectedBatch === index;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedBatch(index)}
                  className={`group/batch relative isolate min-w-0 overflow-hidden rounded-[20px] border p-4 text-left transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250] sm:rounded-[24px] sm:p-5 lg:p-6 ${
                    selected
                      ? "border-[#D2AC70] bg-linear-to-br from-white via-[#FFFCF6] to-[#F9EFDC] shadow-[0_6px_18px_rgba(137,100,42,0.08)]"
                      : "border-[#EDE5D8] bg-white hover:border-[#DCC297] hover:shadow-[0_6px_18px_rgba(137,100,42,0.07)]"
                  }`}
                >
                  {/* Selected Accent */}

                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-5 left-0 w-[3px] rounded-r-full bg-linear-to-b from-[#EAD1A7] to-[#B58A4D] transition-all duration-500 ${
                      selected
                        ? "scale-y-100 opacity-100"
                        : "scale-y-0 opacity-0"
                    }`}
                  />

                  {/* Card Header */}

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="font-heading text-[18px] leading-tight font-extrabold tracking-[-0.04em] text-[#29251F] sm:text-[21px]">
                        {item.name}
                      </h4>

                      <p className="mt-1.5 font-sans text-[12px] font-medium text-[#746B5E] sm:text-[13px]">
                        Lot{" "}
                        <span className="font-mono font-semibold text-[#5D4A2D]">
                          {item.id}
                        </span>
                      </p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-sans text-[11px] leading-none font-bold transition-all duration-300 ${
                        selected
                          ? "border-[#E2C493] bg-[#F4E3C4] text-[#654619]"
                          : "border-[#EDE5D8] bg-[#FCFAF6] text-[#80735F]"
                      }`}
                    >
                      {selected && <Check size={13} strokeWidth={2.2} />}

                      {selected ? "Selected" : "Review"}
                    </span>
                  </div>

                  {/* Batch Metrics */}

                  <div className="mt-5 grid grid-cols-2 divide-x divide-[#EDE3D1]">
                    <div className="pr-3">
                      <p className="font-sans text-[12px] font-medium text-[#746B5E]">
                        Reported Purity
                      </p>

                      <p className="mt-1 bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text font-heading text-[27px] leading-tight font-extrabold tracking-[-0.055em] text-transparent tabular-nums sm:text-[32px]">
                        {item.purity.toFixed(2)}%
                      </p>
                    </div>

                    <div className="pl-5">
                      <p className="font-sans text-[12px] font-medium text-[#746B5E]">
                        Net Content
                      </p>

                      <p className="mt-1 font-heading text-[24px] leading-tight font-extrabold tracking-[-0.045em] text-[#29251F] tabular-nums sm:text-[29px]">
                        {item.netContent}
                      </p>
                    </div>
                  </div>

                  {/* Purity Bar */}

                  <div className="mt-4 h-[4px] overflow-hidden rounded-full bg-[#EFE8DC]">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-[#AD8449] via-[#D1AD73] to-[#E4C591] transition-all duration-700"
                      style={{ width: `${item.purity}%` }}
                    />
                  </div>

                  {/* Batch Footer */}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-sans text-[12px] font-semibold text-[#65563D] sm:text-[13px]">
                      <Microscope
                        size={15}
                        strokeWidth={1.7}
                        className="text-[#A48250]"
                      />

                      {item.laboratory}
                    </span>

                    <span className="font-sans text-[12px] font-medium text-[#746B5E]">
                      {item.date}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Batch Footer */}

          <div className="mt-5 flex flex-col items-start justify-between gap-3 pb-2 sm:mt-6 sm:flex-row sm:items-center">
            <p className="max-w-xl font-sans text-[12px] leading-relaxed font-medium text-[#746B5E] sm:text-[13px]">
              Sample RIVN Tesamorelin records for demonstration only. These
              results do not certify this Pep Dept. product.
            </p>

            <Link
              href="/coa"
              className="group/library inline-flex shrink-0 items-center gap-2 font-sans text-[14px] font-bold text-[#896531] transition-colors duration-300 hover:text-[#49371F]"
            >
              Explore COA Library
              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover/library:translate-x-0.5 group-hover/library:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* ==========================================
          COMPOUND INFORMATION
      ========================================== */}

      <div className="mt-12">
        <header className="mb-6 sm:mb-8">
          <h2
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-[#211D18]!"
          >
            Compound <span className={goldText}>Information.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-3 font-sans text-[14px] leading-relaxed font-medium text-[#746B5E] sm:text-[16px]"
          >
            Product specifications, documentation and research use.
          </p>
        </header>

        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:gap-7">
          {/* ==========================================
              PRODUCT INFORMATION CARD
          ========================================== */}

          <div
            data-aos="fade-up"
            className="min-w-0 overflow-hidden rounded-[24px] border border-[#EDE5D8] bg-white shadow-[0_4px_18px_rgba(112,80,30,0.035)] sm:rounded-[28px]"
          >
            {/* Product Header */}

            <div className="flex items-center gap-4 border-b border-[#F0E9DE] bg-linear-to-r from-[#FFFCF7] via-white to-[#FCF8EF] px-5 py-5 sm:px-7 sm:py-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[16px] border border-[#EADAB9] bg-white text-[#98713B] shadow-[0_3px_8px_rgba(137,100,42,0.05)] sm:size-14">
                <FlaskConical size={26} strokeWidth={1.5} />
              </span>

              <div className="min-w-0">
                <p className="font-sans text-[10px] font-bold tracking-[0.15em] text-[#98713B] uppercase sm:text-[11px]">
                  Product Overview
                </p>

                <h3 className="mt-1 font-heading text-[22px] leading-tight font-extrabold tracking-[-0.045em] wrap-break-word text-[#211D18] sm:text-[26px]">
                  {product.name}
                </h3>
              </div>
            </div>

            {/* Product Description */}

            {product.description && (
              <div className="px-5 pt-5 sm:px-7 sm:pt-6">
                <p className="font-sans text-[14px] leading-[1.85] font-medium whitespace-pre-line text-[#675E51] sm:text-[15px]">
                  {product.description}
                </p>
              </div>
            )}

            {/* Molecular Specifications */}

            {recordRows.length > 0 && (
              <div className="px-5 py-6 sm:px-7 sm:py-7">
                <h4 className="mb-4 font-heading text-[17px] font-bold tracking-[-0.03em] text-[#29251F] sm:text-[19px]">
                  Molecular Specifications
                </h4>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {recordRows.map((row) => (
                    <div
                      key={row.label}
                      className="group/spec min-w-0 rounded-[16px] border border-[#EFE7D9] bg-[#FFFDFA] p-4 transition-all duration-300 hover:border-[#DDC8A5] hover:bg-[#FCF7EE]"
                    >
                      <p className="font-sans text-[11px] font-bold tracking-[0.08em] text-[#8B7450] uppercase">
                        {row.label}
                      </p>

                      <p className="mt-2 font-heading text-[15px] leading-snug font-bold tracking-[-0.025em] wrap-anywhere text-[#29251F] sm:text-[17px]">
                        {row.value || "Not available"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Storage & Handling */}

            {storageRows.length > 0 && (
              <details className="group/storage border-t border-[#F0E9DE]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-5 transition-colors duration-300 hover:bg-[#FFFCF7] sm:px-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-3">
                    <Package
                      size={21}
                      strokeWidth={1.6}
                      className="shrink-0 text-[#A48250]"
                    />

                    <span className="font-heading text-[16px] font-bold tracking-[-0.03em] text-[#29251F] sm:text-[18px]">
                      Storage &amp; Handling
                    </span>
                  </span>

                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#EDE3D0] bg-[#FCF8F0] text-[#896531] transition-transform duration-500 group-open/storage:rotate-180">
                    <ChevronDown size={17} strokeWidth={1.7} />
                  </span>
                </summary>

                <div className="px-5 pb-5 sm:px-7 sm:pb-6">
                  <div className="divide-y divide-[#F0E9DE] rounded-[16px] border border-[#EFE6D6] bg-[#FFFDFA] px-4">
                    {storageRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <span className="font-sans text-[13px] font-medium text-[#746B5E] sm:text-[14px]">
                          {row.label}
                        </span>

                        <span className="max-w-[60%] text-right font-sans text-[13px] font-bold wrap-anywhere text-[#352B1D] sm:text-[14px]">
                          {row.value || "Not available"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            )}
          </div>

          {/* ==========================================
              RIGHT SIDEBAR
          ========================================== */}

          <aside className="min-w-0 space-y-5">
            {/* Research Use */}

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="relative isolate overflow-hidden rounded-[24px] bg-[linear-gradient(125deg,#302b25_0%,#211e1a_45%,#181715_100%)] p-6 shadow-[0_8px_24px_rgba(35,29,20,0.09)] sm:rounded-[28px] sm:p-7"
            >
              {/* Decorative Rings */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 -z-10 size-64 rounded-full border border-[#E5C58E]/10"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 -z-10 size-48 rounded-full border border-[#E5C58E]/10"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 -z-10 size-64 rounded-full bg-[radial-gradient(circle,rgba(218,178,112,0.13)_0%,transparent_70%)]"
              />

              <span className="mb-5 flex size-12 items-center justify-center rounded-[16px] border border-[#E5C58E]/20 bg-[#E5C58E]/10 text-[#E8C993]">
                <ShieldCheck size={25} strokeWidth={1.6} />
              </span>

              <h3 className="font-heading text-[23px] leading-tight font-extrabold tracking-[-0.045em] text-white sm:text-[26px]">
                Research Use <span className="text-[#E5C58E]">Only.</span>
              </h3>

              <p className="mt-3 font-sans text-[14px] leading-[1.8] font-medium text-[#D5CCBD] sm:text-[15px]">
                Supplied exclusively for laboratory and in-vitro research
                activities.
              </p>

              <div className="my-5 h-px bg-linear-to-r from-[#E5C58E]/30 to-transparent" />

              <p className="font-sans text-[13px] leading-[1.8] text-[#C8BFAF] sm:text-[14px]">
                Not intended for human consumption, veterinary use, clinical
                administration, diagnostic or therapeutic purposes.
              </p>
            </div>

            {/* Documentation */}

            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="rounded-[24px] border border-[#EDE3D1] bg-linear-to-br from-white via-[#FFFDF9] to-[#FBF5E9] p-6 sm:rounded-[28px] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-[#EADAB9] bg-white text-[#98713B]">
                  <BadgeCheck size={23} strokeWidth={1.6} />
                </span>

                <h3 className="font-heading text-[18px] font-extrabold tracking-[-0.035em] text-[#29251F] sm:text-[20px]">
                  Documentation
                </h3>
              </div>

              <p className="mt-4 font-sans text-[14px] leading-[1.75] font-medium text-[#746B5E]">
                Access available certificates and analytical documentation for{" "}
                {product.name}.
              </p>

              <Link
                href={product.coa || "/coa"}
                target={product.coa ? "_blank" : undefined}
                rel={product.coa ? "noopener noreferrer" : undefined}
                className="group/coa mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#E2C99E] bg-linear-to-br from-[#F4E4C8] to-[#EED6AD] px-5 font-sans text-[14px] font-bold text-[#493216] transition-all duration-500 hover:border-[#C6A36A] hover:shadow-[0_5px_14px_rgba(137,100,42,0.12)] active:scale-[0.98]"
              >
                <FileCheck2 size={17} strokeWidth={1.8} />

                {product.coa ? "View Certificate" : "Explore COA Library"}

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover/coa:translate-x-0.5 group-hover/coa:-translate-y-0.5"
                />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

interface ProductBenefitsProps {
  lot?: string;
}

function ProductBenefits({ lot }: ProductBenefitsProps) {
  const benefits = [
    {
      title: "Fast Shipping",
      description: "Ships from Nashville, TN.",
      detail: "Free 2-day over $200",
      icon: Truck,
      href: "/shipping-policy",
      link: "Shipping Policy",
    },
    {
      title: "Lab Tested",
      description: lot ? `Lot ${lot}` : "Independent lab testing.",
      detail: "Batch-specific reports",
      icon: BadgeCheck,
      href: "/coa",
      link: "View COAs",
    },
    {
      title: "Need Help?",
      description: "Questions before ordering?",
      detail: "Our team is here to help",
      icon: Headset,
      href: "/contact",
      link: "Contact Us",
    },
  ];

  return (
    <section
      aria-label="Product and shipping benefits"
      className="mt-6 w-full min-w-0"
    >
      {/* ==========================================
          COMPLIMENTARY SOLUTION
      ========================================== */}

      <div className="group/gift relative isolate flex items-center gap-3.5 overflow-hidden rounded-[20px] border border-[#EBDDC4] bg-linear-to-r from-[#FCF6EA] via-[#FFFCF6] to-[#F9EFDC] px-4 py-4 transition-all duration-500 hover:border-[#D9B77F] sm:gap-4 sm:px-5 sm:py-5">
        {/* Decorative Rings */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-10 -z-10 size-36 -translate-y-1/2 rounded-full border border-[#D8B77F]/25 transition-transform duration-1000 ease-out group-hover/gift:scale-110"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-5 -z-10 size-24 -translate-y-1/2 rounded-full border border-[#D8B77F]/30 transition-transform duration-1000 ease-out group-hover/gift:scale-110"
        />

        {/* Solution Icon */}

        <div className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-[#E9D5B1] bg-white/90 shadow-[0_4px_12px_rgba(137,100,42,0.08)] sm:size-14">
          <Droplets
            size={25}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-[#987039] transition-transform duration-500 ease-out group-hover/gift:-rotate-12 group-hover/gift:scale-110 sm:size-7"
          />

          <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full border-2 border-[#FCF6EA] bg-[#DDBB82] font-sans text-[14px] leading-none font-bold text-[#493114]">
            +
          </span>
        </div>

        {/* Gift Information */}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-heading text-[15px] leading-snug font-extrabold tracking-[-0.035em] text-[#29251F] sm:text-[17px]">
              3ml Reconstitution Solution
            </h3>

            <span className="inline-flex items-center justify-center rounded-full border border-[#E2C491] bg-linear-to-r from-[#F1DEBA] to-[#EBD0A1] px-2.5 py-1 font-sans text-[10px] leading-none font-extrabold tracking-[0.06em] text-[#634419] uppercase">
              Free
            </span>
          </div>

          <p className="mt-1 font-sans text-[13px] leading-relaxed font-medium text-[#74634A] sm:text-[14px]">
            One automatically added for every vial.
          </p>
        </div>
      </div>

      {/* ==========================================
          SHIPPING INFORMATION
      ========================================== */}

      <div className="flex items-center gap-2.5 px-1 py-4">
        <span className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex size-full rounded-full bg-[#C6A36A] opacity-50 motion-safe:animate-ping" />

          <span className="relative inline-flex size-2 rounded-full bg-[#AC8245]" />
        </span>

        <p className="font-sans text-[13px] leading-relaxed font-medium text-[#746B5E] sm:text-[14px]">
          <strong className="font-bold text-[#49371F]">
            Same-day shipping
          </strong>{" "}
          before 12 PM CT, Mon–Fri.
        </p>
      </div>

      {/* ==========================================
          BENEFIT CARDS
      ========================================== */}

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {benefits.map(
          ({ title, description, detail, icon: Icon, href, link }) => (
            <Link
              key={title}
              href={href}
              className="group/benefit relative isolate flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-[#EDE6DA] bg-white px-2.5 py-3.5 shadow-[0_2px_8px_rgba(112,80,30,0.025)] transition-all duration-500 ease-out hover:border-[#DCC297] hover:shadow-[0_8px_20px_rgba(137,100,42,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250] motion-safe:hover:-translate-y-1 sm:rounded-[20px] sm:p-4"
            >
              {/* Hover Background */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#FFFDFA] via-[#FCF7EE] to-[#F9EFDC] opacity-0 transition-opacity duration-500 group-hover/benefit:opacity-100"
              />

              {/* Icon and Arrow */}

              <div className="mb-3 flex items-center justify-between">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[12px] border border-[#EFE2C9] bg-[#FCF7EE] text-[#96703A] transition-all duration-500 group-hover/benefit:border-[#E5CDA4] group-hover/benefit:bg-white group-hover/benefit:shadow-[0_3px_8px_rgba(137,100,42,0.08)] sm:size-10 sm:rounded-[14px]">
                  <Icon
                    size={20}
                    strokeWidth={1.65}
                    aria-hidden="true"
                    className="transition-transform duration-500 ease-out group-hover/benefit:scale-110 sm:size-[22px]"
                  />
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="hidden text-[#B9A17B] transition-all duration-500 group-hover/benefit:translate-x-0.5 group-hover/benefit:-translate-y-0.5 group-hover/benefit:text-[#896531] sm:block"
                />
              </div>

              {/* Title */}

              <h3 className="font-heading text-[13px] leading-tight font-extrabold tracking-[-0.035em] text-[#29251F] transition-colors duration-300 group-hover/benefit:text-[#896531] sm:text-[15px]">
                {title}
              </h3>

              {/* Description */}

              <p className="mt-1.5 font-sans text-[12px] leading-[1.5] font-medium wrap-anywhere text-[#746B5E] sm:text-[13px]">
                {description}
              </p>

              <p className="mt-1 hidden font-sans text-[12px] leading-relaxed font-medium text-[#746B5E] sm:block">
                {detail}
              </p>

              {/* Bottom Link */}

              <div className="mt-auto flex items-center gap-1 pt-3">
                <span className="relative w-fit font-sans text-[11px] leading-tight font-bold text-[#896531] sm:text-[12px]">
                  {link}

                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 rounded-full bg-[#B68C4F] transition-transform duration-500 ease-out group-hover/benefit:scale-x-100"
                  />
                </span>
              </div>
            </Link>
          )
        )}
      </div>

      {/* ==========================================
          SECURE CHECKOUT
      ========================================== */}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EDE5D8] pt-4">
        <div className="flex items-center gap-2">
          <LockKeyhole
            size={15}
            strokeWidth={1.7}
            aria-hidden="true"
            className="shrink-0 text-[#A48250]"
          />

          <span className="font-sans text-[11px] font-bold tracking-[0.1em] whitespace-nowrap text-[#74634A] uppercase">
            Secure Checkout
          </span>
        </div>

        <Link
          href="/legal/terms-and-conditions"
          className="group/terms inline-flex shrink-0 items-center gap-1 font-sans text-[12px] font-semibold whitespace-nowrap text-[#896531] transition-colors duration-300 hover:text-[#49371F] sm:text-[13px]"
        >
          Terms of Sale
          <ArrowUpRight
            size={14}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/terms:translate-x-0.5 group-hover/terms:-translate-y-0.5"
          />
        </Link>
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
                  7X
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
              <ProductBenefits />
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

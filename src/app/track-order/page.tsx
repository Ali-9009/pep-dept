"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";

import {
  Check,
  LockKeyhole,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  PackageSearch,
  Search,
  Truck,
  Signal,
  Wifi,
  BatteryFull,
  Hash,
} from "lucide-react";

interface DemoOrder {
  id: string;
  email: string;
  status: keyof typeof statusLabels;
  carrier: string;
  eta: string;
  items: { name: string; qty: number }[];
}

const DEMO_ORDERS: DemoOrder[] = [
  {
    id: "ORD-1042",
    email: "demo@yourshop.com",
    status: "out_for_delivery",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "BPC-157", qty: 1 }],
  },
  {
    id: "ORD-1033",
    email: "sara@example.com",
    status: "shipped",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "TB-500", qty: 1 }],
  },
  {
    id: "ORD-1001",
    email: "ali@example.com",
    status: "delivered",
    carrier: "Demo carrier",
    eta: "Delivered (demo)",
    items: [{ name: "GHK-Cu", qty: 1 }],
  },
];

const STEPS = [
  {
    key: "placed",
    label: "Order Placed",
    description: "Your order has been received.",
    icon: Package,
  },
  {
    key: "packed",
    label: "Packed",
    description: "Your order is prepared for shipping.",
    icon: PackageCheck,
  },
  {
    key: "shipped",
    label: "Shipped",
    description: "Your package is on its way.",
    icon: Truck,
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    description: "Your package is with the delivery carrier.",
    icon: MapPin,
  },
  {
    key: "delivered",
    label: "Delivered",
    description: "Your package has arrived.",
    icon: Check,
  },
];

const statusLabels = {
  placed: "Order Placed",
  packed: "Order Packed",
  shipped: "On Its Way",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

/* ==========================================
   PREMIUM CHAMPAGNE PHONE FRAME
========================================== */

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      {/* Silent Button */}

      <span className="absolute top-[85px] -left-[3px] h-7 w-1 rounded-l-md bg-linear-to-b from-[#E5C896] via-[#A68149] to-[#D9B77F]" />

      {/* Volume Buttons */}

      <span className="absolute top-[130px] -left-[3px] h-12 w-1 rounded-l-md bg-linear-to-b from-[#E5C896] via-[#A68149] to-[#D9B77F]" />

      <span className="absolute top-[190px] -left-[3px] h-12 w-1 rounded-l-md bg-linear-to-b from-[#E5C896] via-[#A68149] to-[#D9B77F]" />

      {/* Power Button */}

      <span className="absolute top-[155px] -right-[3px] h-16 w-1 rounded-r-md bg-linear-to-b from-[#E5C896] via-[#A68149] to-[#D9B77F]" />

      {/* Champagne Metallic Frame */}

      <div className="relative rounded-[48px] border-2 border-[#B99A68] bg-[linear-gradient(135deg,#F8E9CD_0%,#B99760_18%,#F3DCB5_40%,#A9854D_65%,#EAD1A7_85%,#C6A36A_100%)] p-[5px] shadow-[0_35px_70px_rgba(98,67,22,0.18),0_10px_25px_rgba(98,67,22,0.12),inset_0_1px_2px_rgba(255,255,255,0.85)]">
        {/* Black Bezel */}

        <div className="rounded-[43px] bg-[#171613] p-[7px]">
          {/* Phone Screen */}

          <div className="relative flex h-[500px] flex-col overflow-hidden rounded-[36px] bg-[#FFFDF9] sm:h-[560px]">
            {/* Status Bar */}

            <div className="relative z-30 flex h-12 shrink-0 items-center justify-between bg-[#FCF8F0] px-5 text-[#211D18]">
              <span className="font-sans text-xs font-bold">9:41</span>

              {/* Dynamic Island */}

              <div className="absolute top-2.5 left-1/2 flex h-[25px] w-[90px] -translate-x-1/2 items-center justify-end rounded-full bg-[#100F0E] px-2">
                <span className="size-2.5 rounded-full border border-[#292929] bg-[#191919]" />
              </div>

              {/* Status Icons */}

              <div className="flex items-center gap-1">
                <Signal size={14} strokeWidth={2.2} />
                <Wifi size={14} strokeWidth={2.2} />
                <BatteryFull size={18} strokeWidth={1.8} />
              </div>
            </div>

            {/* Scrollable Screen */}

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {children}
            </div>

            {/* Home Indicator */}

            <div className="flex h-6 shrink-0 items-center justify-center bg-[#FFFDF9]">
              <span className="h-[4px] w-[105px] rounded-full bg-[#211D18]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   TRACKING PHONE
========================================== */

function TrackingPhone({
  phase,
  order,
  currentStep,
  progress,
}: {
  phase: string;
  order: DemoOrder | null;
  currentStep: number;
  progress: number;
}) {
  return (
    <aside
      aria-label="Order tracking preview"
      className="relative mx-auto w-full min-w-0"
    >
      <PhoneFrame>
        {/* ==========================================
            PHONE APP HEADER
        ========================================== */}

        <header className="relative isolate overflow-hidden border-b border-[#E9DFCE] bg-linear-to-br from-[#FCF8F0] via-[#FAF5EB] to-[#F1E2C8] px-5 pt-3 pb-5">
          {/* Background Texture */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.20)_0.7px,transparent_0.7px)] [background-size:12px_12px] [mask-image:linear-gradient(to_right,transparent_20%,black_100%)]"
          />

          <div className="flex items-center justify-between gap-3">
            {/* Pep Dept Branding */}

            <Link
              href="/"
              aria-label="Pep Dept homepage"
              className="font-heading text-[23px] leading-none font-extrabold tracking-[-0.075em] text-[#171613]"
            >
              Pep Dept.
            </Link>

            <span className="flex size-9 items-center justify-center rounded-full border border-[#E4D1AE] bg-white/75 text-[#896531] shadow-sm">
              <Package size={18} strokeWidth={1.7} />
            </span>
          </div>

          <p className="mt-4 font-sans text-[10px] font-bold tracking-[0.16em] text-[#896531] uppercase">
            Shipment Tracking
          </p>
        </header>

        <div aria-live="polite" aria-busy={phase === "loading"}>
          {/* ==========================================
              IDLE STATE
          ========================================== */}

          {phase === "idle" && (
            <div className="relative isolate flex min-h-[320px] flex-col items-center justify-center overflow-hidden px-5 py-7 text-center sm:min-h-[380px]">
              {/* Ambient Glow */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,209,167,0.35)_0%,transparent_70%)]"
              />

              {/* Package Illustration */}

              <div className="relative flex size-[116px] items-center justify-center">
                {/* Outer Ring */}

                <span className="absolute inset-0 rounded-full border border-dashed border-[#C6A36A]/55 motion-safe:animate-[spin_24s_linear_infinite]" />

                {/* Inner Ring */}

                <span className="absolute inset-2 rounded-full border border-[#E5D1AC]" />

                {/* Main Icon */}

                <div className="relative flex size-[84px] items-center justify-center rounded-full border border-white bg-linear-to-br from-[#FFFDF9] via-[#F5E9D5] to-[#EAD1A7] shadow-[0_10px_25px_rgba(137,101,49,0.12),inset_0_1px_2px_rgba(255,255,255,0.9)]">
                  <PackageSearch
                    size={39}
                    strokeWidth={1.4}
                    className="text-[#896531]"
                  />
                </div>
              </div>

              <h3 className="mt-7 font-heading text-[25px] leading-tight font-bold tracking-[-0.045em] text-[#211D18]">
                Ready to <span className="text-[#896531]">Track.</span>
              </h3>

              <p className="mt-3 max-w-[220px] font-sans text-[13px] leading-[1.75] font-medium text-[#746B5E]">
                Enter your order details to view shipment progress.
              </p>
            </div>
          )}

          {/* ==========================================
              LOADING STATE
          ========================================== */}

          {phase === "loading" && (
            <div className="flex min-h-[320px] flex-col items-center justify-center px-5 text-center sm:min-h-[380px]">
              <div className="flex size-24 items-center justify-center rounded-full border border-[#E9DFCE] bg-[#FAF5EB]">
                <span className="size-12 animate-spin rounded-full border-[3px] border-[#EAD9BB] border-t-[#A47B3D] motion-reduce:animate-none" />
              </div>

              <h3 className="mt-6 font-heading text-[22px] font-bold tracking-[-0.04em] text-[#211D18]">
                Finding Your Order.
              </h3>

              <p className="mt-2 font-sans text-[13px] text-[#746B5E]">
                Checking your order details...
              </p>
            </div>
          )}

          {/* ==========================================
              ORDER NOT FOUND
          ========================================== */}

          {phase === "missing" && (
            <div className="flex min-h-[320px] flex-col items-center justify-center px-5 text-center sm:min-h-[380px]">
              <span className="flex size-20 items-center justify-center rounded-full border border-[#E5D1AC] bg-linear-to-br from-[#FFFDF9] to-[#F1E0C1] text-[#896531]">
                <Search size={34} strokeWidth={1.5} />
              </span>

              <h3 className="mt-6 font-heading text-[23px] font-bold tracking-[-0.04em] text-[#211D18]">
                Order Not Found.
              </h3>

              <p className="mt-3 max-w-[230px] font-sans text-[13px] leading-[1.75] text-[#746B5E]">
                Check your order number and billing email, then try again.
              </p>
            </div>
          )}

          {/* ==========================================
              ORDER FOUND
          ========================================== */}

          {phase === "found" && order && (
            <div className="px-4 py-5">
              {/* Current Status */}

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D4B5] bg-[#F8F1E5] px-3 py-1.5 font-sans text-[9px] font-bold tracking-wider text-[#896531] uppercase">
                  <span className="size-1.5 rounded-full bg-[#B48A4D] motion-safe:animate-pulse" />
                  Demo Shipment
                </span>

                <h3 className="mt-3 font-heading text-[25px] leading-tight font-bold tracking-[-0.045em] text-[#211D18]">
                  {statusLabels[order.status]}
                </h3>

                <p className="mt-1.5 font-mono text-xs font-semibold text-[#81735E]">
                  {order.id}
                </p>
              </div>

              {/* Delivery Progress */}

              <div className="mt-5 rounded-[18px] border border-[#E9DFCE] bg-linear-to-br from-[#FFFDF9] to-[#F5E9D5] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold text-[#352B1D]">
                    Shipment Progress
                  </span>

                  <span className="font-heading text-[13px] font-bold text-[#896531]">
                    {Math.round(progress)}%
                  </span>
                </div>

                {/* Progress Bar */}

                <div
                  role="progressbar"
                  aria-label="Shipment progress"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 h-2 overflow-hidden rounded-full bg-[#E9DFCE]"
                >
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#896531] via-[#B99051] to-[#D9B77F] transition-[width] duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Carrier & Delivery */}

                <div className="mt-4 grid grid-cols-2 divide-x divide-[#DFCEB0] border-t border-[#E7D8BE] pt-3">
                  <div className="pr-2">
                    <p className="text-[10px] text-[#81735E]">Carrier</p>

                    <p className="mt-1 text-xs font-semibold text-[#352B1D]">
                      {order.carrier}
                    </p>
                  </div>

                  <div className="pl-3">
                    <p className="text-[10px] text-[#81735E]">Delivery</p>

                    <p className="mt-1 text-xs font-semibold text-[#352B1D]">
                      {order.eta}
                    </p>
                  </div>
                </div>
              </div>

              {/* ==========================================
                  SHIPMENT TIMELINE
              ========================================== */}

              <section className="mt-6">
                <div className="mb-5 flex items-center justify-between">
                  <h4 className="font-heading text-[15px] font-bold tracking-tight text-[#211D18]">
                    Shipment Journey
                  </h4>

                  <span className="font-sans text-[11px] font-bold text-[#896531]">
                    {currentStep + 1}/{STEPS.length}
                  </span>
                </div>

                <ol>
                  {STEPS.map((step, index) => {
                    const Icon = step.icon;
                    const completed = index < currentStep;
                    const current = index === currentStep;
                    const reached = index <= currentStep;
                    const last = index === STEPS.length - 1;

                    return (
                      <li
                        key={step.key}
                        aria-current={current ? "step" : undefined}
                        className="flex gap-3"
                      >
                        {/* Timeline Indicator */}

                        <div className="flex flex-col items-center">
                          <span
                            className={`relative flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                              completed
                                ? "border-[#A47B3D] bg-linear-to-br from-[#BD985D] to-[#896531] text-white"
                                : current
                                  ? "border-[#D9B77F] bg-linear-to-br from-[#F5E9D5] to-[#EAD1A7] text-[#765323]"
                                  : "border-[#E9DFCE] bg-[#FAF7F0] text-[#A99B84]"
                            }`}
                          >
                            {current && !last && (
                              <span className="absolute -inset-1 rounded-full border border-[#C6A36A]/60 motion-safe:animate-pulse" />
                            )}

                            {completed ? (
                              <Check size={16} strokeWidth={2.2} />
                            ) : (
                              <Icon size={16} strokeWidth={1.7} />
                            )}
                          </span>

                          {!last && (
                            <span
                              className={`min-h-9 w-[2px] flex-1 ${
                                completed ? "bg-[#C6A36A]" : "bg-[#EDE5D7]"
                              }`}
                            />
                          )}
                        </div>

                        {/* Timeline Content */}

                        <div className="min-w-0 flex-1 pt-1 pb-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p
                              className={`font-sans text-xs font-bold ${
                                reached ? "text-[#29251F]" : "text-[#81735E]"
                              }`}
                            >
                              {step.label}
                            </p>

                            {current && (
                              <span className="rounded-full border border-[#E6D4B5] bg-[#F5E9D5] px-2 py-0.5 text-[8px] font-bold text-[#896531]">
                                {last ? "Completed" : "Current"}
                              </span>
                            )}
                          </div>

                          <p className="mt-1 font-sans text-[11px] leading-relaxed text-[#746B5E]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* ==========================================
                  ORDER ITEMS
              ========================================== */}

              <section className="mt-3 rounded-2xl border border-[#E9DFCE] bg-[#FAF7F0] p-3.5">
                <div className="mb-3 flex items-center gap-2">
                  <Package
                    size={16}
                    strokeWidth={1.7}
                    className="text-[#896531]"
                  />

                  <h4 className="font-heading text-xs font-bold text-[#29251F]">
                    Order Items
                  </h4>
                </div>

                <ul className="space-y-2">
                  {order.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="font-sans text-[12px] font-medium text-[#49371F]">
                        {item.name}
                      </span>

                      <span className="font-sans text-[12px] font-bold text-[#896531]">
                        ×{item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="mt-4 text-center font-sans text-[10px] leading-relaxed text-[#81735E]">
                Sample tracking record. Not live carrier information.
              </p>
            </div>
          )}
        </div>
      </PhoneFrame>
    </aside>
  );
}

export default function OrderTracker() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [phase, setPhase] = useState("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!orderNumber.trim() || !email.trim()) return;

    setPhase("loading");
    setOrder(null);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const number = orderNumber.trim().replace(/^#/, "").toLowerCase();

    const billingEmail = email.trim().toLowerCase();

    const found = DEMO_ORDERS.find(
      (item) =>
        (item.id.toLowerCase() === number ||
          item.id.toLowerCase().replace("ord-", "") === number) &&
        item.email.toLowerCase() === billingEmail
    );

    setOrder(found || null);
    setPhase(found ? "found" : "missing");
  }

  const currentStep = order
    ? STEPS.findIndex((step) => step.key === order.status)
    : -1;

  const progress =
    currentStep >= 0 ? (currentStep / (STEPS.length - 1)) * 100 : 0;

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-white">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_85%_35%,var(--color-primary)_0%,transparent_65%)] opacity-10"
      />

      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
      />

      <section className="px-4 pt-[calc(var(--header-offset,88px)+32px)] pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          {/* ==========================================
        TRACKING CONTENT
    ========================================== */}

          <div className="min-w-0">
            {/* Page Heading */}

            <header className="text-center lg:text-left">
              <h1 className="section-heading text-[#211D18]">
                Track Your{" "}
                <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
                  Order.
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-md font-sans text-[15px] leading-relaxed font-medium tracking-[-0.015em] text-[#746B5E] sm:text-[17px] lg:mx-0">
                Stay informed and follow your shipment along the way.
              </p>
            </header>

            {/* ==========================================
          TRACKING FORM
      ========================================== */}

            <div className="relative isolate mt-7 overflow-hidden rounded-[26px] border border-[#E7DCC8] bg-linear-to-br from-[#FFFDF9] via-white to-[#FAF5EB] p-5 shadow-[0_8px_30px_rgba(128,95,43,0.06)] sm:rounded-[30px] sm:p-7">
              {/* Ambient Highlight */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-[#EAD1A7]/25 blur-3xl"
              />

              {/* Form Header */}

              <div className="mb-6 flex items-center gap-3.5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[15px] border border-[#E5D1AC] bg-linear-to-br from-[#FBF3E5] to-[#EAD1A7] text-[#896531] shadow-[0_3px_10px_rgba(137,101,49,0.07)]">
                  <Package size={24} strokeWidth={1.7} />
                </span>

                <div>
                  <h2 className="font-heading text-[19px] leading-tight font-bold tracking-[-0.035em] text-[#211D18] sm:text-[22px]">
                    Locate Your Shipment
                  </h2>

                  <p className="mt-1 font-sans text-[13px] leading-relaxed font-medium text-[#746B5E] sm:text-sm">
                    Use the details from your order confirmation.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* ==========================================
              ORDER NUMBER
          ========================================== */}

                <div>
                  <label
                    htmlFor="order-number"
                    className="mb-2.5 block font-sans text-[14px] font-bold text-[#352B1D]"
                  >
                    Order Number
                  </label>

                  <div className="group/input relative">
                    <Package
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#A48250] transition-colors duration-300 group-focus-within/input:text-[#765323]"
                    />

                    <input
                      id="order-number"
                      type="text"
                      required
                      autoComplete="off"
                      value={orderNumber}
                      onChange={(event) => setOrderNumber(event.target.value)}
                      placeholder="Enter your order number"
                      className="h-[52px] w-full rounded-2xl border border-[#E6DCCB] bg-[#FAF7F0] pr-4 pl-12 font-sans text-base font-medium text-[#29251F] transition-all duration-300 outline-none placeholder:text-[#958875] hover:border-[#D6BE94] focus:border-[#C6A36A] focus:bg-white focus:shadow-[0_0_0_4px_rgba(198,163,106,0.12)] sm:text-[15px]"
                    />
                  </div>
                </div>

                {/* ==========================================
              BILLING EMAIL
          ========================================== */}

                <div>
                  <label
                    htmlFor="billing-email"
                    className="mb-2.5 block font-sans text-[14px] font-bold text-[#352B1D]"
                  >
                    Billing Email
                  </label>

                  <div className="group/input relative">
                    <Mail
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#A48250] transition-colors duration-300 group-focus-within/input:text-[#765323]"
                    />

                    <input
                      id="billing-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Email used at checkout"
                      className="h-[52px] w-full rounded-2xl border border-[#E6DCCB] bg-[#FAF7F0] pr-4 pl-12 font-sans text-base font-medium text-[#29251F] transition-all duration-300 outline-none placeholder:text-[#958875] hover:border-[#D6BE94] focus:border-[#C6A36A] focus:bg-white focus:shadow-[0_0_0_4px_rgba(198,163,106,0.12)] sm:text-[15px]"
                    />
                  </div>
                </div>

                {/* ==========================================
              SUBMIT BUTTON
          ========================================== */}

                <button
                  type="submit"
                  disabled={phase === "loading"}
                  className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {phase === "loading" ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-[#765323]/25 border-t-[#49371F]" />
                      Locating Order...
                    </>
                  ) : (
                    "Track Shipment"
                  )}
                </button>

                {/* Error Message */}

                {phase === "missing" && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3.5 font-sans text-[13px] leading-relaxed font-medium text-red-700"
                  >
                    No matching demo order found. Please check your order
                    details.
                  </p>
                )}

                {/* Privacy Note */}

                <p className="flex items-center justify-center gap-2 text-center font-sans text-[12px] font-medium text-[#746B5E]">
                  <LockKeyhole
                    size={14}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#896531]"
                  />
                  Your details are not stored by this demo.
                </p>
              </form>
            </div>
          </div>

          {/* ==========================================
        TRACKING PHONE
    ========================================== */}

          <div className="relative flex min-w-0 justify-center py-3">
            <TrackingPhone
              phase={phase}
              order={order}
              currentStep={currentStep}
              progress={progress}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

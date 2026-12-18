"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { CART_SETTINGS, formatCartMoney } from "@/context/CartContext";

const assets = {
  back: "/assets-d/packet.png",
  left: "/prod-pngs/epita.png",
  right: "/prod-pngs/bpc.png",
  front: "/assets-d/packet.png",
};

const benefits = [
  ["Shipment protection", "Available at checkout"],
  [
    `Free shipping at ${formatCartMoney(CART_SETTINGS.freeShippingThreshold)}+`,
    "Applied automatically",
  ],
  ["Premium packaging", "Packed to protect your order"],
];

const eastern = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23",
});

function easternTime(date: Date) {
  const parts = Object.fromEntries(
    eastern.formatToParts(date).map(({ type, value }) => [type, Number(value)])
  );
  return Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second
  );
}

function getCutoff(now: Date) {
  const local = new Date(easternTime(now));
  local.setUTCHours(0, 0, 0, 0);

  for (const tomorrow of [false, true]) {
    if (tomorrow) local.setUTCDate(local.getUTCDate() + 1);
    const weekend = [0, 6].includes(local.getUTCDay());
    local.setUTCHours(weekend ? 12 : 14);
    // Determine the offset on the cutoff date, including DST changes overnight.
    const target = local.getTime() + (local.getTime() - easternTime(local));
    if (target > now.getTime()) {
      const seconds = Math.ceil((target - now.getTime()) / 1000);
      const [h, m, s] = [
        Math.floor(seconds / 3600),
        Math.floor(seconds / 60) % 60,
        seconds % 60,
      ].map((value) => String(value).padStart(2, "0"));
      return { tomorrow, hour: weekend ? 12 : 2, h, m, s };
    }
  }
  return null;
}

function DispatchClock() {
  const [clock, setClock] = useState<ReturnType<typeof getCutoff>>(null);

  useEffect(() => {
    const tick = () => setClock(getCutoff(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="col-span-2 flex items-center justify-between gap-3 border-b border-dashed border-[#cbb89b] pb-4 font-mono">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#79552b] uppercase sm:text-xs">
            Pep Dept. · Dispatch
          </p>
          <p className="mt-1 text-sm text-[#635b51]">
            {clock
              ? `Cutoff ${clock.tomorrow ? "tomorrow" : "today"} · ${clock.hour} PM ET`
              : "Checking cutoff…"}
          </p>
        </div>
        <div
          aria-hidden="true"
          className="h-10 w-14 shrink-0 bg-[repeating-linear-gradient(90deg,#30291f_0_1px,transparent_1px_3px,#30291f_3px_5px,transparent_5px_6px,#30291f_6px_7px,transparent_7px_10px,#30291f_10px_13px,transparent_13px_15px)]"
        />
      </div>

      <div className="min-w-0 self-center font-mono">
        <p className="text-[11px] leading-relaxed tracking-[0.12em] text-[#655c50] uppercase sm:text-xs">
          {clock?.tomorrow
            ? "Time to tomorrow’s cutoff"
            : "For processing today, order within"}
        </p>
        <p
          role="timer"
          className="mt-1 text-[clamp(1.125rem,5.6vw,2.25rem)] leading-tight font-bold tracking-[-0.055em] whitespace-nowrap tabular-nums lg:text-[clamp(1.5rem,2.6vw,2.25rem)]"
        >
          {clock?.h ?? "--"}h {clock?.m ?? "--"}m{" "}
          <span className="text-[#94672e]">{clock?.s ?? "--"}s</span>
        </p>
        <ol
          aria-label="Shipping stages"
          className="mt-5 space-y-2.5 text-xs uppercase sm:text-sm"
        >
          {["Finalized", "Packed", "Shipped", "Delivered"].map((label) => (
            <li key={label} className="flex items-center gap-2.5">
              <span className="grid size-5 place-items-center rounded-full bg-[#815d30] text-white">
                <Check size={13} strokeWidth={2.4} aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

function Pouch({ images }: { images: typeof assets }) {
  const root = useRef<HTMLDivElement>(null);
  const leftVial = useRef<HTMLImageElement>(null);
  const rightVial = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = root.current;
    const left = leftVial.current;
    const right = rightVial.current;

    if (!container || !left || !right) return;

    let frameId = 0;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAnimation = () => {
      frameId = 0;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      /* Scroll Start & End */

      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.25;

      /* Scroll Progress — 0 to 1 */

      const progress = reducedMotion.matches
        ? 1
        : Math.min(1, Math.max(0, (start - rect.top) / (start - end)));

      /* Individual Vial Progress */

      const leftProgress = Math.min(1, progress / 0.9);

      const rightProgress = Math.min(1, Math.max(0, (progress - 0.1) / 0.9));

      /* Responsive Travel Distance */

      const distance = container.offsetWidth * 0.82;

      /* Left Vial */

      const leftY = -(1 - leftProgress) * distance;
      const leftRotation = -(1 - leftProgress) * 7;

      left.style.transform = `translate3d(0, ${leftY}px, 0) rotate(${leftRotation}deg)`;

      /* Right Vial */

      const rightY = -(1 - rightProgress) * distance;
      const rightRotation = (1 - rightProgress) * 7;

      right.style.transform = `translate3d(0, ${rightY}px, 0) rotate(${rightRotation}deg)`;
    };

    const handleScroll = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(updateAnimation);
    };

    updateAnimation();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });

    window.addEventListener("resize", handleScroll);

    reducedMotion.addEventListener("change", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);

      reducedMotion.removeEventListener("change", handleScroll);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto w-full max-w-[210px] self-center select-none [container-type:inline-size] sm:max-w-[200px] lg:max-w-[220px]"
    >
      {/* eslint-disable @next/next/no-img-element */}

      <div className="relative isolate h-[177.84615384615387cqw] overflow-visible">
        {/* Back Pouch */}

        <img
          src={images.back}
          alt=""
          draggable={false}
          decoding="async"
          className="absolute top-[25cqw] left-0 z-0 h-auto w-full"
        />

        {/* Left Vial */}

        <img
          ref={leftVial}
          src={images.left}
          alt=""
          draggable={false}
          decoding="async"
          className="absolute top-[82.9027cqw] left-[16.5cqw] z-10 h-auto w-[32cqw] origin-bottom will-change-transform"
          style={{
            transform: "translate3d(0, -82cqw, 0) rotate(-7deg)",
          }}
        />

        {/* Right Vial */}

        <img
          ref={rightVial}
          src={images.right}
          alt=""
          draggable={false}
          decoding="async"
          className="absolute top-[82.9027cqw] left-[51.5cqw] z-10 h-auto w-[32cqw] origin-bottom will-change-transform"
          style={{
            transform: "translate3d(0, -82cqw, 0) rotate(7deg)",
          }}
        />

        {/* Front Pouch */}

        <img
          src={images.front}
          alt=""
          draggable={false}
          decoding="async"
          className="absolute top-[25cqw] left-0 z-20 h-auto w-full drop-shadow-[0_18px_30px_rgba(89,60,24,0.16)]"
        />
      </div>

      {/* eslint-enable @next/next/no-img-element */}
    </div>
  );
}

export default function SameDayDispatch({
  images,
}: { images?: Partial<typeof assets> } = {}) {
  return (
    <section
      aria-labelledby="dispatch-heading"
      className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-7 rounded-[26px] border border-[#e8decd] bg-linear-to-br from-[#fbf6ed] via-white to-[#f6ecdc] p-4 font-sans text-[#30291f] shadow-[0_8px_28px_rgba(88,60,20,0.05)] sm:rounded-[32px] sm:p-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 xl:p-12">
        <div className="px-1 pt-2 sm:px-0 sm:pt-0">
          <h2 id="dispatch-heading" className="section-heading">
            Processed
            <br />
            <span className="text-[#896531]">the same day.</span>
          </h2>
          <p className="mt-4 max-w-[410px] text-base leading-relaxed text-[#655e55]">
            Orders finalized by 2 PM ET (12 PM on weekends) are processed the
            same day and ship in a plain outer box.
          </p>
          <ul className="mt-6 space-y-2 text-[15px] leading-snug">
            {benefits.map(([title, detail]) => (
              <li key={title} className="flex items-start gap-2">
                <Check
                  size={16}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-[#896531]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold">{title}</strong>
                  <span className="text-[#696055]"> · {detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/shop" className="btn-primary mt-7">
            Shop Peptides
            <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_43%] gap-x-2 gap-y-3 rounded-[22px] border-2 border-dashed border-[#d9c5a5] bg-white/45 p-3 max-[400px]:grid-cols-[minmax(0,1fr)_38%] max-[360px]:px-2 sm:grid-cols-[minmax(0,1fr)_200px] sm:gap-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_43%] xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-y-5 xl:p-7">
          <DispatchClock />
          <Pouch images={{ ...assets, ...images }} />
        </div>
      </div>
    </section>
  );
}

"use client";

import Marquee from "react-fast-marquee";
import { BadgePercent } from "lucide-react";

const offers = [
  { quantity: "Buy 2", discount: "5%" },
  { quantity: "Buy 3–4", discount: "10%" },
  { quantity: "Buy 5–9", discount: "15%" },
  { quantity: "Buy 10+", discount: "20%" },
];

function OfferContent() {
  return (
    <div className="flex h-10 shrink-0 items-center gap-2.5 whitespace-nowrap px-3">
      {/* Main Message */}

      <div className="flex shrink-0 items-center gap-2 pr-3 sm:pr-5">
        <BadgePercent
          size={20}
          strokeWidth={1.9}
          className="shrink-0 text-[#68471e]"
          aria-hidden="true"
        />

        <span className="font-heading text-[14px] leading-none font-extrabold tracking-[-0.035em] text-[#352719] xl:text-[15px]">
          Buy More, Save More
        </span>
      </div>

      {/* Discount Pills */}

      {offers.map((offer) => (
        <div
          key={offer.quantity}
          className="group flex h-[30px] shrink-0 items-center justify-center gap-2.5 rounded-full border border-white/60 bg-linear-to-b from-white/65 to-white/35 px-3.5 shadow-[0_2px_6px_rgba(115,79,26,0.06)] backdrop-blur-md transition-all duration-300 hover:border-white/90 hover:from-white/85 hover:to-white/60 sm:px-4"
        >
          <span className="font-sans text-[14px] leading-none font-semibold tracking-[-0.015em] text-[#51402a]">
            {offer.quantity}
          </span>

          {/* Separator */}

          <span aria-hidden="true" className="h-3.5 w-px bg-[#97703a]/30" />

          {/* Discount */}

          <div className="flex items-center gap-1">
            <span className="font-heading text-[16px] leading-none font-extrabold tracking-[-0.045em] text-[#39260f] transition-colors duration-300 group-hover:text-[#89602b]">
              {offer.discount}
            </span>

            <span className="mt-0.5 font-sans text-[11px] leading-none font-extrabold tracking-[0.03em] text-[#65471f]">
              OFF
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TopBar() {
  return (
    <div className="relative isolate flex h-10 w-full shrink-0 items-center overflow-hidden bg-[linear-gradient(110deg,#c9a66f_0%,#dfc18e_18%,#eddbb9_40%,#efdfc1_55%,#e2c698_80%,#cba975_100%)]">
      {/* Desktop */}

      <div className="mx-auto hidden h-full w-full max-w-7xl items-center justify-center lg:flex">
        <OfferContent />
      </div>

      {/* Mobile & Tablet */}

      <div className="flex h-full w-full items-center overflow-hidden lg:hidden">
        <div className="w-full [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:hidden">
          <Marquee
            speed={32}
            gradient={false}
            pauseOnHover
            pauseOnClick
            autoFill
            direction="left"
          >
            <OfferContent />
          </Marquee>
        </div>

        {/* Reduced Motion */}

        <div className="hidden h-full w-full items-center overflow-x-auto [scrollbar-width:none] motion-reduce:flex">
          <OfferContent />
        </div>
      </div>

      {/* Bottom Border */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#a77c40]/25"
      />
    </div>
  );
}

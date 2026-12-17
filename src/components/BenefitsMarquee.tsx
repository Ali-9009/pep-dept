"use client";

import Marquee from "react-fast-marquee";
import Script from "next/script";

const benefits = [
  { title: "≥99% Verified Purity", icon: "/icons/content.json" },
  { title: "5X Batch Testing", icon: "/icons/network.json" },
  { title: "Same-Day Dispatch", icon: "/icons/truck.json" },
  { title: "Independent US Lab Testing", icon: "/icons/verified.json" },
  { title: "Secure Packaging", icon: "/icons/package.json" },
  { title: "Nationwide Shipping", icon: "/icons/world.json" },
  { title: "24/7 Customer Support", icon: "/icons/support.json" },
];

export default function BenefitsMarquee() {
  return (
    <section
      aria-label="Customer benefits"
      className="relative isolate w-full overflow-hidden border-y border-[#c6a574]/50 bg-[linear-gradient(110deg,#d1b181_0%,#e3c79b_30%,#ead3aa_50%,#e3c79b_70%,#d1b181_100%)]"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      {/* Benefits Marquee */}

      <div className="flex h-[50px] items-center [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] motion-reduce:hidden sm:h-[54px]">
        <Marquee
          speed={35}
          direction="left"
          pauseOnHover
          autoFill
          gradient={false}
        >
          {benefits.map((benefit, index) => (
            <div key={benefit.title} className="flex shrink-0 items-center">
              {/* Benefit */}

              <div className="group flex shrink-0 items-center gap-2.5 px-6 sm:gap-3 sm:px-8">
                <lord-icon
                  src={benefit.icon}
                  trigger="loop"
                  delay={`${2000 + index * 300}`}
                  colors="primary:#352819,secondary:#805b28"
                  aria-hidden="true"
                  className="size-7 shrink-0 transition-transform duration-300 group-hover:scale-110 sm:size-8"
                />

                <span className="font-heading text-[14px] leading-none font-bold tracking-[-0.02em] whitespace-nowrap text-[#35291c] sm:text-[16px]">
                  {benefit.title}
                </span>
              </div>

              {/* Vertical Separator */}

              <span
                aria-hidden="true"
                className="h-6 w-px shrink-0 bg-linear-to-b from-transparent via-[#8e6b37]/70 to-transparent"
              />
            </div>
          ))}
        </Marquee>
      </div>

      {/* Reduced Motion */}

      <div className="hidden flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 py-4 motion-reduce:flex">
        {benefits.map((benefit) => (
          <span
            key={benefit.title}
            className="font-heading text-[15px] font-bold tracking-[-0.02em] text-[#35291c]"
          >
            {benefit.title}
          </span>
        ))}
      </div>
    </section>
  );
}

"use client";

import Script from "next/script";

const features = [
  {
    number: "01",
    title: "≥99% Purity",
    description:
      "Verified purity through analytical testing and strict quality standards.",
    icon: "/icons/content.json",
  },
  {
    number: "02",
    title: "5X Quality Testing",
    description:
      "Five rounds of testing for every batch to maintain consistent quality.",
    icon: "/icons/network.json",
  },
  {
    number: "03",
    title: "24/7 Support",
    description:
      "Dedicated assistance with product inquiries and order-related questions.",
    icon: "/icons/support.json",
  },
  {
    number: "04",
    title: "US Lab Verified",
    description:
      "Independent laboratory testing with transparent batch-specific COAs.",
    icon: "/icons/verified.json",
  },
  {
    number: "05",
    title: "Secure Delivery",
    description:
      "Protective packaging with reliable delivery across the United States.",
    icon: "/icons/world.json",
  },
  {
    number: "06",
    title: "Same-Day Dispatch",
    description:
      "Prompt processing and dependable shipping for all eligible orders.",
    icon: "/icons/truck.json",
  },
];

/* ==========================================
   FEATURE CARD
========================================== */

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 80}
      className="group relative isolate flex h-full min-w-0 pr-1.5 pb-1.5"
    >
      {/* Soft Offset Layer */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 -z-10 rounded-[20px] bg-linear-to-br from-[#f6efe3] via-[#efe3cd] to-[#e5d1ab] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none sm:rounded-[24px]"
      />

      {/* Main Card */}

      <article className="relative isolate flex h-full w-full min-w-0 flex-col items-center overflow-hidden rounded-[20px] border border-[#eee8dc] bg-linear-to-br from-white via-[#fffefa] to-[#fcf9f3] px-3 py-5 text-center shadow-[0_3px_10px_rgba(128,95,43,0.025)] transition-all duration-500 ease-out group-hover:scale-[1.015] group-hover:border-[#dfcba7] group-hover:shadow-[0_10px_24px_rgba(137,100,42,0.08)] motion-reduce:transform-none sm:rounded-[24px] sm:px-6 sm:py-6 lg:px-7 lg:py-7">
        {/* Animated Lordicon */}

        <div className="flex size-13 shrink-0 items-center justify-center rounded-[16px] border border-[#eee3ce] bg-linear-to-br from-[#fdfaf4] to-[#f3e8d3] shadow-[0_3px_8px_rgba(148,107,46,0.04)] transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-105 group-hover:border-[#dfc79d] motion-reduce:transform-none sm:size-[60px] sm:rounded-[19px]">
          <lord-icon
            src={feature.icon}
            trigger="loop"
            delay={`${2500 + index * 300}`}
            colors="primary:#49371f,secondary:#b18a4e"
            className="size-9 sm:size-10"
            aria-hidden="true"
          />
        </div>

        {/* Content */}

        <div className="mt-3.5 flex flex-1 flex-col items-center sm:mt-4">
          <h3 className="font-heading text-[16px] leading-tight font-extrabold tracking-[-0.035em] text-[#30291f] transition-colors duration-300 group-hover:text-[#906b35] sm:text-[20px] lg:text-[21px]">
            {feature.title}
          </h3>

          <p className="mt-2 max-w-[320px] font-sans text-[14px] leading-[1.6] font-normal tracking-[-0.01em] text-[#746b5e] sm:text-[15px] lg:text-[16px]">
            {feature.description}
          </p>
        </div>
      </article>
    </div>
  );
}

/* ==========================================
   WHY CHOOSE PEP DEPT.
========================================== */

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-linear-to-b from-[#fcf9f3] via-[#f8f1e4] to-[#fffdf9] px-4 py-12 sm:px-6 lg:px-8 md:py-14"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}

        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2
            id="why-title"
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-text"
          >
            Why Choose{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
              Pep Dept.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-[540px] font-sans text-md leading-relaxed tracking-[-0.015em] text-[#746b5e] md:text-xl"
          >
            Quality you can verify. Service you can rely on.
          </p>
        </header>

        {/* Feature Cards */}

        <div className="grid grid-cols-2 items-stretch gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

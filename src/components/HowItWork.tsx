"use client";

import { useEffect, useRef } from "react";
import {
  ShoppingBag,
  ClipboardCheck,
  PackageCheck,
  Truck,
  MapPinCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Place Your Order",
    description: "Select your products and complete checkout.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    title: "Order Confirmed",
    description: "We review your order and prepare it for processing.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Secure Packaging",
    description: "Your products are carefully packed for transit.",
    icon: PackageCheck,
  },
  {
    number: "04",
    title: "On Its Way",
    description: "Your package is handed over to the delivery carrier.",
    icon: Truck,
  },
  {
    number: "05",
    title: "Track & Receive",
    description: "Follow your shipment from dispatch to delivery.",
    icon: MapPinCheck,
  },
];

export default function HowItWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLOListElement>(null);

  /* ==========================================
     JOURNEY ANIMATION
  ========================================== */

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const stage = journeyRef.current;

        if (!stage || !context.conditions?.motion) return;

        const desktop = context.conditions.desktop;

        const icons = stage.querySelectorAll(".journey-icon");
        const contents = stage.querySelectorAll(".journey-content");
        const lines = stage.querySelectorAll(".journey-line");
        const numbers = stage.querySelectorAll(".journey-number");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 85%",
            once: true,
          },
        });

        gsap.set(icons, {
          autoAlpha: 0,
          scale: 0.7,
          y: 12,
        });

        gsap.set(contents, {
          autoAlpha: 0,
          y: 15,
        });

        gsap.set(numbers, {
          autoAlpha: 0,
          scale: 0.5,
        });

        gsap.set(lines, {
          scaleX: desktop ? 0 : 1,
          scaleY: desktop ? 1 : 0,
          transformOrigin: desktop ? "left center" : "center top",
        });

        icons.forEach((icon, index) => {
          const timing = index * 0.32;

          timeline.to(
            icon,
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: "back.out(1.5)",
            },
            timing
          );

          timeline.to(
            numbers[index],
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.35,
              ease: "back.out(1.8)",
            },
            timing + 0.15
          );

          timeline.to(
            contents[index],
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              ease: "power3.out",
            },
            timing + 0.18
          );

          if (lines[index]) {
            timeline.to(
              lines[index],
              {
                scaleX: 1,
                scaleY: 1,
                duration: 0.45,
                ease: "power2.inOut",
              },
              timing + 0.2
            );
          }
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate w-full overflow-hidden bg-linear-to-b from-[#fcf9f3] via-[#f8f1e4] to-[#fffdf9] px-4 py-12 sm:px-6 lg:px-8 md:py-14"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Header */}

        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="how-it-works-heading"
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-text"
          >
            From Cart to{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
              Doorstep.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed tracking-[-0.015em] text-[#746b5e] md:text-xl"
          >
            Five simple steps from checkout to delivery.
          </p>
        </header>

        {/* Order Journey */}

        <ol
          ref={journeyRef}
          className="relative mx-auto mt-10 grid max-w-[560px] grid-cols-1 lg:mt-14 lg:max-w-none lg:grid-cols-5"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <li
                key={step.number}
                className={`group relative flex min-w-0 items-start gap-5 lg:flex-col lg:items-center lg:gap-0 ${
                  !isLast ? "pb-8 lg:pb-0" : ""
                }`}
              >
                {/* Connecting Journey Line */}

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-8 bottom-[-32px] left-8 z-0 w-[2px] -translate-x-1/2 overflow-hidden bg-[#e9dfce] lg:top-10 lg:bottom-auto lg:left-1/2 lg:h-[2px] lg:w-full lg:translate-x-0 lg:-translate-y-1/2"
                  >
                    <div className="journey-line size-full bg-linear-to-b from-[#d9bc88] via-[#b98f50] to-[#ddc597] lg:bg-linear-to-r" />
                  </div>
                )}

                {/* Icon Container */}

                <div className="journey-icon relative z-10 shrink-0">
                  <div className="relative flex size-16 items-center justify-center rounded-[22px] border border-[#dfc79e] bg-linear-to-br from-[#fffaf1] via-[#f3e5ca] to-[#e5c894] shadow-[0_6px_18px_rgba(151,112,52,0.12),inset_0_2px_2px_rgba(255,255,255,0.85)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_12px_24px_rgba(151,112,52,0.2)] motion-reduce:transform-none lg:size-20 lg:rounded-[26px]">
                    {/* Lucide Icon */}

                    <Icon
                      size={32}
                      strokeWidth={1.55}
                      aria-hidden="true"
                      className="size-7 text-[#735126] transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none lg:size-[35px]"
                    />

                    {/* Step Number */}

                    <span className="journey-number absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full border-[3px] border-[#faf6ef] bg-linear-to-br from-[#e4c48f] to-[#c99d5d] font-sans text-[11px] leading-none font-extrabold text-[#392810] lg:size-8 lg:text-xs">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Step Content */}

                <div className="journey-content relative min-w-0 flex-1 pt-0.5 lg:mt-6 lg:w-full lg:px-4 lg:pt-0 lg:text-center">
                  <h3 className="font-heading text-[18px] leading-tight font-extrabold tracking-[-0.035em] text-[#30291f] transition-colors duration-300 group-hover:text-[#926c34] lg:text-[19px] xl:text-[21px]">
                    {step.title}
                  </h3>

                  <p className="mt-2 max-w-[320px] font-sans text-[15px] leading-[1.6] tracking-[-0.01em] text-[#746b5e] lg:mx-auto lg:max-w-[220px]">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

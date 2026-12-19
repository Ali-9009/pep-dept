"use client";

import { useEffect, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileCheck2, ShieldCheck } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

type HeroFeature = {
  title: string;
  description: string;
  icon: string;
};

type HomeHeroProps = {
  heroFeatures: HeroFeature[];
  children?: ReactNode;
};

let aosInitialized = false;

export default function HomeHero({ heroFeatures }: HomeHeroProps) {
  useEffect(() => {
    if (!aosInitialized) {
      AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        offset: 0,
        mirror: false,
        disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });

      aosInitialized = true;
    }

    const frame = requestAnimationFrame(() => {
      AOS.refreshHard();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate w-full overflow-hidden  bg-linear-to-t from-[#f3e9d8] via-[#faf6ef] to-[#fffefc] pt-(--header-offset)"
      style={{
        paddingTop: "var(--header-offset, 128px)",
      }}
    >
      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch lg:min-h-[calc(100svh-var(--header-offset,128px))] lg:grid-cols-[48%_52%]">
        {/* Hero Content */}

        <div className="relative z-10 flex flex-col justify-center px-5 pt-10 text-center sm:px-8 sm:pt-14 lg:py-8 lg:pl-12 lg:pr-0 lg:text-left xl:pl-20 2xl:pl-24">
          <div className="mx-auto w-full max-w-[610px] lg:mx-0">
            {/* 5X Testing Badge */}

            <div data-aos="fade-up" data-aos-delay="50" className="mb-5">
              <Link
                href="/coa"
                className="group relative inline-flex items-center gap-3.5 overflow-hidden rounded-xl border border-[#dfceb0] bg-linear-to-br from-white/80 via-[#faf5ec] to-[#ecddc3] px-4 py-2.5 shadow-[0_4px_16px_rgba(153,119,68,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all duration-300 hover:border-[#c6a673] hover:shadow-[0_6px_20px_rgba(153,119,68,0.14)]"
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
            </div>

            {/* Heading */}

            <h1
              id="hero-heading"
              data-aos="fade-up"
              data-aos-delay="100"
              className="font-heading text-[clamp(2.65rem,9.5vw,4.5rem)] leading-[1.06] font-extrabold tracking-[-0.065em] text-text lg:text-[clamp(3.5rem,5.2vw,5.25rem)]"
            >
              Precision in
              <br />
              Every <span className="text-[#987745]">Detail.</span>
            </h1>

            {/* Description */}

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mx-auto mt-5 max-w-[470px] font-sans text-[16px] leading-[1.65] font-normal tracking-[-0.015em] text-[#696359] sm:text-lg lg:mx-0 xl:text-[19px]"
            >
              Discover our collection of research peptides, with clear product
              information and accessible batch certificates to support your
              laboratory research.
            </p>

            {/* CTA Buttons */}

            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start"
            >
              <Link href="/shop" className="btn-primary">
                Shop Peptides
                <ArrowUpRight size={20} strokeWidth={2} />
              </Link>

              <Link
                href="/coa"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#d8cdbb] bg-white/45 px-5 font-sans text-sm font-semibold tracking-[-0.015em] text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-[#bfa67c] hover:bg-white/80 motion-reduce:transform-none sm:h-14 sm:px-7 sm:text-base"
              >
                <FileCheck2 size={18} strokeWidth={1.8} />
                View COAs
              </Link>
            </div>

            {/* Premium Feature Panel — Desktop Only */}

            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="mt-6 hidden w-full max-w-[550px] lg:block"
            >
              <div className="relative grid grid-cols-3 overflow-hidden rounded-2xl border border-white/80 bg-linear-to-br from-white/65 via-white/35 to-white/20 py-3 shadow-[0_6px_24px_rgba(125,98,54,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-md">
                {heroFeatures.slice(0, 3).map((feature, index) => (
                  <div
                    key={feature.title}
                    className="group relative flex min-w-0 flex-col items-center px-2 text-center"
                  >
                    {/* Vertical Separator */}

                    {index !== 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-0 h-[80%] w-px -translate-y-1/2 bg-linear-to-b from-transparent via-[#d4bf9b] to-transparent"
                      />
                    )}

                    {/* Animated Lordicon */}

                    <div className="mb-1.5 flex size-9 items-center justify-center rounded-[11px] border border-[#e6d6b9] bg-linear-to-br from-[#faf4e9] to-[#ebd9b9] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transform-none">
                      <lord-icon
                        src={feature.icon}
                        trigger="loop"
                        delay={`${2500 + index * 500}`}
                        colors="primary:#49371f,secondary:#b08a50"
                        className="size-6"
                      />
                    </div>

                    {/* Feature Title */}

                    <h3 className="font-heading text-[15px] leading-tight font-bold tracking-[-0.025em] text-text">
                      {feature.title}
                    </h3>

                    {/* Feature Description */}

                    <p className="mt-0.5 font-sans text-[13px] leading-snug font-medium text-[#776b59]">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none relative mt-5 aspect-[1.15] w-full select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_15%)] sm:mx-auto sm:max-w-[620px] lg:mt-[calc(var(--top-bar-height)-var(--header-offset))] lg:aspect-auto lg:max-w-none lg:[mask-image:none]">
          <Image
            src="/assets-d/hero-vial.png"
            alt="Pep Dept. research peptide vials surrounded by a flowing golden water ribbon"
            fill
            priority
            quality={95}
            sizes="(max-width: 1023px) 100vw, 55vw"
            draggable={false}
            className="object-cover object-bottom"
          />
        </div>
      </div>
    </section>
  );
}

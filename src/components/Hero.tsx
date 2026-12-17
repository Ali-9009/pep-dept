"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(containerRef);

        const entrance = gsap.timeline({
          defaults: {
            duration: 0.85,
            ease: "power3.out",
          },
        });

        entrance
          .fromTo(
            select(".vial-main"),
            { x: 220, autoAlpha: 0 },
            { x: 0, autoAlpha: 1 }
          )
          .fromTo(
            select(".vial-left"),
            { x: 220, autoAlpha: 0 },
            { x: 0, autoAlpha: 1 },
            "-=0.4"
          )
          .fromTo(
            select(".vial-right"),
            { x: 220, autoAlpha: 0 },
            { x: 0, autoAlpha: 1 },
            "-=0.4"
          );

        gsap.to(select(".vial-main-inner"), {
          y: -10,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.8,
        });

        gsap.to(select(".vial-left-inner, .vial-right-inner"), {
          y: -8,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2,
        });
      },
      containerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <figure
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto aspect-[1.15/1] w-full select-none"
    >
      {/* Left Vial */}
      <div className="vial vial-left absolute top-[8%] left-[3%] z-10 h-[80%] w-[33%]">
        <div className="vial-left-inner relative size-full -rotate-[10deg]">
          <Image
            src="/prod-pngs/cjc.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 32vw, 210px"
            className="object-contain object-center drop-shadow-[0_15px_20px_rgba(36,31,33,0.12)]"
          />
        </div>
      </div>

      {/* Right Vial */}
      <div className="vial vial-right absolute top-[8%] right-[3%] z-10 h-[80%] w-[33%]">
        <div className="vial-right-inner relative size-full rotate-[10deg]">
          <Image
            src="/prod-pngs/bpc.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 32vw, 210px"
            className="object-contain object-center drop-shadow-[0_15px_20px_rgba(36,31,33,0.12)]"
          />
        </div>
      </div>

      {/* Center Vial */}
      <div className="vial vial-main absolute top-0 left-[29%] z-20 h-full w-[42%]">
        <div className="vial-main-inner relative size-full">
          <Image
            src="/prod-pngs/epitha.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 42vw, 270px"
            className="object-contain object-center drop-shadow-[0_20px_25px_rgba(36,31,33,0.15)]"
          />
        </div>
      </div>
    </figure>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowRight, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// const showcaseProducts = [
//   {
//     src: "/new-product/40 Pep Dept/pep-dept-aod-9604-5mg.webp",
//     alt: "Pep Dept. AOD-9604",
//   },
//   {
//     src: "/new-product/40 Pep Dept/pep-dept-5-amino-1mq-10mg.webp",
//     alt: "Pep Dept. 5-Amino-1MQ",
//   },
//   {
//     src: "/new-product/40 Pep Dept/pep-dept-cagrilintide-10mg.webp",
//     alt: "Pep Dept. Cagrilintide",
//   },
// ];

const showcaseProducts = [
  {
    src: "/prod-pngs/bpc.png",
    alt: "Pep Dept. AOD-9604",
  },
  {
    src: "/prod-pngs/epita.png",
    alt: "Pep Dept. 5-Amino-1MQ",
  },
  {
    src: "/prod-pngs/glow.png",
    alt: "Pep Dept. Cagrilintide",
  },
];

export default function ResearchCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");

  /* ==========================================
     ENTRANCE ANIMATION
  ========================================== */

useEffect(() => {
  const mm = gsap.matchMedia();

  mm.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const select = gsap.utils.selector(section);

      /* Entrance Animation */

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(select(".cta-heading"), {
          y: 30,
          autoAlpha: 0,
          duration: 0.8,
        })
        .from(
          select(".cta-description"),
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.7,
          },
          "-=0.55"
        )
        .from(
          select(".cta-button"),
          {
            y: 18,
            autoAlpha: 0,
            duration: 0.6,
          },
          "-=0.45"
        )
        .from(
          select(".cta-product-center"),
          {
            y: 45,
            scale: 0.85,
            autoAlpha: 0,
            duration: 0.9,
            ease: "back.out(1.2)",
          },
          0.2
        )
        .from(
          select(".cta-product-left"),
          {
            x: 90,
            y: 25,
            rotation: 14,
            autoAlpha: 0,
            duration: 1,
          },
          0.45
        )
        .from(
          select(".cta-product-right"),
          {
            x: -90,
            y: 25,
            rotation: -14,
            autoAlpha: 0,
            duration: 1,
          },
          0.45
        )
        .from(
          select(".cta-newsletter"),
          {
            y: 25,
            autoAlpha: 0,
            duration: 0.75,
          },
          0.75
        );

      /* Floating Left Vial */

      gsap.to(select(".cta-float-left"), {
        y: -12,
        rotation: -2,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      /* Floating Center Vial */

      gsap.to(select(".cta-float-center"), {
        y: -16,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      });

      /* Floating Right Vial */

      gsap.to(select(".cta-float-right"), {
        y: -14,
        rotation: 2,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });
    },
    sectionRef
  );

  return () => mm.revert();
}, []);

  /* ==========================================
     NEWSLETTER
  ========================================== */

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    const recipient = process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL;

    if (!recipient) {
      setNotice("Newsletter registration is currently unavailable.");
      return;
    }

    const subject = "Pep Dept. Newsletter Subscription";

    const body = `Please subscribe ${email.trim()} to Pep Dept. email updates.`;

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Send the prepared email to request your subscription.");
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="research-cta-heading"
      className="relative w-full overflow-hidden  px-4 pt-10 pb-4 sm:px-6 sm:pt-14 sm:pb-6 lg:px-8 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main CTA Container */}

        <div className="relative isolate overflow-hidden rounded-[28px] border border-[#e6d4b5] bg-[linear-gradient(115deg,#f6ecda_0%,#faf4e8_30%,#efddba_70%,#dfbe88_100%)] p-3 sm:rounded-[36px] sm:p-5 lg:rounded-[44px] lg:p-6">
          {/* ==========================================
              MAIN CONTENT
          ========================================== */}

          <div className="relative grid items-center gap-4 px-3 pt-7 pb-5 sm:px-6 sm:pt-9 sm:pb-7 lg:min-h-[365px] lg:grid-cols-[1fr_1fr] lg:gap-8 lg:px-9 lg:py-8 xl:px-12">
            {/* Left Content */}

            <div className="relative z-10 min-w-0 text-center lg:text-left">
              {/* Heading */}

              <h2
                id="research-cta-heading"
                className="cta-heading font-heading text-[clamp(2.4rem,8vw,4rem)] leading-[1.08] font-extrabold tracking-[-0.06em] text-[#30291f] lg:text-[clamp(3rem,4.5vw,4.5rem)]"
              >
                Your Next
                <br />
                <span className="bg-linear-to-r from-[#805b27] via-[#ac8244] to-[#896531] bg-clip-text text-transparent">
                  Discovery.
                </span>
              </h2>

              {/* Description */}

              <p className="cta-description mx-auto mt-4 max-w-[410px] font-sans text-[16px] leading-[1.65] tracking-[-0.015em] text-[#70624c] sm:text-lg lg:mx-0">
                Explore the complete Pep Dept. collection of research peptides,
                blends and laboratory essentials.
              </p>

              {/* Main Button */}

              <div className="cta-button mt-6 sm:mt-7">
                <Link href="/shop" className="btn-primary">
                  Explore Collection
                  <ArrowUpRight size={20} strokeWidth={2} />
                </Link>
              </div>
            </div>

            {/* ==========================================
                PRODUCT PHOTO COMPOSITION
            ========================================== */}

            <figure
              aria-hidden="true"
              className="pointer-events-none relative isolate mx-auto aspect-[1.5] w-full max-w-[550px] select-none sm:aspect-[1.6] lg:aspect-[1.45]"
            >
              {/* Soft Ground Shadow */}

              <div className="absolute bottom-[3%] left-1/2 -z-10 h-[8%] w-[75%] -translate-x-1/2 rounded-[100%] bg-[#936b31]/20 blur-[22px]" />

              {/* Left Floating Vial */}

              <div className="cta-product-left absolute top-[14%] left-[7%] z-10 h-[73%] w-[32%]">
                <div className="cta-float-left relative size-full">
                  <Image
                    src={showcaseProducts[0].src}
                    alt=""
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 30vw, 180px"
                    className="-rotate-[15deg] object-contain drop-shadow-[0_18px_18px_rgba(88,61,22,0.18)]"
                  />
                </div>
              </div>

              {/* Right Floating Vial */}

              <div className="cta-product-right absolute top-[12%] right-[7%] z-10 h-[73%] w-[32%]">
                <div className="cta-float-right relative size-full">
                  <Image
                    src={showcaseProducts[2].src}
                    alt=""
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 30vw, 180px"
                    className="rotate-[15deg] object-contain drop-shadow-[0_18px_18px_rgba(88,61,22,0.18)]"
                  />
                </div>
              </div>

              {/* Center Floating Vial */}

              <div className="cta-product-center absolute top-[4%] left-[31%] z-20 h-[88%] w-[38%]">
                <div className="cta-float-center relative size-full">
                  <Image
                    src={showcaseProducts[1].src}
                    alt=""
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 38vw, 220px"
                    className="object-contain drop-shadow-[0_24px_24px_rgba(88,61,22,0.24)]"
                  />
                </div>
              </div>
            </figure>
          </div>

          {/* ==========================================
              GLASS NEWSLETTER PANEL
          ========================================== */}

          <div className="cta-newsletter relative z-30 rounded-[22px] border border-white/85 bg-white/60 p-5 shadow-[0_6px_24px_rgba(130,96,42,0.06),inset_0_1px_2px_rgba(255,255,255,0.9)] backdrop-blur-[16px] sm:rounded-[26px] sm:p-6 lg:rounded-[30px] lg:px-8 lg:py-7">
            <div className="grid items-center gap-5 lg:grid-cols-[1fr_1fr] lg:gap-12">
              {/* Newsletter Content */}

              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="hidden size-14 shrink-0 items-center justify-center rounded-[18px] border border-[#e4cfaa] bg-linear-to-br from-[#faf1df] to-[#e8cc9a] text-[#805b28] shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)] sm:flex">
                  <Mail size={26} strokeWidth={1.65} />
                </div>

                <div>
                  <h3 className="font-heading text-[22px] leading-tight font-extrabold tracking-[-0.045em] text-[#30291f] sm:text-[25px]">
                    Stay in the Loop.
                  </h3>

                  <p className="mt-1.5 max-w-[390px] font-sans text-[14px] leading-[1.55] text-[#74664f] sm:text-[15px]">
                    New arrivals, restocks and exclusive offers.
                  </p>
                </div>
              </div>

              {/* Newsletter Form */}

              <form onSubmit={handleSubscribe} className="min-w-0">
                <div className="flex h-[56px] items-center gap-2 rounded-full border border-[#ded0b7] bg-white/85 p-1.5 pl-5 transition-all duration-300 focus-within:border-[#b99457] focus-within:bg-white focus-within:ring-[3px] focus-within:ring-[#d9b77f]/20 sm:h-[60px] sm:pl-6">
                  <label htmlFor="cta-newsletter-email" className="sr-only">
                    Email address
                  </label>

                  <input
                    id="cta-newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setNotice("");
                    }}
                    placeholder="Enter your email"
                    className="min-w-0 flex-1 bg-transparent font-sans text-base font-medium text-[#30291f] outline-none placeholder:font-normal placeholder:text-[#92846c]"
                  />

                  {/* Subscribe Button */}

                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="group inline-flex h-full shrink-0 items-center justify-center gap-3 rounded-full bg-linear-to-br from-[#e9cfa3] via-[#dfbc83] to-[#cda365] px-4 font-sans text-[15px] font-bold text-[#392911] transition-all duration-300 hover:shadow-[0_4px_14px_rgba(151,107,39,0.2)] active:scale-95 sm:px-6"
                  >
                    <span className="hidden sm:inline">Subscribe</span>

                    <span className="relative flex size-5 items-center justify-center overflow-hidden">
                      <ArrowRight
                        size={20}
                        strokeWidth={2}
                        className="absolute transition-transform duration-300 group-hover:translate-x-7 motion-reduce:transform-none"
                      />

                      <ArrowRight
                        size={20}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="absolute -translate-x-7 transition-transform duration-300 group-hover:translate-x-0 motion-reduce:hidden"
                      />
                    </span>
                  </button>
                </div>

                {/* Consent */}

                <p className="mt-2.5 px-2 text-center font-sans text-[12px] leading-relaxed text-[#78694e] sm:text-left">
                  By subscribing, you agree to receive email updates.
                  Unsubscribe anytime.
                </p>

                {/* Subscription Notice */}

                {notice && (
                  <p
                    role="status"
                    className="mt-2 px-2 font-sans text-[13px] font-semibold text-[#805b28]"
                  >
                    {notice}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

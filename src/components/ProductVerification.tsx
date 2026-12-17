"use client";

import Image from "next/image";
import Link from "next/link";
import {
  QrCode,
  Hash,
  ArrowUpRight,
  ShieldCheck,
  FileCheck2,
  FlaskConical,
} from "lucide-react";

const verificationSteps = [
  {
    number: "01",
    icon: QrCode,
    title: "Scan the QR Code",
    description: "Scan the label on your vial to access its documentation.",
  },
  {
    number: "02",
    icon: Hash,
    title: "Match Your Batch",
    description: "Find the certificate that matches your batch number.",
  },
];

const verificationFeatures = [
  {
    icon: ShieldCheck,
    title: "Traceability",
  },
  {
    icon: FlaskConical,
    title: "Lab Analysis",
  },
  {
    icon: FileCheck2,
    title: "Batch COAs",
  },
];

export default function ProductVerification() {
  return (
    <section
      aria-labelledby="verification-heading"
      className="relative isolate w-full overflow-hidden  px-4 py-12 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14 xl:gap-20">
        {/* ==========================================
            VERIFICATION CONTENT
        ========================================== */}

        <div className="relative z-10 min-w-0 text-center lg:text-left">
          {/* Heading */}

          <h2
            id="verification-heading"
            data-aos="fade-up"
            className="section-heading leading-[1.08] tracking-[-0.055em] text-text"
          >
            Know Your{" "}
            <span className=" bg-linear-to-r from-[#85602d] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
              Batch.
            </span>
          </h2>

          {/* Description */}

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-4 max-w-[480px] font-sans text-md leading-[1.65] tracking-[-0.015em] text-[#746b5e] md:text-xl lg:mx-0"
          >
            Access batch-specific Certificates of Analysis and review the
            laboratory results behind your research products.
          </p>

          {/* Verification Steps */}

          <ol className="mx-auto mt-7 flex max-w-[510px] flex-col gap-3 lg:mx-0">
            {verificationSteps.map(
              ({ number, icon: Icon, title, description }, index) => (
                <li
                  key={number}
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 100}
                  className="group relative flex items-center gap-3.5 overflow-hidden rounded-[20px] border border-[#ddc9a6] bg-linear-to-br from-white/90 to-[#fcf7ee]/80 p-3.5 text-left shadow-[0_2px_5px_rgba(125,94,48,0.05),0_6px_18px_rgba(125,94,48,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-md transition-all duration-300 hover:border-[#c9a568] hover:shadow-[0_8px_24px_rgba(125,94,48,0.13)] sm:gap-4 sm:p-4"
                >
                  {/* Step Icon */}

                  <div className="flex size-12 shrink-0 items-center justify-center rounded-[15px] border border-[#dfc69b] bg-linear-to-br from-[#faf3e6] to-[#ead2a7] text-[#785528] shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)] transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none sm:size-14 sm:rounded-[17px]">
                    <Icon size={27} strokeWidth={1.65} aria-hidden="true" />
                  </div>

                  {/* Step Details */}

                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-[16px] leading-tight font-extrabold tracking-[-0.035em] text-[#30291f] sm:text-[18px]">
                      {title}
                    </h3>

                    <p className="mt-1 font-sans text-[14px] leading-[1.5] text-[#756b5c] sm:text-[15px]">
                      {description}
                    </p>
                  </div>
                </li>
              )
            )}
          </ol>

          {/* CTA */}

          <div data-aos="fade-up" data-aos-delay="400" className="mt-7">
            <Link href="/coa" className="btn-primary">
              Explore COA Library
              <ArrowUpRight size={20} strokeWidth={2} />
            </Link>
          </div>
        </div>

        {/* ==========================================
            INTERACTIVE VERIFICATION SCANNER
        ========================================== */}

        <figure
          data-aos="fade-up"
          data-aos-delay="150"
          className="relative mx-auto w-full max-w-[560px]"
        >
          {/* Glass Container */}

          <div className="relative isolate overflow-hidden rounded-[28px] border border-white/90 bg-linear-to-br from-white/80 via-[#fffaf1]/55 to-[#f4e6cc]/65 p-3 shadow-[0_18px_50px_rgba(133,99,47,0.10),inset_0_2px_2px_rgba(255,255,255,0.9)] backdrop-blur-md sm:rounded-[36px] sm:p-4">
            {/* Scanner Display */}

            <div className="relative isolate flex h-[290px] items-center justify-center overflow-hidden rounded-[20px] bg-linear-to-br from-[#f9f5ed] via-[#fffdf8] to-[#eee0c6] sm:h-[365px] sm:rounded-[26px] lg:h-[390px]">
              {/* Studio Lighting */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_0%,transparent_72%)]"
              />

              {/* Scanner Frame */}

              <div className="pointer-events-none absolute inset-5 z-20 sm:inset-7">
                {/* Top Left */}

                <span className="absolute top-0 left-0 size-8 rounded-tl-[14px] border-t-[2.5px] border-l-[2.5px] border-[#b38a4e] sm:size-10" />

                {/* Top Right */}

                <span className="absolute top-0 right-0 size-8 rounded-tr-[14px] border-t-[2.5px] border-r-[2.5px] border-[#b38a4e] sm:size-10" />

                {/* Bottom Left */}

                <span className="absolute bottom-0 left-0 size-8 rounded-bl-[14px] border-b-[2.5px] border-l-[2.5px] border-[#b38a4e] sm:size-10" />

                {/* Bottom Right */}

                <span className="absolute right-0 bottom-0 size-8 rounded-br-[14px] border-r-[2.5px] border-b-[2.5px] border-[#b38a4e] sm:size-10" />

                {/* Animated Scan Line */}

                <div
                  aria-hidden="true"
                  className="verification-scan absolute inset-x-0 top-0"
                >
                  <div className="h-[2px] w-full bg-linear-to-r from-transparent via-[#bc8d42] to-transparent" />

                  <div className="absolute inset-x-[10%] bottom-0 h-12 bg-linear-to-t from-[#d9b473]/20 to-transparent" />
                </div>
              </div>

              {/* Vial Shadow */}

              <div
                aria-hidden="true"
                className="absolute bottom-[10%] left-1/2 h-5 w-[42%] -translate-x-1/2 rounded-[100%] bg-[#98713c]/15 blur-xl"
              />

              {/* Product Image */}

              <div className="relative z-10 h-[84%] w-[70%] select-none">
                <Image
                  src="/assets-d/verification-vial.png"
                  alt="Example vial showing QR code and batch verification details"
                  fill
                  sizes="(max-width: 640px) 260px, 360px"
                  draggable={false}
                  className="object-contain drop-shadow-[0_16px_18px_rgba(92,67,29,0.15)]"
                />
              </div>
            </div>

            {/* Verification Features */}

            <div className="grid grid-cols-3 items-center pt-4 pb-1.5 sm:pt-5 sm:pb-2">
              {verificationFeatures.map(({ icon: Icon, title }, index) => (
                <div
                  key={title}
                  className="group relative flex flex-col items-center justify-center gap-2 px-1 text-center"
                >
                  {/* Separator */}

                  {index !== 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-0 h-10 w-px -translate-y-1/2 bg-linear-to-b from-transparent via-[#c9aa73] to-transparent"
                    />
                  )}

                  <Icon
                    size={24}
                    strokeWidth={1.65}
                    aria-hidden="true"
                    className="text-[#936c34] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none"
                  />

                  <span className="font-heading text-[12px] leading-tight font-bold tracking-[-0.025em] text-[#493a24] sm:text-[14px]">
                    {title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer */}

          <figcaption className="mt-3 text-center font-sans text-[13px] text-[#82745e]">
            For demonstration purposes only.
          </figcaption>
        </figure>
      </div>

      {/* ==========================================
          SCANNER ANIMATION
      ========================================== */}

      <style jsx>{`
        .verification-scan {
          animation: verificationScan 4.5s ease-in-out infinite;
        }

        @keyframes verificationScan {
          0% {
            top: 0%;
            opacity: 0;
          }

          10% {
            opacity: 1;
          }

          45% {
            top: 100%;
            opacity: 1;
          }

          50% {
            top: 100%;
            opacity: 0;
          }

          55% {
            top: 100%;
            opacity: 0;
          }

          65% {
            opacity: 1;
          }

          95% {
            top: 0%;
            opacity: 1;
          }

          100% {
            top: 0%;
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .verification-scan {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

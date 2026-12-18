"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  LockKeyhole,
  Check,
} from "lucide-react";
import Image from "next/image";

const STORAGE_KEY = "ascend-researcher-verified-v1";

type ResearcherGateProps = {
  children: ReactNode;
};

type GatePhase = "checking" | "prompt" | "accepted";

export default function ResearcherGate({ children }: ResearcherGateProps) {
  const [phase, setPhase] = useState<GatePhase>("checking");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [researchConfirmed, setResearchConfirmed] = useState(false);

  const firstCheckboxRef = useRef<HTMLInputElement>(null);

  const canContinue = ageConfirmed && researchConfirmed;

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "accepted") {
        setPhase("accepted");
        return;
      }
    } catch {}

    setPhase("prompt");
  }, []);

  useEffect(() => {
    if (phase !== "prompt") return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    firstCheckboxRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [phase]);

  const acceptedNowRef = useRef(false);

  const handleContinue = () => {
    if (!canContinue) return;

    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}

    acceptedNowRef.current = true;

    setPhase("accepted");
  };

  useEffect(() => {
    if (phase !== "accepted" || !acceptedNowRef.current) return;

    acceptedNowRef.current = false;

    window.dispatchEvent(new Event("researcher-gate:accepted"));
  }, [phase]);

  if (phase === "checking") {
    return (
      <div aria-hidden="true" className="fixed inset-0 z-[99999] bg-white" />
    );
  }

  if (phase === "accepted") {
    return <>{children}</>;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="verification-title"
      aria-describedby="verification-description"
      className="fixed inset-0 z-[99999] overflow-y-auto bg-[#FCFAF6] lg:overflow-hidden"
    >
      {/* Mobile Background */}

      {/* Mobile Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden lg:hidden"
      >
        <Image
          src="/assets-d/research-gate.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 grid min-h-dvh grid-cols-1 lg:h-dvh lg:grid-cols-2">
        {/* LEFT — BRAND SHOWCASE */}
        <section
          aria-label="Pep Dept welcome"
          className="relative hidden min-h-0 overflow-hidden bg-[#F2E7D6] lg:block lg:h-full"
        >
          <Image
            src="/assets-d/research-gate.png"
            alt="Pep Dept research products"
            fill
            priority
            sizes="50vw"
            className="object-cover object-center"
          />

          {/* Bottom Gradient */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-linear-to-t from-[#F7EDDD] via-[#F7EDDD]/90 to-transparent"
          />

          {/* Bottom Content */}

          <div className="absolute inset-x-0 bottom-0 z-10 px-8 pb-8 xl:px-12 xl:pb-12">
            <h2 className="max-w-xl font-heading text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.1] font-bold tracking-[-0.045em] text-[#211D18]">
              Inspired by Science.
              <span className="block text-[#896634]">Driven by Discovery.</span>
            </h2>

            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed font-medium text-[#514638]">
              Supporting scientific exploration through quality research
              compounds.
            </p>
          </div>
        </section>

        {/* RIGHT — VERIFICATION */}
        <section className="relative isolate flex min-h-dvh flex-col px-3.5 py-6 sm:px-10 sm:py-12 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:bg-[#FCFAF6] xl:px-16">
          {/* Main Glass Container */}

          <div className="relative z-10 mx-auto my-auto w-full max-w-[510px] max-lg:overflow-hidden max-lg:rounded-[30px] max-lg:border max-lg:border-white/75 max-lg:bg-white/30 max-lg:px-5 max-lg:py-7 max-lg:shadow-[0_12px_40px_rgba(65,42,15,0.14),inset_1px_1px_2px_rgba(255,255,255,0.9),inset_-1px_-1px_2px_rgba(255,255,255,0.45)] max-lg:backdrop-blur-[5px] max-lg:backdrop-saturate-[125%] sm:max-lg:p-8">
            {/* Glass Reflection */}

            {/* Crystal Glass Reflection */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[linear-gradient(135deg,rgba(255,255,255,0.32)_0%,rgba(255,255,255,0.04)_35%,rgba(255,255,255,0.02)_65%,rgba(255,255,255,0.18)_100%)] lg:hidden"
            />

            {/* Top Light Reflection */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-[8%] h-px bg-linear-to-r from-transparent via-white to-transparent lg:hidden"
            />

            {/* Heading */}

            <h1
              id="verification-title"
              className="font-heading text-[clamp(26px,7.5vw,34px)] leading-[1.1] font-bold tracking-[-0.045em] text-[#211D18] sm:text-[40px] lg:leading-[1.08] xl:text-[44px]"
            >
              Researcher{" "}
              <span className="text-[#805B28] lg:text-[#896634]">
                Verification.
              </span>
            </h1>

            <p
              id="verification-description"
              className="mt-3 max-w-md font-sans text-[13px] leading-[1.75] font-medium text-[#514536] sm:text-[15px] lg:mt-4 lg:leading-[1.85] lg:text-[#62594D]"
            >
              Welcome to{" "}
              <strong className="font-bold text-[#211D18]">Pep Dept.</strong>{" "}
              Our products are intended exclusively for qualified researchers
              and laboratory use. Please confirm the following requirements to
              continue.
            </p>

            {/* VERIFICATION CHECKBOXES */}

            <fieldset className="mt-5 space-y-3 lg:mt-7">
              <legend className="sr-only">
                Researcher eligibility requirements
              </legend>

              {/* Age Confirmation */}

              <label
                className={`relative flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all duration-300 max-lg:shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_3px_10px_rgba(77,51,18,0.03)] sm:p-5 lg:gap-3.5 ${
                  ageConfirmed
                    ? "border-[#C6A36A] bg-linear-to-br from-[#FAF2E3]/85 to-[#E8CEA0]/80 lg:from-[#FAF2E3] lg:to-[#F4E7CF] lg:shadow-[0_3px_12px_rgba(145,105,45,0.06)]"
                    : "border-white/65 bg-white/25 hover:bg-white/40 max-lg:backdrop-blur-[3px] lg:border-[#E6DECF] lg:bg-[#FFFDF9] lg:hover:border-[#CFB17E] lg:hover:bg-[#FAF5EC]"
                }`}
              >
                <input
                  ref={firstCheckboxRef}
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(event) => setAgeConfirmed(event.target.checked)}
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#B28D50] peer-focus-visible:ring-offset-2 ${
                    ageConfirmed
                      ? "border-[#B38B4B] bg-linear-to-br from-[#EAD1A7] to-[#D9B77F] text-[#3B2A12]"
                      : "border-[#B9A88B] bg-white/65 text-transparent lg:border-[#CFC2AC] lg:bg-white"
                  }`}
                >
                  <Check size={14} strokeWidth={2.8} />
                </span>

                <span className="font-sans text-[13px] leading-[1.7] font-medium text-[#504536] lg:text-sm lg:leading-6 lg:text-[#5D5345]">
                  I confirm that I am at least{" "}
                  <strong className="font-bold text-[#211D18]">
                    21 years of age.
                  </strong>
                </span>
              </label>

              {/* Research Confirmation */}

              <label
                className={`relative flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all duration-300 max-lg:shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_3px_10px_rgba(77,51,18,0.03)] sm:p-5 lg:gap-3.5 ${
                  researchConfirmed
                    ? "border-[#C6A36A] bg-linear-to-br from-[#FAF2E3]/85 to-[#E8CEA0]/80 lg:from-[#FAF2E3] lg:to-[#F4E7CF] lg:shadow-[0_3px_12px_rgba(145,105,45,0.06)]"
                    : "border-white/65 bg-white/25 hover:bg-white/40 max-lg:backdrop-blur-[3px] lg:border-[#E6DECF] lg:bg-[#FFFDF9] lg:hover:border-[#CFB17E] lg:hover:bg-[#FAF5EC]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={researchConfirmed}
                  onChange={(event) =>
                    setResearchConfirmed(event.target.checked)
                  }
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#B28D50] peer-focus-visible:ring-offset-2 ${
                    researchConfirmed
                      ? "border-[#B38B4B] bg-linear-to-br from-[#EAD1A7] to-[#D9B77F] text-[#3B2A12]"
                      : "border-[#B9A88B] bg-white/65 text-transparent lg:border-[#CFC2AC] lg:bg-white"
                  }`}
                >
                  <Check size={14} strokeWidth={2.8} />
                </span>

                <span className="font-sans text-[13px] leading-[1.7] font-medium text-[#504536] lg:text-sm lg:leading-6 lg:text-[#5D5345]">
                  I confirm that I am a{" "}
                  <strong className="font-bold text-[#211D18]">
                    qualified researcher
                  </strong>{" "}
                  purchasing exclusively for{" "}
                  <strong className="font-bold text-[#211D18]">
                    laboratory or in-vitro research
                  </strong>
                  , not for human or veterinary use.
                </span>
              </label>
            </fieldset>

            {/* CONTINUE BUTTON */}

            <button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue}
              className="btn-primary mt-5 h-12 w-full disabled:cursor-not-allowed disabled:opacity-60 lg:mt-6 lg:h-13"
            >
              Enter Pep Dept
            </button>

            {/* RESEARCH DISCLAIMER */}

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/55 bg-white/25 p-3.5 max-lg:shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)] lg:mt-5 lg:gap-3 lg:border-[#E9E0CF] lg:bg-[#F6F1E7] lg:p-4">
              <ShieldCheck
                size={19}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-[#805B28] lg:text-[#916F3C]"
                aria-hidden="true"
              />

              <p className="font-sans text-xs leading-[1.75] font-medium text-[#514536] lg:text-[13px] lg:leading-[1.8] lg:text-[#625747]">
                All products are designated for{" "}
                <strong className="font-bold text-[#352B1D]">
                  research use only
                </strong>{" "}
                and are not intended for human consumption, veterinary use,
                diagnostic, therapeutic, or medical applications.
              </p>
            </div>

            {/* BOTTOM LINKS */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#9C7C47]/20 pt-4 lg:mt-6 lg:border-[#E6DECF] lg:pt-5">
              <a
                href="https://www.google.com/"
                className="font-sans text-[11px] font-semibold text-[#684A22] underline-offset-4 transition-colors duration-300 hover:text-[#211D18] hover:underline lg:text-xs lg:text-[#76572B]"
              >
                Not a researcher? Exit website
              </a>

              <span className="flex items-center gap-1.5 font-sans text-[10px] font-medium text-[#574B3B] lg:text-[11px] lg:text-[#716657]">
                <LockKeyhole
                  size={13}
                  strokeWidth={1.8}
                  className="text-[#896634]"
                />
                Researcher Confirmation
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

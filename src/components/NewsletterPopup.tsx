"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Mail, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const GATE_KEY = "pursuit-researcher-verified-v1";
const POPUP_KEY = "pep-dept-newsletter-dismissed";

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [notice, setNotice] = useState("");

  const timerRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /* ==========================================
     AUTOMATIC POPUP
  ========================================== */

  useEffect(() => {
    const schedulePopup = () => {
      if (timerRef.current !== null) return;

      try {
        if (sessionStorage.getItem(POPUP_KEY) === "true") return;
      } catch {}

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setIsOpen(true);
      }, 3000);
    };

    try {
      if (localStorage.getItem(GATE_KEY) === "accepted") {
        schedulePopup();
      }
    } catch {}

    window.addEventListener("researcher-gate:accepted", schedulePopup);

    return () => {
      window.removeEventListener("researcher-gate:accepted", schedulePopup);

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }

      timerRef.current = null;
    };
  }, []);

  /* ==========================================
     OPEN & CLOSE
  ========================================== */

  const closePopup = () => {
    setIsOpen(false);

    try {
      sessionStorage.setItem(POPUP_KEY, "true");
    } catch {}
  };

  const openPopup = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = null;

    setNotice("");
    setIsOpen(true);
  };

  /* ==========================================
     DIALOG & SCROLL LOCK
  ========================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  /* ==========================================
     NEWSLETTER SUBSCRIPTION
  ========================================== */

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !agreed) return;

    const recipient = process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL;

    if (!recipient) {
      setNotice("Newsletter registration is currently unavailable.");
      return;
    }

    const subject = "Pep Dept. - Newsletter Subscription";

    const body = `Email: ${email.trim()}\n\nI agree to receive product updates, research news and offers from Pep Dept.`;

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Send the prepared email to request your subscription.");
  };

  return (
    <>
      {/* Floating Newsletter Button */}

      <button
        type="button"
        onClick={openPopup}
        aria-label="Open newsletter"
        aria-haspopup="dialog"
        className="group fixed bottom-5 left-5 z-50 flex size-13 items-center justify-center overflow-hidden rounded-full border border-[#d4b480] bg-linear-to-br from-[#efdbb8] via-[#e4c38e] to-[#cea568] text-[#392911] shadow-[0_6px_20px_rgba(141,99,38,0.2)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(141,99,38,0.28)] active:scale-95 motion-reduce:transform-none sm:bottom-7 sm:left-7 sm:size-14 max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
      >
        <Mail
          size={24}
          strokeWidth={1.8}
          className="absolute transition-transform duration-500 group-hover:-translate-y-14 motion-reduce:transform-none"
        />

        <Mail
          size={24}
          strokeWidth={1.8}
          aria-hidden="true"
          className="absolute translate-y-14 transition-transform duration-500 group-hover:translate-y-0 motion-reduce:hidden"
        />
      </button>

      {/* Newsletter Dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby="newsletter-heading"
        aria-describedby="newsletter-description"
        onCancel={(event) => {
          event.preventDefault();
          closePopup();
        }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closePopup();
        }}
        className="newsletter-popup fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_24px)] max-w-[820px] overflow-y-auto rounded-[26px] border border-white/80 bg-[#fffdf8] p-0 text-text shadow-[0_30px_100px_rgba(60,43,18,0.24)] outline-none backdrop:bg-[#302719]/40 backdrop:backdrop-blur-[6px] sm:rounded-[32px]"
      >
        <div className="relative grid grid-cols-1 md:grid-cols-[43%_57%]">
          {/* Close Button */}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closePopup}
            aria-label="Close newsletter"
            className="group absolute top-3 right-3 z-30 flex size-9 items-center justify-center rounded-full border border-[#e8dece] bg-white/80 text-[#403629] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#d4b582] hover:bg-[#f1e3ca] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#a48250] sm:top-4 sm:right-4 sm:size-10"
          >
            <X
              size={19}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:rotate-90 motion-reduce:transform-none"
            />
          </button>

          {/* ==========================================
              PRODUCT SHOWCASE
          ========================================== */}

          <div className="relative isolate flex h-[185px] items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#f8f1e4_0%,#efdfc3_45%,#dfc18d_100%)] sm:h-[220px] md:h-auto md:min-h-[440px]">
            {/* Soft Studio Light */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_45%_45%,rgba(255,255,255,0.8),transparent_72%)]"
            />

            {/* Product Composition */}

            <div className="relative h-full w-full select-none md:absolute md:inset-0">
              <Image
                src="/assets-d/hero.png"
                alt="Pep Dept. research peptide collection"
                fill
                sizes="(max-width: 767px) 100vw, 360px"
                draggable={false}
                className="pointer-events-none object-contain object-center"
              />
            </div>

            {/* Mobile Bottom Blend */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[#fffdf8] to-transparent md:hidden"
            />

            {/* Desktop Edge Blend */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-linear-to-l from-[#fffdf8]/40 to-transparent md:block"
            />
          </div>

          {/* ==========================================
              NEWSLETTER CONTENT
          ========================================== */}

          <div className="flex min-w-0 flex-col justify-center px-5 pt-3 pb-6 text-center sm:px-9 sm:pb-8 md:px-9 md:py-10 md:text-left lg:px-10 lg:py-12">
            {/* Brand Logo */}

            <div className="mb-5 flex justify-center md:mb-7 md:justify-start">
              <Image
                src="/assets-d/pep-dept.png"
                alt="Pep Dept."
                width={140}
                height={48}
                className="h-auto w-[105px] object-contain sm:w-[120px]"
              />
            </div>

            {/* Heading */}

            <h2
              id="newsletter-heading"
              className="font-heading text-[34px] leading-[1.08] font-extrabold tracking-[-0.055em] text-[#29251f] sm:text-[42px] lg:text-[46px]"
            >
              Stay in
              <br />
              <span className="bg-linear-to-r from-[#85602d] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
                the Loop.
              </span>
            </h2>

            {/* Description */}

            <p
              id="newsletter-description"
              className="mx-auto mt-3 max-w-[340px] font-sans text-[15px] leading-[1.6] tracking-[-0.01em] text-[#746b5e] sm:text-[16px] md:mx-0"
            >
              Be the first to hear about new arrivals, restocks and exclusive
              Pep Dept. offers.
            </p>

            {/* Subscription Form */}

            <form onSubmit={handleSubscribe} className="mt-5">
              {/* Email Input */}

              <div className="group relative">
                <Mail
                  size={20}
                  strokeWidth={1.7}
                  className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-[#a48250] transition-colors duration-300 group-focus-within:text-[#765324]"
                />

                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>

                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setNotice("");
                  }}
                  placeholder="Your email address"
                  className="h-[52px] w-full rounded-full border border-[#e4d8c4] bg-[#f8f4ec] pr-5 pl-13 font-sans text-base font-medium text-[#30291f] outline-none transition-all duration-300 placeholder:font-normal placeholder:text-[#8b8172] focus:border-[#c6a36b] focus:bg-white focus:ring-[3px] focus:ring-[#dfc89d]/20"
                />
              </div>

              {/* Consent */}

              <div className="mt-4 flex items-start gap-2.5 px-1 text-left">
                <input
                  id="newsletter-consent"
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#a78046]"
                />

                <label
                  htmlFor="newsletter-consent"
                  className="cursor-pointer font-sans text-[13px] leading-[1.55] text-[#746b5e]"
                >
                  I agree to receive email updates and offers. Unsubscribe
                  anytime. See our{" "}
                  <Link
                    href="/privacy-policy"
                    onClick={closePopup}
                    className="font-semibold text-[#89642e] underline decoration-[#cfb17e] underline-offset-2 transition-colors hover:text-[#49371f]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {/* Subscribe Button */}

              <button
                type="submit"
                disabled={!agreed || !email.trim()}
                className="btn-primary mt-5 w-full"
              >
                Join the Newsletter
                <ArrowUpRight size={20} strokeWidth={2} />
              </button>

              {/* Subscription Notice */}

              {notice && (
                <p
                  role="status"
                  className="mt-3 text-center font-sans text-[13px] leading-relaxed font-medium text-[#80602f]"
                >
                  {notice}
                </p>
              )}
            </form>
          </div>
        </div>
      </dialog>

      {/* Popup Animation */}

      <style jsx>{`
        .newsletter-popup[open] {
          animation: newsletterEntrance 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .newsletter-popup[open]::backdrop {
          animation: newsletterBackdrop 0.35s ease-out both;
        }

        @keyframes newsletterEntrance {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.95);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes newsletterBackdrop {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .newsletter-popup[open],
          .newsletter-popup[open]::backdrop {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

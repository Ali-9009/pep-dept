import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "COA", href: "/coa" },
      { label: "Partner Program", href: "/partner-program" },
      { label: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Refund and Returns", href: "/refund-returns" },
    ],
  },
];

function PaymentMethods() {
  const paymentClass =
    "flex h-10 w-[66px] items-center justify-center rounded-lg border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:h-11 sm:w-[74px]";

  return (
    <ul
      aria-label="Accepted payment methods"
      className="grid w-full grid-cols-5 items-center gap-1.5 max-sm:[&>li]:w-full! max-sm:[&>li]:min-w-0! max-sm:[&>li]:px-0! max-sm:[&>li>span]:shrink-0 max-sm:[&>li>span]:scale-85 sm:flex sm:w-auto sm:flex-wrap sm:gap-3"
    >
      {/* American Express */}
      <li className={paymentClass} aria-label="American Express">
        <span className="flex h-7 w-12 flex-col items-center justify-center rounded-xs bg-[#006FCF] font-[Arial] text-[7px] leading-[1.1] font-extrabold tracking-tight text-white">
          AMERICAN
          <br />
          EXPRESS
        </span>
      </li>

      {/* Visa */}
      <li className={paymentClass} aria-label="Visa">
        <span className="font-[Arial] text-[22px] font-black tracking-[-1.5px] text-[#1434CB] italic">
          VISA
        </span>
      </li>

      {/* Mastercard */}
      <li className={paymentClass} aria-label="Mastercard">
        <span className="flex flex-col items-center gap-0.5">
          <span className="relative block h-5 w-[34px]">
            <span className="absolute top-0 left-0 size-5 rounded-full bg-[#EB001B]" />
            <span className="absolute top-0 right-0 size-5 rounded-full bg-[#F79E1B] mix-blend-multiply" />
          </span>

          <span className="font-[Arial] text-[7px] leading-none font-semibold text-[#252525]">
            mastercard
          </span>
        </span>
      </li>

      {/* Venmo */}
      <li className={paymentClass} aria-label="Venmo">
        <span className="flex items-center gap-0.5 font-[Arial] font-extrabold italic text-[#008CFF]">
          <span className="text-xl leading-none">V</span>
          <span className="text-[11px]">venmo</span>
        </span>
      </li>

      {/* Zelle */}
      <li className={paymentClass} aria-label="Zelle">
        <span className="font-[Arial] text-[23px] font-extrabold tracking-[-1.8px] text-[#6D1ED4]">
          Zelle
        </span>
      </li>
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="relative w-full px-4 pt-6 pb-5 sm:px-6 sm:pb-7 lg:px-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[linear-gradient(125deg,#302b25_0%,#211e1a_45%,#181715_100%)] text-white shadow-[0_18px_60px_rgba(48,36,17,0.12)] sm:rounded-[36px] lg:rounded-[44px]">
        {/* Main Footer */}

        <div className="relative z-10 px-5 pt-9 sm:px-9 sm:pt-12 lg:px-14 lg:pt-14">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 pb-9 sm:gap-10 lg:grid-cols-[1.4fr_0.85fr_0.85fr_0.9fr] lg:gap-12 lg:pb-12">
            {/* Brand Column */}

            <div className="col-span-2 lg:col-span-1">
              <Link
                href="/"
                aria-label="Pep Dept. homepage"
                className="inline-flex items-center transition-opacity duration-300 hover:opacity-80"
              >
                <Image
                  src="/assets-d/pep-dept.png"
                  alt="Pep Dept."
                  width={200}
                  height={64}
                  className="h-auto w-[145px] brightness-0 invert sm:w-[165px]"
                />
              </Link>

              <p className="mt-5 max-w-[290px] font-sans text-sm leading-[1.7] tracking-[-0.01em] text-[#ddd8cf] md:text-lg">
                Research peptides with a focus on quality, transparency and
                precision in every detail.
              </p>
            </div>

            {/* Navigation Columns */}

            {footerLinks.map((column) => (
              <nav
                key={column.title}
                aria-label={`${column.title} footer links`}
                className="min-w-0"
              >
                <h3 className="font-heading text-[17px] font-bold tracking-[-0.025em] text-[#f8f3e9] sm:text-[19px]">
                  {column.title}
                </h3>

                <span
                  aria-hidden="true"
                  className="mt-3 mb-5 block h-[2px] w-9 rounded-full bg-linear-to-r from-[#dfbd86] to-[#dfbd86]/10"
                />

                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#e7e3dc] transition-all duration-300 hover:translate-x-1 hover:text-[#e7c997] motion-reduce:transform-none md:text-lg"
                      >
                        {link.label ?? ("name" in link ? link.name : undefined)}

                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          strokeWidth={1.8}
                          className="-translate-x-1 text-[#e7c997] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Research Disclaimer */}

          <section
            aria-labelledby="footer-fda-title"
            className="relative overflow-hidden rounded-[20px] border border-[#dfc89d]/15 bg-linear-to-r from-[#dfc89d]/8 via-white/4 to-white/3 p-4 sm:rounded-[24px] sm:p-6"
          >
            <div className="flex items-start gap-3.5 sm:gap-5">
              {/* Disclaimer Icon */}

              <span className="flex size-10 shrink-0 items-center justify-center rounded-[13px] border border-[#dfc89d]/20 bg-[#dfc89d]/10 text-[#e2c18b] sm:size-12 sm:rounded-[15px]">
                <ShieldAlert size={23} strokeWidth={1.6} aria-hidden="true" />
              </span>

              {/* Disclaimer Content */}

              <div className="min-w-0">
                <h3
                  id="footer-fda-title"
                  className="font-heading text-[16px] font-bold tracking-[-0.025em] text-[#f5e7ce] sm:text-[18px]"
                >
                  FDA Disclaimer
                </h3>

                <p className="mt-2 font-sans text-sm leading-[1.75] text-[#f1f1ef] sm:text-md">
                  These products and statements have not been evaluated or
                  approved by the United States Food and Drug Administration.
                  Products are intended exclusively for laboratory and in-vitro
                  research, not for human or animal consumption. They are not
                  intended to diagnose, treat, cure, mitigate, or prevent any
                  disease or health condition.
                </p>
              </div>
            </div>
          </section>

          {/* Payment Methods */}

          <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:py-9 sm:text-left">
            <div>
              <h3 className="font-heading text-[17px] font-bold tracking-[-0.025em] text-[#f8f3e9] sm:text-[18px]">
                Payment Methods
              </h3>

              <p className="mt-1.5 font-sans text-[14px] text-[#bdb5a8]">
                Available payment options are displayed at checkout.
              </p>
            </div>

            <PaymentMethods />
          </div>

          {/* Divider */}

          <div className="h-px w-full bg-linear-to-r from-[#dfc89d]/10 via-[#dfc89d]/30 to-[#dfc89d]/10" />

          {/* Copyright */}

          <div className="flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
            <p className="font-sans text-[13px] text-[#bdb5a8] sm:text-[14px]">
              © {new Date().getFullYear()} Pep Dept. All rights reserved.
            </p>

            <p className="flex items-center gap-2.5 font-sans text-[13px] font-medium text-[#dfc89d] sm:text-[14px]">
              <span className="size-1.5 rounded-full bg-[#dfbd86]" />
              Precision in Every Detail.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, useId } from "react";
import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "What are your peptides intended for?",
    answer:
      "Our peptides are intended exclusively for laboratory research, analytical studies, and scientific exploration. They are not intended for human or animal consumption.",
  },
  {
    question: "How do I store my research compounds?",
    answer:
      "Keep your compounds protected from heat, light, and moisture. Refer to the individual product documentation for specific storage and handling requirements.",
  },
  {
    question: "When will my order arrive?",
    answer:
      "Delivery times vary depending on your location and selected shipping service. Tracking information is provided when available.",
  },
  {
    question: "Can I request a return or refund?",
    answer: (
      <>
        Due to the specialized nature of research compounds, returns are
        restricted once an order has been dispatched. If you experience an order
        or quality issue, please{" "}
        <Link
          href="/contact"
          className="font-semibold text-[#89642e] underline decoration-[#d5b681] underline-offset-2 transition-colors hover:text-[#49371f]"
        >
          contact our team
        </Link>{" "}
        with your order and batch details for assistance.
      </>
    ),
  },
  {
    question: "What are the restrictions on product use?",
    answer:
      "Pep Dept. compounds are supplied strictly for laboratory research. Customers are responsible for appropriate handling, storage, and use in accordance with applicable regulations.",
  },
];

/* ==========================================
   FAQ ITEM
========================================== */

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;

  return (
    <article
      className={`group relative overflow-hidden rounded-[18px] border transition-all duration-500 sm:rounded-[22px] ${
        isOpen
          ? "border-[#dfc79d] bg-linear-to-br from-[#fffefa] via-[#faf4e9] to-[#f4e7cf] shadow-[0_6px_22px_rgba(137,100,42,0.07)]"
          : "border-[#eae3d7] bg-[#fffefa] hover:border-[#d8bd8e] hover:bg-[#fcf8f1]"
      }`}
    >
      {/* Question */}

      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#b28d53] sm:px-6 sm:py-5"
        >
          <span
            className={`min-w-0 flex-1 font-heading text-[16px] leading-[1.4] font-bold tracking-[-0.03em] transition-colors duration-300 sm:text-[19px] ${
              isOpen
                ? "text-[#805b28]"
                : "text-[#30291f] group-hover:text-[#89642e]"
            }`}
          >
            {faq.question}
          </span>

          {/* Animated Toggle */}

          <span
            aria-hidden="true"
            className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 sm:size-10 ${
              isOpen
                ? "bg-linear-to-br from-[#ead1a5] to-[#d2aa6c] text-[#3b2a12] shadow-[0_3px_10px_rgba(153,108,42,0.12)]"
                : "bg-[#f5eee1] text-[#8b6935] group-hover:bg-[#ecdbbc]"
            }`}
          >
            <Plus
              size={20}
              strokeWidth={1.8}
              className={`transition-transform duration-500 ease-out motion-reduce:transition-none ${
                isOpen ? "rotate-45" : "rotate-0"
              }`}
            />
          </span>
        </button>
      </h3>

      {/* Animated Answer */}

      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-4 pb-5 sm:px-6 sm:pb-6">
            <p className="max-w-[740px] font-sans text-[15px] leading-[1.7] tracking-[-0.01em] text-[#706655] sm:text-base">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   FAQ SECTION
========================================== */

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="relative w-full overflow-hidden bg-linear-to-b from-[#fcf9f3] via-[#f8f1e4] to-[#fffdf9] px-4 py-12 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-[900px]">
        {/* Section Heading */}

        <header
          data-aos="fade-up"
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-10"
        >
          <h2
            id="faq-heading"
            className="section-heading tracking-[-0.055em] text-text"
          >
            Common{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
              Questions.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed tracking-[-0.015em] text-[#746b5e] md:text-xl">
            Find answers about our products, shipping and policies.
          </p>
        </header>

        {/* FAQ Accordion */}

        <div className="flex flex-col gap-3 sm:gap-3.5">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              data-aos="fade-up"
              data-aos-delay={index * 60}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            </div>
          ))}
        </div>

        {/* Contact Support */}

        <div
          data-aos="fade-up"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center sm:mt-10"
        >
          <span className="font-sans text-[15px] font-medium text-[#746b5e] sm:text-base">
            Still have questions?
          </span>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-1 font-heading text-[15px] font-bold tracking-[-0.025em] text-[#89642e] transition-colors duration-300 hover:text-[#563b14] sm:text-base"
          >
            Contact Our Team
            <ArrowUpRight
              size={18}
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

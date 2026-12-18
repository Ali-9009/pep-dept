import Link from "next/link";
import {
  Plus,
  FlaskConical,
  PackageCheck,
  FileCheck2,
  ArrowUpRight,
} from "lucide-react";

import PageHero from "@/components/PageHero";

/* ==========================================
   METADATA
========================================== */

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about Pep Dept. research compounds, laboratory documentation, shipping, and order support.",
};

/* ==========================================
   FAQ GROUPS
========================================== */

const groups = [
  {
    id: "research",
    title: "Research Compounds",
    icon: FlaskConical,
    items: [
      {
        question: "What are research peptides used for?",
        answer:
          "Research peptides are short chains of amino acids studied in laboratory and analytical environments. Our compounds are supplied exclusively for scientific research.",
      },
      {
        question: "Are your compounds suitable for personal use?",
        answer:
          "No. Pep Dept. products are intended strictly for laboratory research and are not suitable for human or animal consumption.",
      },
      {
        question: "How should I store my compounds?",
        answer:
          "Storage conditions depend on the individual compound. Consult the relevant product documentation and follow established laboratory handling procedures.",
      },
      {
        question: "Do you offer administration guidance?",
        answer:
          "We do not provide dosing or administration instructions. Our products and support are strictly limited to laboratory research applications.",
      },
    ],
  },
  {
    id: "orders",
    title: "Orders & Delivery",
    icon: PackageCheck,
    items: [
      {
        question: "Are quantity discounts available?",
        answer:
          "Any available quantity discounts and promotional pricing are displayed directly on the relevant product page.",
      },
      {
        question: "How much does shipping cost?",
        answer:
          "Shipping costs and available delivery services are calculated at checkout based on your order and destination.",
      },
      {
        question: "Can I update my cart before checkout?",
        answer:
          "Yes. You can change product quantities or remove items from your cart before completing your purchase.",
      },
      {
        question: "How can I track or get help with my order?",
        answer:
          "Use the tracking information provided with your shipment or contact our support team with your order reference for further assistance.",
      },
    ],
  },
  {
    id: "documentation",
    title: "Testing & Certificates",
    icon: FileCheck2,
    items: [
      {
        question: "Where can I access laboratory reports?",
        answer:
          "Explore our COA library to find available Certificates of Analysis and supporting documentation for individual research compounds.",
      },
      {
        question: "What does a Certificate of Analysis contain?",
        answer:
          "A COA may include batch identification, analytical methods, purity measurements, and other relevant laboratory findings.",
      },
      {
        question: "Can I request a specific batch report?",
        answer:
          "Contact our team with the product name and batch number to inquire about the available laboratory documentation.",
      },
    ],
  },
];

/* ==========================================
   FAQ ACCORDION
========================================== */

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group/faq border-b border-[#EBE5DA] transition-colors duration-300 last:border-b-0 open:bg-[#FCF8F0] hover:bg-[#FCF9F3]">
      {/* Question */}

      <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left marker:content-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#A48250] sm:min-h-[76px] sm:px-7 sm:py-5 [&::-webkit-details-marker]:hidden">
        <span className="font-heading text-[15px] leading-[1.5] font-semibold tracking-[-0.025em] text-[#29251F] transition-colors duration-300 group-open/faq:text-[#896531] sm:text-[17px] lg:text-[18px]">
          {question}
        </span>

        {/* Expand Icon */}

        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#E9DFCE] bg-[#F8F4EC] text-[#896531] transition-all duration-300 group-hover/faq:border-[#D9B77F] group-open/faq:border-[#D9B77F] group-open/faq:bg-linear-to-br group-open/faq:from-[#EAD1A7] group-open/faq:to-[#D9B77F] group-open/faq:text-[#3B2A12] sm:size-9"
        >
          <Plus
            size={18}
            strokeWidth={1.8}
            className="transition-transform duration-300 ease-out group-open/faq:rotate-45 motion-reduce:transition-none"
          />
        </span>
      </summary>

      {/* Answer */}

      <div className="px-5 pb-6 sm:px-7 sm:pr-20">
        <p className="max-w-3xl font-sans text-[14px] leading-[1.85] font-medium tracking-[-0.01em] text-[#6B6050] sm:text-[16px]">
          {answer}
        </p>
      </div>
    </details>
  );
}

/* ==========================================
   FAQ PAGE
========================================== */

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white">
      {/* Page Hero */}

      <PageHero
        title="Frequently Asked"
        highlight="Questions."
        description="Find answers about our products, shipping, and research policies."
        variant="faq"
      />

      {/* ==========================================
          FAQ SECTION
      ========================================== */}

      <section
        aria-label="Frequently asked questions"
        className="px-4 py-8 sm:px-6 lg:px-8 md:py-12"
      >
        <div className="mx-auto max-w-5xl">
          {/* ==========================================
              CATEGORY NAVIGATION
          ========================================== */}

          <nav
            aria-label="FAQ topics"
            className="mb-9 flex w-full min-w-0 justify-center sm:mb-12"
          >
            <div className="w-full max-w-full rounded-full border border-[#E9DFCE] bg-[#F7F3EB] p-1 sm:w-fit sm:p-1.5">
              <div className="faq-topics relative isolate grid w-full grid-cols-3 sm:w-max">
                {/* Sliding Background */}

                <span
                  aria-hidden="true"
                  className="faq-slider pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 rounded-full border border-[#E9DFCE] bg-white shadow-[0_2px_8px_rgba(137,100,42,0.10)]"
                />

                {/* Navigation Items */}

                {groups.map(({ id, title, icon: Icon }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="faq-topic group/topic relative inline-flex h-10 min-w-0 items-center justify-center gap-2 rounded-full px-1 font-sans text-[12px] font-semibold whitespace-nowrap text-[#675A46] transition-colors duration-300 hover:text-[#352B1D] focus-visible:outline-2 focus-visible:outline-[#A48250] sm:h-11 sm:px-5 sm:text-[14px]"
                  >
                    <Icon
                      size={17}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="hidden shrink-0 text-[#A48250] transition-all duration-300 group-hover/topic:scale-110 group-hover/topic:text-[#896531] sm:block"
                    />

                    {/* Mobile Label */}

                    <span className="sm:hidden">
                      {id === "research"
                        ? "Research"
                        : id === "orders"
                          ? "Orders"
                          : "Certificates"}
                    </span>

                    {/* Desktop Label */}

                    <span className="hidden sm:block">{title}</span>
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* ==========================================
              FAQ CATEGORIES
          ========================================== */}

          <div className="space-y-9 sm:space-y-12">
            {groups.map(({ id, title, icon: Icon, items }) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="scroll-mt-[calc(var(--header-offset,96px)+24px)]"
              >
                {/* Category Heading */}

                <header className="mb-4 flex items-center gap-3 sm:mb-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-[#E5D1AC] bg-linear-to-br from-[#FBF3E5] to-[#EAD1A7] text-[#896531] sm:size-12">
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <h2
                    id={`${id}-heading`}
                    className="font-heading text-[22px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[28px]"
                  >
                    {title}
                  </h2>
                </header>

                {/* Accordion Container */}

                <div className="overflow-hidden rounded-[22px] border border-[#E7DCC8] bg-white shadow-[0_5px_20px_rgba(112,80,30,0.035)] sm:rounded-[26px]">
                  {items.map((item) => (
                    <FAQItem
                      key={item.question}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* ==========================================
              CONTACT SUPPORT
          ========================================== */}

          <div className="mt-12 border-t border-[#E9DFCE] pt-10 text-center sm:mt-14 sm:pt-12">
            <h2 className="font-heading text-[28px] leading-tight font-bold tracking-[-0.05em] text-[#211D18] sm:text-[36px]">
              Still Have{" "}
              <span className="bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text text-transparent">
                Questions?
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-md font-sans text-[14px] leading-relaxed font-medium text-[#746B5E] sm:text-[16px]">
              Our team is here to help with your inquiries.
            </p>

            <Link href="/contact" className="btn-primary mt-6 min-w-[170px]">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

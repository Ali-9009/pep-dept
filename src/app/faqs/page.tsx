import Link from "next/link";
import {
  Plus,
  FlaskConical,
  PackageCheck,
  FileCheck2,
  MessageCircle,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about Pursuit Biolabs research compounds, laboratory documentation, shipping, and order support.",
};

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
          "No. Pursuit Biolabs products are intended strictly for laboratory research and are not suitable for human or animal consumption.",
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

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group/faq relative overflow-hidden border-b border-border transition-colors duration-300 hover:bg-accent-light/50 open:bg-accent-light">
      {/* Active Accent */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-0.5 origin-center scale-y-0 bg-primary transition-transform duration-300 group-open/faq:scale-y-100"
      />

      <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-left marker:content-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-6 [&::-webkit-details-marker]:hidden">
        {/* Question */}
        <span className="font-heading text-[15px] font-semibold leading-snug text-secondary transition-colors duration-300 group-open/faq:text-primary sm:text-lg">
          {question}
        </span>

        {/* Expand Icon */}
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/10 bg-white text-primary transition-all duration-300 group-open/faq:border-primary group-open/faq:bg-primary group-open/faq:text-white sm:size-9"
        >
          <Plus
            size={18}
            strokeWidth={1.7}
            className="transition-transform duration-300 group-open/faq:rotate-45 motion-reduce:transition-none"
          />
        </span>
      </summary>

      {/* Answer */}
      <div className="px-4 pb-5 sm:px-6 sm:pr-16">
        <p className="max-w-2xl font-sans text-sm leading-[1.85] text-muted">
          {answer}
        </p>
      </div>
    </details>
  );
}

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        breadcrumb="FAQs"
        title="Here to"
        highlight="Help."
        description="Find clear answers to your research, ordering, and documentation questions."
      />

      <section
        aria-label="Frequently asked questions"
        className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
          {/* Category Navigation */}
          <aside className="min-w-0 lg:sticky lg:top-[calc(var(--header-offset,96px)+20px)]">
            <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Explore Topics
            </p>

            <nav
              aria-label="FAQ topics"
              className="flex flex-col gap-2 sm:grid sm:grid-cols-3 lg:flex"
            >
              {groups.map(({ id, title, icon: Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="group flex min-w-0 items-center gap-3 rounded-xl border border-primary/10 bg-accent-light/60 p-3 transition-all duration-300 hover:border-primary/25 hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-white text-primary">
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>

                  <span className="min-w-0 flex-1 font-sans text-sm font-semibold text-secondary transition-colors group-hover:text-primary">
                    {title}
                  </span>

                  <ChevronRight
                    size={16}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-primary/50 transition-transform duration-300 group-hover:translate-x-0.5 sm:hidden lg:block"
                  />
                </a>
              ))}
            </nav>
          </aside>

          {/* FAQ Content */}
          <div className="min-w-0 space-y-10 sm:space-y-12">
            {groups.map(({ id, title, icon: Icon, items }, index) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="scroll-mt-[calc(var(--header-offset,96px)+24px)]"
              >
                {/* Category Heading */}
                <header className="mb-5 flex items-center gap-3 sm:gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-linear-to-br from-accent-light to-accent text-primary">
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <h2
                    id={`${id}-heading`}
                    className="font-heading text-xl font-bold tracking-tight text-secondary sm:text-2xl"
                  >
                    {title}
                  </h2>
                </header>

                {/* Questions */}
                <div className="overflow-hidden rounded-2xl border border-border bg-white [&>details:last-child]:border-b-0">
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

            {/* Support Panel */}
            <div className="relative isolate overflow-hidden rounded-2xl border border-primary/15 bg-linear-to-br from-accent-light via-white to-accent p-5 sm:p-7">
              {/* Background Grid */}
              <div
                aria-hidden="true"
                className="hero-background-grid pointer-events-none absolute inset-0 -z-10"
              />

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-white text-primary">
                    <MessageCircle size={26} strokeWidth={1.6} />
                  </span>

                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-secondary sm:text-2xl">
                      Still Have Questions?
                    </h3>

                    <p className="mt-1.5 font-sans text-sm text-muted">
                      We're here to help with your inquiries.
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="btn-primary group self-start sm:self-auto"
                >
                  Contact Us
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

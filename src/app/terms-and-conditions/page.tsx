import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Explore the terms governing research compounds, purchases, customer responsibilities, and website services at Pursuit Biolabs.",
};

const sections = [
  {
    title: "Overview",
    paragraphs: [
      "Welcome to Pursuit Biolabs. These Terms & Conditions outline the rules governing access to our website, purchases of research compounds, and use of our services.",
      "By browsing our website or completing a purchase, you agree to the terms outlined below. Please review them carefully before placing an order.",
    ],
  },
  {
    title: "Intended Research Use",
    paragraphs: [
      "All compounds supplied by Pursuit Biolabs are intended exclusively for scientific, analytical, and laboratory research applications.",
      "Our products are not intended for human or animal consumption, clinical use, medical treatment, diagnostic procedures, or therapeutic applications.",
      "Customers are responsible for appropriate product handling, storage, and use within qualified research environments.",
    ],
  },
  {
    title: "Eligibility & Responsibilities",
    paragraphs: [
      "By purchasing from Pursuit Biolabs, you confirm that you are at least 21 years of age and are acquiring products exclusively for legitimate scientific research.",
    ],
    items: [
      "Provide accurate account, billing, and shipping information.",
      "Follow established laboratory safety and handling protocols.",
      "Comply with all applicable laws and regulations.",
      "Refrain from personal, clinical, or unauthorized product use.",
    ],
  },
  {
    title: "Product Information & Certificates",
    paragraphs: [
      "Pursuit Biolabs strives to maintain accurate product descriptions, specifications, imagery, and available analytical documentation.",
      "Certificates of Analysis and supporting laboratory reports may differ between products and batches. Customers should consult the relevant documentation before conducting research.",
      "Information provided on our website is for research-related purposes and does not constitute medical, pharmaceutical, or therapeutic advice.",
    ],
  },
  {
    title: "Order Placement & Acceptance",
    paragraphs: [
      "All purchases are subject to product availability and acceptance by Pursuit Biolabs. An order confirmation does not guarantee final acceptance or fulfillment.",
      "We reserve the right to decline or cancel orders involving pricing errors, suspected unauthorized activity, inventory limitations, or violations of these terms, subject to applicable law.",
    ],
  },
  {
    title: "Pricing & Payment",
    paragraphs: [
      "Unless otherwise specified, all prices are displayed in United States Dollars (USD).",
      "Applicable taxes, shipping fees, and discounts are presented during checkout. Customers should verify their order total before completing payment.",
      "Pricing, promotional offers, and quantity discounts may be updated without prior notice for future purchases.",
    ],
  },
  {
    title: "Shipping & Fulfillment",
    paragraphs: [
      "Orders are prepared and dispatched in accordance with our Shipping Policy. Delivery estimates are approximate and cannot be guaranteed.",
      "Customers are responsible for providing complete and accurate delivery information.",
      "Shipping delays may arise from carrier operations, weather conditions, public holidays, or circumstances beyond our reasonable control.",
    ],
  },
  {
    title: "Refunds, Returns & Replacements",
    paragraphs: [
      "Refunds, cancellations, and replacement requests are governed by our published Refund & Reship Policy and applicable consumer protection requirements.",
      "Due to the specialized nature of research compounds, return restrictions may apply to preserve product integrity, storage standards, and laboratory safety.",
      "Please contact our support team promptly if your shipment arrives damaged, incorrect, or incomplete.",
    ],
  },
  {
    title: "Account Protection",
    paragraphs: [
      "Customers are responsible for safeguarding their login credentials and maintaining the confidentiality of their account information.",
      "Any suspected unauthorized access or unusual account activity should be reported to our support team promptly.",
    ],
  },
  {
    title: "Intellectual Property Rights",
    paragraphs: [
      "The Pursuit Biolabs website, including its branding, logos, product imagery, graphics, and written content, contains materials owned by or licensed to Pursuit Biolabs and protected by applicable intellectual property laws.",
      "Unauthorized copying, reproduction, modification, distribution, or commercial exploitation of protected materials is prohibited unless permitted by the relevant rights holder or applicable law.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Pursuit Biolabs is not liable for losses arising from improper handling, incorrect storage, unauthorized applications, or misuse of research compounds.",
      "Experimental outcomes depend on research methodology, laboratory conditions, and individual procedures. We do not guarantee specific scientific or experimental results.",
      "Nothing in these terms restricts or excludes liability where such restrictions or exclusions are prohibited by law.",
    ],
  },
  {
    title: "Privacy & Data Protection",
    paragraphs: [
      "Personal information submitted through our website is handled in accordance with our Privacy Policy.",
      "Please refer to our Privacy Policy for details regarding information collection, processing, retention, and available privacy choices.",
    ],
  },
  {
    title: "Updates to These Terms",
    paragraphs: [
      "Pursuit Biolabs reserves the right to revise these Terms & Conditions to reflect changes in business practices, website functionality, or applicable legal requirements.",
      "Revised terms will be published on this page with an updated effective date and will apply in accordance with applicable law.",
    ],
  },
  {
    title: "Contact & Assistance",
    paragraphs: [
      "For questions regarding these Terms & Conditions, please reach out to the Pursuit Biolabs support team through our Contact page.",
      "Our team can assist with product inquiries, order-related concerns, and requests for clarification regarding our policies.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}

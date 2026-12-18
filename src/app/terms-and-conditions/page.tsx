import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the Pep Dept. Terms & Conditions covering research-use requirements, customer responsibilities, product purchases, shipping, and website services.",
};

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "Welcome to Pep Dept. These Terms & Conditions govern your access to our website, use of our services, and purchase of research peptides and laboratory compounds.",
      "By accessing our website, creating an account, or placing an order, you acknowledge that you have read and agree to these Terms & Conditions.",
      "Please review these terms carefully before using our website or completing a purchase.",
    ],
  },
  {
    title: "Research Use Only",
    paragraphs: [
      "All products supplied by Pep Dept. are intended exclusively for legitimate scientific, analytical, and laboratory research applications.",
      "Our research compounds are not intended for human or animal consumption, personal use, clinical administration, medical treatment, diagnostic procedures, or therapeutic applications.",
      "Customers are responsible for ensuring that all purchased materials are handled, stored, and used appropriately within qualified research environments.",
    ],
    items: [
      "Products are designated exclusively for scientific and laboratory research.",
      "Products are not intended for human or veterinary use.",
      "Products are not intended to diagnose, treat, cure, or prevent any disease.",
      "Products must be handled in accordance with appropriate laboratory safety procedures.",
    ],
  },
  {
    title: "Eligibility & Customer Responsibilities",
    paragraphs: [
      "By purchasing products from Pep Dept., you confirm that you are at least 21 years of age and are acquiring research compounds exclusively for legitimate scientific research.",
      "You are responsible for ensuring that your purchase, possession, storage, and use of research materials comply with all applicable laws and regulations.",
      "As a customer, you agree to the following responsibilities:",
    ],
    items: [
      "Provide accurate and complete account, billing, and shipping information.",
      "Purchase research compounds exclusively for authorized scientific purposes.",
      "Follow appropriate laboratory safety, handling, and storage protocols.",
      "Comply with applicable local, state, and federal laws and regulations.",
      "Refrain from personal, clinical, therapeutic, or unauthorized product use.",
    ],
  },
  {
    title: "Product Information & Documentation",
    paragraphs: [
      "Pep Dept. strives to provide accurate product descriptions, specifications, imagery, and supporting analytical documentation throughout our website.",
      "Certificates of Analysis (COAs), laboratory reports, and other supporting documentation may vary between products and individual production batches.",
      "Customers should review the relevant product specifications and available batch-specific documentation before conducting research.",
      "Information presented on our website is provided for research-related purposes and does not constitute medical, pharmaceutical, diagnostic, or therapeutic advice.",
    ],
  },
  {
    title: "Orders & Acceptance",
    paragraphs: [
      "All orders placed through Pep Dept. are subject to product availability, payment confirmation, and order acceptance.",
      "Receiving an automated order confirmation acknowledges that your order has been received. It does not guarantee final acceptance or fulfillment.",
      "Subject to applicable law, Pep Dept. reserves the right to decline or cancel orders in circumstances including:",
    ],
    items: [
      "Product availability or inventory limitations.",
      "Incorrect pricing or product information.",
      "Suspected fraudulent or unauthorized transactions.",
      "Incomplete or inaccurate customer information that prevents fulfillment.",
      "Failure to comply with these Terms & Conditions or research-use requirements.",
    ],
  },
  {
    title: "Pricing & Payment",
    paragraphs: [
      "Unless otherwise specified, all product prices displayed on the Pep Dept. website are listed in United States Dollars (USD).",
      "Applicable shipping charges, taxes, promotional discounts, and other relevant adjustments are presented during checkout.",
      "Customers are responsible for reviewing their order details and confirming the final purchase amount before submitting payment.",
      "Pep Dept. may update product pricing, promotional offers, and quantity discounts for future purchases without prior notice.",
    ],
  },
  {
    title: "Shipping & Order Fulfillment",
    paragraphs: [
      "Orders are prepared and dispatched in accordance with our published Shipping Policy. Processing and delivery estimates are approximate and may vary depending on product availability, destination, and carrier operations.",
      "Customers are responsible for providing complete and accurate shipping information at the time of checkout.",
      "Delivery delays may occur due to weather conditions, public holidays, carrier disruptions, transportation issues, or other circumstances beyond our reasonable control.",
      "Please review our Shipping Policy for further information regarding processing times, delivery charges, and shipping eligibility.",
    ],
  },
  {
    title: "Refunds, Returns & Replacements",
    paragraphs: [
      "Due to the specialized nature of research compounds and the importance of maintaining product integrity, Pep Dept. does not accept product returns, except where required by applicable law.",
      "Refunds, cancellations, and replacement requests are governed by our published Refund & Reship Policy and applicable consumer protection requirements.",
      "Customers should contact our support team promptly if a shipment arrives damaged, incorrect, or incomplete.",
      "Please review our Refund & Reship Policy for reporting deadlines, documentation requirements, and replacement eligibility.",
    ],
  },
  {
    title: "Account Security",
    paragraphs: [
      "Customers who create an account with Pep Dept. are responsible for maintaining the confidentiality of their login credentials and keeping their account information accurate.",
      "We encourage customers to use strong passwords and take reasonable precautions to prevent unauthorized access to their accounts.",
      "If you become aware of suspicious activity, unauthorized access, or a possible compromise of your account information, please notify our support team promptly.",
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "The Pep Dept. website contains branding, logos, product photography, graphics, written materials, and other content owned by or licensed to Pep Dept.",
      "These materials are protected by applicable intellectual property laws and remain the property of their respective rights holders.",
      "Unauthorized copying, reproduction, modification, redistribution, or commercial use of protected materials is prohibited unless permission has been obtained from the relevant rights holder or such use is permitted by applicable law.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Pep Dept. is not responsible for losses, damages, or consequences resulting from improper handling, incorrect storage, unauthorized applications, or misuse of research compounds.",
      "Scientific and experimental outcomes depend on a range of factors, including research methodology, laboratory conditions, equipment, handling procedures, and individual experimental parameters.",
      "Pep Dept. does not guarantee specific scientific findings, experimental outcomes, or research results.",
      "Nothing in these Terms & Conditions limits or excludes any liability that cannot lawfully be limited or excluded.",
    ],
  },
  {
    title: "Privacy & Data Protection",
    paragraphs: [
      "Pep Dept. respects the privacy of its customers and handles personal information in accordance with our published Privacy Policy.",
      "Information provided when creating an account, placing an order, or communicating with our support team may be used to operate our services and fulfill customer requests.",
      "Please review our Privacy Policy for further details regarding information collection, processing, storage, disclosure, and available privacy choices.",
    ],
  },
  {
    title: "Changes to These Terms",
    paragraphs: [
      "Pep Dept. reserves the right to revise these Terms & Conditions periodically to reflect changes in our business practices, website functionality, services, or applicable legal requirements.",
      "Revised terms will be published on this page with an updated effective date and will apply in accordance with applicable law.",
      "We encourage customers to review these Terms & Conditions periodically to remain informed about the policies governing their use of our website and services.",
    ],
  },
  {
    title: "Contact & Assistance",
    paragraphs: [
      "If you have questions regarding these Terms & Conditions, product information, research-use requirements, or any of our published policies, please contact the Pep Dept. support team through our Contact page.",
      "Our team is available to assist with order-related inquiries, product documentation requests, and clarification regarding our website and services.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={sections}
      lastUpdated="December 18, 2026"
    />
  );
}

import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Shipping Policy",
  description:
    "Explore Pursuit Biolabs shipping policies, order processing times, domestic delivery rates, and free shipping eligibility.",
};

const sections = [
  {
    title: "Shipping Overview",
    paragraphs: [
      "At Pursuit Biolabs, we prioritize secure packaging and dependable delivery of research compounds.",
      "This policy explains our order processing procedures, shipping options, and applicable delivery charges within the United States.",
    ],
  },
  {
    title: "Order Fulfillment",
    paragraphs: [
      "Orders are generally prepared and dispatched within 1–2 business days following payment confirmation.",
      "Orders received during weekends or public holidays are processed on the next business day.",
    ],
  },
  {
    title: "Shipping Costs",
    paragraphs: [
      "We offer standard domestic shipping, with complimentary delivery available for qualifying orders.",
    ],
    items: [
      "Standard US Shipping: A flat rate of $9.95 per order.",
      "Complimentary Shipping: Orders exceeding $200 qualify for free standard shipping within the United States.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}

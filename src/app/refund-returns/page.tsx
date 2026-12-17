import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund & Reship Policy",
  description:
    "Learn about Pursuit Biolabs replacement policies for damaged shipments, missing packages, and incorrect orders.",
};

const sections = [
  {
    title: "Policy Overview",
    paragraphs: [
      "At Pursuit Biolabs, we are committed to product quality, secure delivery, and dependable customer support.",
      "Given the specialized nature of research compounds, all sales are final, subject to the replacement conditions outlined below and applicable law.",
    ],
  },
  {
    title: "Returns & Refunds",
    paragraphs: [
      "To maintain product integrity and quality standards, Pursuit Biolabs does not accept product returns. All purchases are considered final, except where applicable law requires otherwise.",
    ],
  },
  {
    title: "Damaged Shipments",
    paragraphs: [
      "If your products arrive damaged, please notify our support team within 48 hours of delivery.",
      "Once the damage has been verified, affected products will be replaced at no additional cost.",
      "To assist with your claim, please provide:",
    ],
    items: [
      "Your original order number.",
      "Clear photographs of the damaged packaging and products.",
    ],
  },
  {
    title: "Lost or Missing Shipments",
    paragraphs: [
      "If your shipment is lost during transit, our team will work with the shipping carrier to investigate.",
      "Once the carrier confirms the loss, Pursuit Biolabs will arrange a replacement shipment.",
      "Packages confirmed as delivered by the carrier are not eligible for automatic replacement.",
    ],
  },
  {
    title: "Incorrect Items",
    paragraphs: [
      "If you receive an incorrect product, contact our team within 48 hours of delivery.",
      "After reviewing your order details, we will arrange shipment of the correct product at no additional cost.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Reship Policy"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}

import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund & Reship Policy",
  description:
    "Review the Pep Dept. refund and reship policy, including replacement eligibility for damaged products, lost shipments, and incorrect orders.",
};

const sections = [
  {
    title: "Policy Overview",
    paragraphs: [
      "At Pep Dept., we are committed to maintaining product integrity, dependable fulfillment, and responsive customer support throughout your ordering experience.",
      "Due to the specialized nature of research compounds and the importance of maintaining appropriate storage and handling conditions, all purchases are considered final, subject to the replacement conditions outlined in this policy and applicable law.",
      "Please review the following guidelines carefully before placing your order.",
    ],
  },
  {
    title: "Returns & Refunds",
    paragraphs: [
      "Pep Dept. does not accept product returns. Once research compounds leave our fulfillment facility, we cannot independently verify the conditions under which they have been transported, handled, or stored.",
      "To preserve product integrity and maintain consistent quality standards, all sales are final unless otherwise required by applicable law.",
      "Orders involving damaged products, incorrect items, or confirmed shipping losses may qualify for replacement under the conditions described below.",
    ],
  },
  {
    title: "Damaged Products",
    paragraphs: [
      "We take care to package every order for transit. If your shipment arrives with damaged products, please contact our support team within 48 hours of delivery.",
      "Once the reported damage has been reviewed and verified, Pep Dept. will arrange a replacement for the affected products at no additional cost.",
      "To help our team review your request, please provide the following information:",
    ],
    items: [
      "Your original order number.",
      "Clear photographs showing the damaged products.",
      "Photographs of the external shipping packaging and any visible damage.",
    ],
  },
  {
    title: "Lost or Missing Shipments",
    paragraphs: [
      "If your shipment appears to have been lost during transit, please contact our support team with your order number and available tracking information.",
      "Our team will work with the shipping carrier to investigate the shipment and determine its delivery status.",
      "Once the shipping carrier confirms that the package has been lost in transit, Pep Dept. will arrange a replacement shipment.",
      "Packages marked as delivered by the shipping carrier are not eligible for automatic replacement. If you cannot locate a delivered package, please check the delivery location, household members, reception areas, and nearby delivery points before contacting our team.",
    ],
  },
  {
    title: "Incorrect Items",
    paragraphs: [
      "We strive to ensure that every order is fulfilled accurately. If you receive a product that differs from your original order, please notify our support team within 48 hours of delivery.",
      "Our team will review your order information and verify the discrepancy. Once confirmed, we will arrange shipment of the correct product at no additional cost.",
      "Providing your order number and a photograph of the received product can help us resolve your request more efficiently.",
    ],
  },
  {
    title: "Submitting a Replacement Request",
    paragraphs: [
      "To report an issue with your order, please contact the Pep Dept. support team through our Contact page.",
      "Including the following details will help our team investigate your request and provide an appropriate resolution:",
    ],
    items: [
      "Your full name and the email address associated with your order.",
      "Your original order number.",
      "A brief description of the issue.",
      "Relevant photographs or supporting documentation, where applicable.",
      "Available shipment tracking information.",
    ],
  },
  {
    title: "Contact & Assistance",
    paragraphs: [
      "If you have questions regarding replacement eligibility, damaged shipments, or any part of this policy, our support team is available to assist you.",
      "Please reach out through our Contact page so we can review your inquiry and provide guidance based on the circumstances of your order.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Reship Policy"
      sections={sections}
      lastUpdated="December 18, 2026"
    />
  );
}

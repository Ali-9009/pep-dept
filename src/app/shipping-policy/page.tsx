import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "Explore Pep Dept. shipping options, order processing times, domestic delivery rates, tracking information, and free shipping eligibility.",
};

const sections = [
  {
    title: "Shipping Overview",
    paragraphs: [
      "At Pep Dept., we understand the importance of dependable delivery for your research activities. We take care to prepare, package, and dispatch every order with attention to product integrity and shipment accuracy.",
      "This Shipping Policy outlines our order processing procedures, domestic shipping rates, delivery expectations, and customer responsibilities for orders shipped within the United States.",
    ],
  },
  {
    title: "Order Processing",
    paragraphs: [
      "Orders are generally prepared and dispatched within 1–2 business days following successful payment confirmation.",
      "Orders received during weekends or public holidays are processed on the next business day.",
      "Processing times refer to the period required to prepare your order for shipment. Carrier transit and delivery times are separate from order processing.",
    ],
  },
  {
    title: "Shipping Rates",
    paragraphs: [
      "Pep Dept. offers straightforward domestic shipping rates, with complimentary standard shipping available for qualifying orders.",
      "The following shipping rates apply to eligible orders within the United States:",
    ],
    items: [
      "Standard US Shipping — A flat shipping rate of $9.95 per order.",
      "Free Standard Shipping — Orders exceeding $200 qualify for complimentary standard shipping within the United States.",
      "Applicable shipping charges are displayed during checkout before payment is completed.",
    ],
  },
  {
    title: "Packaging & Handling",
    paragraphs: [
      "Orders are packaged with care to help protect research compounds during transportation and reduce the likelihood of damage during transit.",
      "We prioritize appropriate protective packaging and discreet outer packaging throughout the fulfillment process.",
      "Upon delivery, customers should inspect their shipment and follow the applicable product storage and handling instructions.",
    ],
  },
  {
    title: "Shipment Tracking",
    paragraphs: [
      "Once your order has been dispatched, available tracking information can be used to monitor the progress of your shipment.",
      "Tracking information may take some time to update after a shipping label has been created and the package has been transferred to the carrier.",
      "If you experience difficulty locating your tracking information or identifying the status of your shipment, please contact our support team with your order number.",
    ],
  },
  {
    title: "Delivery Estimates & Delays",
    paragraphs: [
      "Estimated delivery times depend on the destination, selected shipping service, and carrier operations. Delivery estimates are approximate and cannot be guaranteed.",
      "Although we work to fulfill orders promptly, delays may occasionally occur due to circumstances beyond our reasonable control.",
    ],
    items: [
      "Severe weather conditions or natural disruptions.",
      "Shipping carrier delays and operational disruptions.",
      "Public holidays and periods of high shipping demand.",
      "Incomplete or inaccurate delivery information.",
      "Unexpected transportation or logistical interruptions.",
    ],
  },
  {
    title: "Shipping Address Accuracy",
    paragraphs: [
      "Customers are responsible for providing complete and accurate shipping information when placing an order.",
      "Please review your delivery address carefully before completing checkout, including your street address, apartment or suite number, city, state, and ZIP code.",
      "If you notice an error after placing an order, contact our support team as soon as possible. Address changes may no longer be possible once an order has entered fulfillment or been dispatched.",
    ],
  },
  {
    title: "Lost or Damaged Shipments",
    paragraphs: [
      "If your shipment arrives damaged, contains an incorrect item, or appears to have been lost during transit, please contact the Pep Dept. support team for assistance.",
      "Damaged products and incorrect items should be reported within 48 hours of delivery. Please retain the original packaging and provide photographs where applicable to assist with verification.",
      "Replacement eligibility and related procedures are explained in our Refund & Reship Policy.",
    ],
  },
  {
    title: "Shipping Assistance",
    paragraphs: [
      "For questions about shipping rates, order processing, delivery updates, or shipment-related concerns, please reach out to our support team through the Contact page.",
      "When contacting us about an existing shipment, include your order number and any available tracking information so our team can assist you efficiently.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      sections={sections}
      lastUpdated="December 18, 2026"
    />
  );
}

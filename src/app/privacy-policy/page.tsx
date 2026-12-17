import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Discover how Pursuit Biolabs collects, manages, and protects your personal information and respects your privacy choices.",
};

const sections = [
  {
    title: "Privacy Overview",
    paragraphs: [
      "At Pursuit Biolabs, we value your privacy and are committed to protecting personal information shared through our website, customer support channels, and ordering process.",
      "This Privacy Policy outlines how we collect, process, protect, and share your information, along with the choices available to you.",
    ],
  },
  {
    title: "Information Collection",
    paragraphs: [
      "We may collect personal information when you create an account, place an order, or communicate with our support team. This may include your name, email address, billing details, shipping information, and payment-related information.",
      "Certain technical information may also be collected automatically, including your IP address, browser type, device details, referral sources, and website activity.",
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "We use collected information to support our operations, improve your experience, and maintain the security and reliability of our services.",
    ],
    items: [
      "Process payments and fulfill product orders.",
      "Provide order updates and customer assistance.",
      "Respond to research-related documentation inquiries.",
      "Prevent fraudulent activity and unauthorized access.",
      "Improve website functionality and user experience.",
    ],
  },
  {
    title: "Cookies & Analytics",
    paragraphs: [
      "Pursuit Biolabs may use cookies and similar technologies to maintain website functionality, remember preferences, analyze visitor activity, and improve browsing experiences.",
      "You can manage cookie preferences through your browser settings. Disabling certain cookies may affect the availability of some website features.",
    ],
  },
  {
    title: "Information Sharing",
    paragraphs: [
      "We do not sell personal information. Your information may be shared with third-party service providers where reasonably necessary to support our business operations.",
    ],
    items: [
      "Payment processing providers.",
      "Shipping and fulfillment partners.",
      "Website hosting and technical service providers.",
      "Legal or regulatory authorities when disclosure is required.",
    ],
  },
  {
    title: "Information Security",
    paragraphs: [
      "We implement reasonable administrative, technical, and organizational measures designed to protect personal information against unauthorized access, disclosure, alteration, or misuse.",
      "While we take reasonable precautions, no online platform or electronic storage system can guarantee absolute security.",
    ],
  },
  {
    title: "Data Retention",
    paragraphs: [
      "Personal information is retained only for as long as reasonably necessary to fulfill orders, maintain business records, provide customer support, comply with legal obligations, and resolve disputes.",
    ],
  },
  {
    title: "Your Privacy Rights",
    paragraphs: [
      "Depending on your jurisdiction and applicable laws, you may have certain rights regarding the personal information we maintain.",
    ],
    items: [
      "Request access to your personal information.",
      "Request corrections to inaccurate information.",
      "Request deletion of eligible personal data.",
      "Request restrictions on certain data processing activities.",
      "Manage communication and privacy preferences.",
    ],
  },
  {
    title: "Privacy Policy Updates",
    paragraphs: [
      "Pursuit Biolabs may update this Privacy Policy periodically to reflect changes in our services, business practices, or applicable legal requirements.",
      "Any revisions will be published on this page with an updated revision date.",
    ],
  },
  {
    title: "Contact & Privacy Requests",
    paragraphs: [
      "For questions about this Privacy Policy or requests concerning your personal information, please reach out to the Pursuit Biolabs support team through our Contact page.",
      "Privacy-related requests will be reviewed in accordance with applicable legal requirements.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}

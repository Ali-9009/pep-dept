import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Pep Dept. collects, uses, and protects your personal information when you browse our website, create an account, or purchase research compounds.",
};

const sections = [
  {
    title: "Privacy Overview",
    paragraphs: [
      "At Pep Dept., we respect your privacy and recognize the importance of protecting your personal information. We are committed to handling your information responsibly and maintaining transparency throughout your experience with us.",
      "This Privacy Policy explains how we collect, use, store, and share information when you visit our website, create an account, purchase research compounds, or communicate with our team.",
    ],
  },
  {
    title: "Information We Collect",
    paragraphs: [
      "We may collect information that you provide directly to us, as well as certain information collected automatically when you interact with our website.",
      "The types of information we may collect include:",
    ],
    items: [
      "Personal identification details, including your name, email address, and telephone number.",
      "Billing and shipping addresses associated with your orders.",
      "Account information, order history, and transaction details.",
      "Payment-related information necessary to complete purchases.",
      "Communications submitted through our contact forms or customer support channels.",
      "Technical information, including IP addresses, browser types, device information, and browsing activity.",
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "Pep Dept. uses the information we collect to operate our website, fulfill orders, provide customer assistance, and improve the overall experience of our customers and research community.",
      "We may use your information for the following purposes:",
    ],
    items: [
      "Process transactions, confirm purchases, and fulfill orders.",
      "Provide shipping notifications, tracking information, and order updates.",
      "Create and maintain customer accounts.",
      "Respond to product inquiries and requests for research documentation or Certificates of Analysis (COAs).",
      "Provide customer support and resolve order-related concerns.",
      "Detect fraudulent transactions and prevent unauthorized account activity.",
      "Improve website performance, functionality, and customer experience.",
      "Maintain business records and comply with applicable legal obligations.",
    ],
  },
  {
    title: "Cookies & Tracking Technologies",
    paragraphs: [
      "Pep Dept. may use cookies and similar technologies to support essential website functionality, remember your preferences, maintain shopping cart information, and understand how visitors interact with our website.",
      "These technologies help us identify opportunities to improve website performance and provide a more convenient browsing experience.",
      "You may manage, restrict, or disable cookies through your browser settings. Disabling certain cookies may affect features such as account access, shopping cart functionality, and checkout.",
    ],
  },
  {
    title: "Information Sharing & Disclosure",
    paragraphs: [
      "Pep Dept. does not sell your personal information. We may share information with third-party service providers when reasonably necessary to deliver our services and operate our business.",
      "Depending on the nature of your interaction with us, these parties may include:",
    ],
    items: [
      "Payment processors responsible for facilitating transactions.",
      "Shipping carriers and fulfillment partners responsible for delivering orders.",
      "Website hosting, infrastructure, and technical service providers.",
      "Analytics and communication service providers supporting our website operations.",
      "Government agencies, regulatory authorities, or other parties when disclosure is required by applicable law.",
    ],
  },
  {
    title: "Information Security",
    paragraphs: [
      "We take reasonable administrative, technical, and organizational precautions to protect personal information against unauthorized access, loss, alteration, disclosure, and misuse.",
      "While we work to maintain appropriate safeguards, no method of electronic transmission or online data storage can guarantee complete security.",
      "Customers are encouraged to maintain strong account passwords, keep their login credentials confidential, and notify our team if they become aware of unauthorized account activity.",
    ],
  },
  {
    title: "Data Retention",
    paragraphs: [
      "Pep Dept. retains personal information for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy.",
      "Retention periods may vary depending on the type of information, the nature of your relationship with us, and applicable legal, accounting, and operational requirements.",
      "Certain records may be retained to complete transactions, provide ongoing customer support, resolve disputes, prevent fraud, and satisfy legal obligations.",
    ],
  },
  {
    title: "Your Privacy Rights & Choices",
    paragraphs: [
      "Depending on your location and applicable privacy laws, you may have certain rights regarding the personal information that Pep Dept. collects and maintains.",
      "These rights may include the ability to:",
    ],
    items: [
      "Request access to the personal information associated with your account.",
      "Request corrections to inaccurate or incomplete personal information.",
      "Request deletion of eligible personal information.",
      "Request restrictions on certain processing activities.",
      "Manage your communication preferences and unsubscribe from promotional emails.",
      "Manage cookies and other tracking technologies through your browser settings.",
    ],
  },
  {
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "Pep Dept. may periodically revise this Privacy Policy to reflect changes in our website, services, business operations, or applicable legal requirements.",
      "Any revisions will be published on this page along with an updated revision date. We encourage you to review this Privacy Policy periodically to stay informed about how your information is handled.",
    ],
  },
  {
    title: "Contact & Privacy Requests",
    paragraphs: [
      "If you have any questions about this Privacy Policy, our information handling practices, or your privacy rights, please contact the Pep Dept. support team through our Contact page.",
      "When submitting a privacy-related request, please provide sufficient information to help us identify your account and understand your request. We may require additional information to verify your identity before processing certain requests.",
      "We will review and respond to privacy-related inquiries in accordance with applicable legal requirements.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={sections}
      lastUpdated="December 18, 2026"
    />
  );
}

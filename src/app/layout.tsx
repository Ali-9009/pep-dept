import type { Metadata } from "next";

import ButtonHoverEffect from "@/components/ButtonHoverEffect";
import CartShell from "@/components/cart/CartShell";
import FloatingCart from "@/components/FloatingCart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NewsletterPopup from "@/components/NewsletterPopup";
import ResearcherGate from "@/components/ResearcherGate";
import "@/styles/globals.css";

/* ==========================================
   FONTS
========================================== */

import { Plus_Jakarta_Sans, Figtree } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

/* ==========================================
   SITE CONFIG
========================================== */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const siteName = "Pep Dept.";

const siteTitle = "Pep Dept. | Premium Research Peptides";

const siteDescription =
  "Explore premium research peptides and laboratory compounds at Pep Dept. Intended exclusively for scientific and laboratory research.";

/* ==========================================
   METADATA
========================================== */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Pep Dept.",
  },

  description: siteDescription,

  applicationName: siteName,

  keywords: [
    "Pep Dept",
    "Pep Dept.",
    "Research Peptides",
    "Premium Research Peptides",
    "Laboratory Research",
    "Research Compounds",
    "Scientific Research",
    "Biotechnology",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: siteName,
    locale: "en_US",
    type: "website",

    images: [
      {
        url: new URL("/assets-d/og-preview-v3.jpg", siteUrl).href,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Pep Dept. — Premium Research Peptides",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [new URL("/assets-d/og-preview-v3.jpg", siteUrl).href],
  },
};

/* ==========================================
   ROOT LAYOUT
========================================== */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
return (
  <html lang="en" className={`${jakarta.variable} ${figtree.variable}`}>
    <body className="font-sans text-text antialiased">
      <ButtonHoverEffect />

      <ResearcherGate>
        <CartShell>
          <NewsletterPopup />
          <FloatingCart />
          <Header />

          {children}

          <Footer />
        </CartShell>
      </ResearcherGate>
    </body>
  </html>
);
}

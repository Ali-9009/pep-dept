import CheckoutClient from "./CheckoutClient";

export const metadata = {
  title: "Checkout",
  description:
    "Review your Pep Dept. order, enter shipping and billing details, and complete your purchase.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}

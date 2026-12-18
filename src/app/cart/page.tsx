import CartPageClient from "./CartPageClient";

export const metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected research peptides, update quantities, and manage your Pep Dept. shopping cart.",
};

export default function CartPage() {
  return <CartPageClient />;
}

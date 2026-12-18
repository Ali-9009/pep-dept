import ShopClient from "@/components/shop/ShopClient";

export const metadata = {
  title: "Shop Research Peptides",
  description:
    "Explore the complete Pep Dept. collection of premium research peptides and laboratory compounds intended exclusively for scientific research.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const params = await searchParams;
  return <ShopClient initialSearch={params?.search || ""} />;
}

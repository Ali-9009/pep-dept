export const PACK_OPTIONS = [
  { quantity: 2, label: "2 Vials", discountPercent: 5 },
  { quantity: 3, label: "3–4 Vials", discountPercent: 10 },
  { quantity: 5, label: "5–9 Vials", discountPercent: 15 },
  { quantity: 10, label: "10+ Vials", discountPercent: 20 },
];

export const getDiscountPercent = (quantity: number) => {
  if (quantity >= 10) return 20;
  if (quantity >= 5) return 15;
  if (quantity >= 3) return 10;
  if (quantity >= 2) return 5;
  return 0;
};

export const getPackPrice = (
  unitPrice: number,
  quantity: number,
  discountPercent = getDiscountPercent(quantity)
) => Math.round(unitPrice * quantity * (1 - discountPercent / 100) * 100) / 100;

export const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

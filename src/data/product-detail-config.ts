/* ==========================================
   PACK OPTIONS
========================================== */

export const PACK_OPTIONS = [
  {
    quantity: 1,
    label: "1 Vial",
    freeQuantity: 0,
    discountPercent: 0,
  },
  {
    quantity: 3,
    label: "3 Vials",
    freeQuantity: 1,
    discountPercent: 100 / 3,
  },
  {
    quantity: 6,
    label: "6 Vials",
    freeQuantity: 2,
    discountPercent: 100 / 3,
  },
  {
    quantity: 9,
    label: "9 Vials",
    freeQuantity: 3,
    discountPercent: 100 / 3,
  },
];

/* ==========================================
   FREE VIALS
========================================== */

export const getFreeQuantity = (quantity: number) => Math.floor(quantity / 3);

/* ==========================================
   DISCOUNT PERCENTAGE
========================================== */

export const getDiscountPercent = (quantity: number) => {
  if (quantity < 3) return 0;

  return (getFreeQuantity(quantity) / quantity) * 100;
};

/* ==========================================
   PACK PRICE
========================================== */

export const getPackPrice = (
  unitPrice: number,
  quantity: number,
  discountPercent = getDiscountPercent(quantity)
) => Math.round(unitPrice * quantity * (1 - discountPercent / 100) * 100) / 100;

/* ==========================================
   FORMAT MONEY
========================================== */

export const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

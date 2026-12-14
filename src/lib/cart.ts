export type CartItem = {
  sku: string;
  name: string;
  size: string;
  price: number;
  qty: number;
  image: string;
};

export const FLAT_SHIPPING = 15;
export const FREE_SHIPPING_MIN = 250;

export const money = (n: number) => `$${n.toFixed(2)}`;
const round2 = (n: number) => Math.round(n * 100) / 100;

/** All cart maths in one place, so the cart page and the checkout always agree. */
export function calcTotals(items: CartItem[], discountPct = 0) {
  const subtotal = round2(items.reduce((sum, i) => sum + i.price * i.qty, 0));
  const discount = round2((subtotal * discountPct) / 100);
  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : FLAT_SHIPPING;
  return {
    itemCount: items.reduce((sum, i) => sum + i.qty, 0),
    subtotal,
    discount,
    shipping,
    total: round2(subtotal - discount + shipping),
    awayFromFree: round2(Math.max(0, FREE_SHIPPING_MIN - subtotal)),
    freeShippingProgress: Math.min(100, (subtotal / FREE_SHIPPING_MIN) * 100),
  };
}

export type Totals = ReturnType<typeof calcTotals>;

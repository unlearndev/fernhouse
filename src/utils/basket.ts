import type { BasketItem } from "@/types";

export const DELIVERY_CHARGE = 399; // in pennies
export const FREE_DELIVERY_FROM = 4000; // in pennies

export function subtotal(items: BasketItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function deliveryFor(amount: number): number {
  return amount >= FREE_DELIVERY_FROM ? 0 : DELIVERY_CHARGE;
}

export function basketTotal(items: BasketItem[]): number {
  const amount = subtotal(items);
  return amount + deliveryFor(amount);
}

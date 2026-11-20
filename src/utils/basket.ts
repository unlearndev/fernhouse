import type { BasketItem } from "@/types";
import { addMoney, multiplyMoney, pennies, sumMoney, type Money } from "@/utils/money";

export const DELIVERY_CHARGE = pennies(399);
export const FREE_DELIVERY_FROM = pennies(4000);

export function subtotal(items: BasketItem[]): Money {
  return sumMoney(items.map((item) => multiplyMoney(item.product.price, item.quantity)));
}

export function deliveryFor(amount: Money): Money {
  return amount >= FREE_DELIVERY_FROM ? pennies(0) : DELIVERY_CHARGE;
}

export function basketTotal(items: BasketItem[]): Money {
  const amount = subtotal(items);
  return addMoney(amount, deliveryFor(amount));
}

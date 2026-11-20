import { describe, expect, test } from "vitest";
import type { BasketItem, Product } from "@/types";
import { basketTotal, deliveryFor, subtotal } from "@/utils/basket";
import { pennies } from "@/utils/money";

const monstera: Product = { id: "monstera", name: "Monstera", description: "", price: pennies(2499), stock: 1 };
const pothos: Product = { id: "pothos", name: "Golden Pothos", description: "", price: pennies(1299), stock: 1 };

describe("basket", () => {
  test("adds up the lines", () => {
    const items: BasketItem[] = [
      { product: monstera, quantity: 1 },
      { product: pothos, quantity: 2 },
    ];
    expect(subtotal(items)).toBe(5097);
  });

  test("charges delivery under £40", () => {
    expect(deliveryFor(pennies(3999))).toBe(399);
    expect(deliveryFor(pennies(4000))).toBe(0);
  });

  test("includes delivery in the total", () => {
    expect(basketTotal([{ product: monstera, quantity: 1 }])).toBe(2898);
  });
});

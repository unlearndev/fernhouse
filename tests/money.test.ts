import { describe, expect, test } from "vitest";
import { addMoney, formatPrice, multiplyMoney, pennies, sumMoney } from "@/utils/money";

describe("pennies", () => {
  test("accepts whole pennies", () => {
    expect(pennies(2499)).toBe(2499);
    expect(pennies(0)).toBe(0);
  });

  test("rejects fractions of a penny", () => {
    expect(() => pennies(24.99)).toThrow("Money must be whole pennies, got 24.99");
  });
});

describe("addMoney", () => {
  test("adds two amounts", () => {
    expect(addMoney(pennies(2499), pennies(399))).toBe(2898);
  });
});

describe("sumMoney", () => {
  test("adds up a list of amounts", () => {
    expect(sumMoney([pennies(2499), pennies(1299), pennies(1299)])).toBe(5097);
  });

  test("gives zero for an empty list", () => {
    expect(sumMoney([])).toBe(0);
  });
});

describe("multiplyMoney", () => {
  test("multiplies a price by a quantity", () => {
    expect(multiplyMoney(pennies(1299), 2)).toBe(2598);
  });

  test("rejects a result that isn't whole pennies", () => {
    expect(() => multiplyMoney(pennies(1299), 0.5)).toThrow("Money must be whole pennies");
  });
});

describe("formatPrice", () => {
  test("shows pennies as pounds", () => {
    expect(formatPrice(pennies(2499))).toBe("£24.99");
    expect(formatPrice(pennies(500))).toBe("£5.00");
  });
});

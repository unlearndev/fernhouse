import { describe, expect, test } from "vitest";
import { checkoutSchema } from "@/schemas/checkout";

const valid = { name: "Priya Shah", email: "priya@example.com", address: "4 Fern Lane, Leeds", postcode: "LS6 2AB" };

describe("checkoutSchema", () => {
  test("accepts a complete address", () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
  });

  test("rejects a postcode that isn't a UK one", () => {
    expect(checkoutSchema.safeParse({ ...valid, postcode: "12345" }).success).toBe(false);
  });
});

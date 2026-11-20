import { describe, expect, test } from "vitest";
import { formatDate } from "@/utils/date";

describe("formatDate", () => {
  test("formats a date for customers", () => {
    expect(formatDate("2026-11-20T10:00:00Z")).toBe("20 Nov 2026");
  });

  test("uses UK time, so a late order in summer counts as the next day", () => {
    expect(formatDate("2026-07-01T23:30:00Z")).toBe("2 Jul 2026");
  });

  test("accepts a Date", () => {
    expect(formatDate(new Date("2026-01-05T12:00:00Z"))).toBe("5 Jan 2026");
  });

  test("can show just the month and year", () => {
    expect(formatDate("2024-11-03", { style: "monthYear" })).toBe("November 2024");
  });

  test("uses UK time for the month too, so a late order on the last day of June counts as July", () => {
    expect(formatDate("2026-06-30T23:30:00Z", { style: "monthYear" })).toBe("July 2026");
  });
});

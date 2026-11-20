const timeZone = "Europe/London";

const dateFormats = {
  dayMonthYear: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone }),
  monthYear: new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone }),
};

type DateStyle = keyof typeof dateFormats;

type FormatDateOptions = {
  /** "dayMonthYear" (default) gives "20 Nov 2026", "monthYear" gives "November 2026". */
  style?: DateStyle;
};

/** Formats a date for customers, like "20 Nov 2026", in UK time. */
export function formatDate(date: Date | string, { style = "dayMonthYear" }: FormatDateOptions = {}): string {
  return dateFormats[style].format(typeof date === "string" ? new Date(date) : date);
}

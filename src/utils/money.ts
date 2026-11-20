/** Formats an amount in pennies as pounds, like "£24.99". */
export function formatPrice(pennies: number): string {
  return `£${(pennies / 100).toFixed(2)}`;
}

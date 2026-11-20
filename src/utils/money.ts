/** An amount of money in whole pennies, so £24.99 is pennies(2499). */
export type Money = number & { readonly __brand: "Money" };

export function pennies(amount: number): Money {
  if (!Number.isInteger(amount)) throw new Error(`Money must be whole pennies, got ${amount}`);
  return amount as Money;
}

/** Adds two amounts of money. Use this instead of `+`, which gives back a plain number. */
export function addMoney(first: Money, second: Money): Money {
  return pennies(first + second);
}

/** Adds up a list of amounts of money, giving pennies(0) for an empty list. */
export function sumMoney(amounts: Money[]): Money {
  return amounts.reduce(addMoney, pennies(0));
}

/** Multiplies an amount of money, like a price by a quantity. Throws if the result isn't whole pennies. */
export function multiplyMoney(amount: Money, times: number): Money {
  return pennies(amount * times);
}

/** Formats an amount of money as pounds, like "£24.99". */
export function formatPrice(amount: Money): string {
  return `£${(amount / 100).toFixed(2)}`;
}

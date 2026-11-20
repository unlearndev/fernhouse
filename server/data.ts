import type { Customer, Order, Product, Review } from "../src/types.ts";
import { pennies } from "../src/utils/money.ts";

export const products: Product[] = [
  { id: "monstera", name: "Monstera", description: "Big split leaves, happy in bright, indirect light.", price: pennies(2499), stock: 12 },
  { id: "snake-plant", name: "Snake Plant", description: "Upright leaves that cope with low light and forgetful watering.", price: pennies(1899), stock: 20 },
  { id: "pothos", name: "Golden Pothos", description: "A trailing plant for a shelf or a hanging pot.", price: pennies(1299), stock: 0, restockOn: "2026-12-04" },
  { id: "calathea", name: "Calathea", description: "Patterned leaves that fold up at night.", price: pennies(2199), stock: 6 },
  { id: "zz-plant", name: "ZZ Plant", description: "Glossy leaves and very little fuss.", price: pennies(1999), stock: 9 },
  { id: "fiddle-leaf", name: "Fiddle Leaf Fig", description: "A tall statement plant for a sunny corner.", price: pennies(3999), stock: 3 },
  { id: "peace-lily", name: "Peace Lily", description: "White flowers and a clear sign when it needs water.", price: pennies(1599), stock: 15 },
  { id: "string-of-pearls", name: "String of Pearls", description: "A trailing succulent with bead-like leaves.", price: pennies(1499), stock: 0, restockOn: "2026-11-27" },
];

export const customers: Customer[] = [
  { id: "c1", name: "Priya Shah", email: "priya@example.com", memberSince: "2024-11-03", loyaltyPoints: 340 },
];

export const orders: Order[] = [
  {
    id: "FH-1042",
    customerId: "c1",
    placedAt: "2026-11-16T09:12:00Z",
    status: "placed",
    lines: [{ productId: "calathea", name: "Calathea", price: pennies(2199), quantity: 1 }],
    delivery: pennies(399),
    total: pennies(2598),
  },
  {
    id: "FH-1031",
    customerId: "c1",
    placedAt: "2026-11-02T18:40:00Z",
    status: "dispatched",
    dispatchedAt: "2026-11-04T08:05:00Z",
    lines: [
      { productId: "monstera", name: "Monstera", price: pennies(2499), quantity: 1 },
      { productId: "pothos", name: "Golden Pothos", price: pennies(1299), quantity: 2 },
    ],
    delivery: pennies(0),
    total: pennies(5097),
  },
  {
    id: "FH-0987",
    customerId: "c1",
    placedAt: "2026-09-21T12:30:00Z",
    status: "delivered",
    dispatchedAt: "2026-09-22T07:50:00Z",
    deliveredAt: "2026-09-24T13:15:00Z",
    lines: [{ productId: "snake-plant", name: "Snake Plant", price: pennies(1899), quantity: 1 }],
    delivery: pennies(399),
    total: pennies(2298),
  },
];

export const reviews: Review[] = [
  { id: "r1", productId: "monstera", author: "Tom", rating: 5, body: "Arrived well packed and already has a new leaf.", createdAt: "2026-10-12T10:00:00Z" },
  { id: "r2", productId: "monstera", author: "Ana", rating: 4, body: "Smaller than I expected, but very healthy.", createdAt: "2026-10-30T16:20:00Z" },
  { id: "r3", productId: "snake-plant", author: "Sam", rating: 5, body: "Impossible to kill, which is what I needed.", createdAt: "2026-08-02T09:45:00Z" },
  { id: "r4", productId: "calathea", author: "Lee", rating: 3, body: "Lovely leaves, a bit fussy about water.", createdAt: "2026-09-14T19:05:00Z" },
  { id: "r5", productId: "peace-lily", author: "Jo", rating: 4, body: "Flowered within a month.", createdAt: "2026-11-01T11:30:00Z" },
  { id: "r6", productId: "zz-plant", author: "Kai", rating: 5, body: "Exactly as pictured.", createdAt: "2026-10-05T08:10:00Z" },
];

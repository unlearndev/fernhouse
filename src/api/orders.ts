import type { Order } from "@/types";
import { getJson, postJson } from "./client";

export const CUSTOMER_ID = "c1";

export function getOrders(): Promise<Order[]> {
  return getJson(`/api/orders?customerId=${CUSTOMER_ID}`);
}

export function getOrder(id: string): Promise<Order> {
  return getJson(`/api/orders/${id}`);
}

export function placeOrder(items: { productId: string; quantity: number }[]): Promise<Order> {
  return postJson("/api/orders", { items });
}

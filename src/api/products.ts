import type { Product } from "@/types";
import { getJson } from "./client";

export function getProducts(): Promise<Product[]> {
  return getJson("/api/products");
}

export function getProduct(id: string): Promise<Product> {
  return getJson(`/api/products/${id}`);
}

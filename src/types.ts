import type { Money } from "@/utils/money";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: Money;
  stock: number;
  restockOn?: string;
};

export type OrderLine = {
  productId: string;
  name: string;
  price: Money;
  quantity: number;
};

export type OrderStatus = "placed" | "dispatched" | "delivered";

export type Order = {
  id: string;
  customerId: string;
  placedAt: string;
  status: OrderStatus;
  dispatchedAt?: string;
  deliveredAt?: string;
  lines: OrderLine[];
  delivery: Money;
  total: Money;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  memberSince: string;
  loyaltyPoints: number;
};

export type Review = {
  id: string;
  productId: string;
  author: string;
  rating: number;
  body: string;
  createdAt: string;
};

export type BasketItem = {
  product: Product;
  quantity: number;
};

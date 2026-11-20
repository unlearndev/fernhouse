export type Product = {
  id: string;
  name: string;
  description: string;
  price: number; // in pennies
  stock: number;
  restockOn?: string;
};

export type OrderLine = {
  productId: string;
  name: string;
  price: number; // in pennies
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
  delivery: number; // in pennies
  total: number; // in pennies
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

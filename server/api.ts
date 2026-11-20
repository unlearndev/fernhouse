import type { IncomingMessage, ServerResponse } from "node:http";
import type { Order, OrderLine } from "../src/types.ts";
import { addMoney, multiplyMoney, pennies, sumMoney } from "../src/utils/money.ts";
import { customers, orders, products, reviews } from "./data.ts";

const DELIVERY_CHARGE = pennies(399);
const FREE_DELIVERY_FROM = pennies(4000);

type Next = (error?: unknown) => void;

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

async function readJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

export async function api(req: IncomingMessage, res: ServerResponse, next: Next) {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (!url.pathname.startsWith("/api/")) return next();
  const parts = url.pathname.split("/").filter(Boolean).slice(1);

  if (req.method === "GET" && parts[0] === "products" && parts.length === 1) return send(res, 200, products);
  if (req.method === "GET" && parts[0] === "products" && parts.length === 2) {
    const product = products.find((p) => p.id === parts[1]);
    return product ? send(res, 200, product) : send(res, 404, { error: "Product not found" });
  }
  if (req.method === "GET" && parts[0] === "reviews") {
    const productId = url.searchParams.get("productId");
    return send(res, 200, productId ? reviews.filter((r) => r.productId === productId) : reviews);
  }
  if (req.method === "GET" && parts[0] === "customers" && parts.length === 2) {
    const customer = customers.find((c) => c.id === parts[1]);
    return customer ? send(res, 200, customer) : send(res, 404, { error: "Customer not found" });
  }
  if (req.method === "GET" && parts[0] === "orders" && parts.length === 1) {
    const customerId = url.searchParams.get("customerId");
    return send(res, 200, orders.filter((o) => o.customerId === customerId));
  }
  if (req.method === "GET" && parts[0] === "orders" && parts.length === 2) {
    const order = orders.find((o) => o.id === parts[1]);
    return order ? send(res, 200, order) : send(res, 404, { error: "Order not found" });
  }
  if (req.method === "POST" && parts[0] === "orders") {
    const body = await readJson(req);
    const items = (body.items ?? []) as { productId: string; quantity: number }[];
    const lines: OrderLine[] = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) throw new Error(`Unknown product ${item.productId}`);
      return { productId: product.id, name: product.name, price: product.price, quantity: item.quantity };
    });
    const subtotal = sumMoney(lines.map((line) => multiplyMoney(line.price, line.quantity)));
    const delivery = subtotal >= FREE_DELIVERY_FROM ? pennies(0) : DELIVERY_CHARGE;
    const order: Order = {
      id: `FH-${1043 + orders.length - 3}`,
      customerId: "c1",
      placedAt: new Date().toISOString(),
      status: "placed",
      lines,
      delivery,
      total: addMoney(subtotal, delivery),
    };
    orders.unshift(order);
    return send(res, 201, order);
  }
  if (req.method === "POST" && ["returns", "contact", "newsletter", "reviews"].includes(parts[0])) {
    const body = await readJson(req);
    return send(res, 201, { ok: true, received: body });
  }
  return send(res, 404, { error: "Not found" });
}

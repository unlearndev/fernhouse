import type { Order } from "@/types";
import { formatPrice } from "@/utils/money";
import { StatusBadge } from "./ui/StatusBadge";

type OrderSummaryProps = {
  order: Order;
};

export function OrderSummary({ order }: OrderSummaryProps) {
  return (
    <section className="summary">
      <h2>Order {order.id}</h2>
      <p>
        <StatusBadge status={order.status} />
      </p>
      {order.dispatchedAt && <p>Dispatched on {new Date(order.dispatchedAt).toLocaleDateString()}</p>}
      {order.deliveredAt && <p>Delivered on {new Date(order.deliveredAt).toLocaleDateString()}</p>}
      <ul className="lines">
        {order.lines.map((line) => (
          <li key={line.productId}>
            {line.quantity} × {line.name} <span>{formatPrice(line.price * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <p>
        Delivery <span>{order.delivery === 0 ? "Free" : formatPrice(order.delivery)}</span>
      </p>
      <p className="total">
        Total <span>{formatPrice(order.total)}</span>
      </p>
    </section>
  );
}

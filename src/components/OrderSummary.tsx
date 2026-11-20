import { formatDate } from "@/utils/date";
import type { Order } from "@/types";
import { formatPrice, multiplyMoney } from "@/utils/money";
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
      {order.dispatchedAt && <p>Dispatched on {formatDate(new Date(order.dispatchedAt))}</p>}
      {order.deliveredAt && <p>Delivered on {formatDate(new Date(order.deliveredAt))}</p>}
      <ul className="lines">
        {order.lines.map((line) => (
          <li key={line.productId}>
            {line.quantity} × {line.name} <span>{formatPrice(multiplyMoney(line.price, line.quantity))}</span>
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

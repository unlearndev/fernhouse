import type { Order } from "@/types";
import { formatDate } from "@/utils/date";
import { formatPrice } from "@/utils/money";

type OrderConfirmationProps = {
  order: Order;
};

export function OrderConfirmation({ order }: OrderConfirmationProps) {
  return (
    <section className="confirmation">
      <h2>Thanks for your order</h2>
      <p>
        Order {order.id}, placed on {formatDate(order.placedAt)}, for {formatPrice(order.total)}.
      </p>
      <a href={`#/orders/${order.id}`}>View your order</a>
    </section>
  );
}

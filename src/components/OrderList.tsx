import { formatDate } from "@/utils/date";
import type { Order } from "@/types";
import { formatPrice } from "@/utils/money";
import { StatusBadge } from "./ui/StatusBadge";

type OrderListProps = {
  orders: Order[];
};

export function OrderList({ orders }: OrderListProps) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Order</th>
          <th>Placed</th>
          <th>Status</th>
          <th className="num">Total</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>
              <a href={`#/orders/${order.id}`}>{order.id}</a>
            </td>
            <td>{formatDate(new Date(order.placedAt))}</td>
            <td>
              <StatusBadge status={order.status} />
            </td>
            <td className="num">{formatPrice(order.total)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

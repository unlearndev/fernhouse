import { formatDate } from "@/utils/date";
import type { Order } from "@/types";
import { formatPrice } from "@/utils/money";

type OrderListProps = {
  orders: Order[];
};

export function OrderList({ orders }: OrderListProps) {
  return (
    <table className="orders">
      <thead>
        <tr>
          <th>Order</th>
          <th>Placed</th>
          <th>Status</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>
              <a href={`#/orders/${order.id}`}>{order.id}</a>
            </td>
            <td>{formatDate(new Date(order.placedAt))}</td>
            <td className="status">{order.status}</td>
            <td>{formatPrice(order.total)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

import { getOrders } from "@/api/orders";
import { OrderList } from "@/components/OrderList";
import { useData } from "@/hooks/useData";

export function OrdersPage() {
  const orders = useData(getOrders, []);
  if (!orders) return <p className="muted">Loading your orders…</p>;

  return (
    <>
      <h1>Your orders</h1>
      <OrderList orders={orders} />
    </>
  );
}

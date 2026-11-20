import { getOrders } from "@/api/orders";
import { OrderList } from "@/components/OrderList";
import { useData } from "@/hooks/useData";

export function OrdersPage() {
  const orders = useData(getOrders, []);
  if (!orders)
    return (
      <p className="loading">
        <span className="spinner" /> Loading your orders…
      </p>
    );

  return (
    <>
      <header className="page-header">
        <h1>Your orders</h1>
      </header>
      {orders.length === 0 ? (
        <div className="empty">
          <h2>No orders yet</h2>
          <p>When you buy a plant, you'll see the order here.</p>
        </div>
      ) : (
        <OrderList orders={orders} />
      )}
    </>
  );
}

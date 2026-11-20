import { getOrder } from "@/api/orders";
import { OrderSummary } from "@/components/OrderSummary";
import { useData } from "@/hooks/useData";

type OrderPageProps = {
  id: string;
};

export function OrderPage({ id }: OrderPageProps) {
  const order = useData(() => getOrder(id), [id]);
  if (!order) return <p className="muted">Loading your order…</p>;

  return (
    <>
      <a href="#/orders">← Your orders</a>
      <p className="muted">Placed on {new Date(order.placedAt).toLocaleDateString()}</p>
      <OrderSummary order={order} />
    </>
  );
}

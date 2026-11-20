import { ChevronRight } from "lucide-react";
import { getOrder } from "@/api/orders";
import { OrderSummary } from "@/components/OrderSummary";
import { useData } from "@/hooks/useData";

type OrderPageProps = {
  id: string;
};

export function OrderPage({ id }: OrderPageProps) {
  const order = useData(() => getOrder(id), [id]);
  if (!order)
    return (
      <p className="loading">
        <span className="spinner" /> Loading your order…
      </p>
    );

  return (
    <>
      <header className="page-header">
        <div className="crumbs">
          <a href="#/orders">Your orders</a>
          <ChevronRight size={16} strokeWidth={1.75} />
          <h1>{order.id}</h1>
        </div>
      </header>
      <p className="muted">Placed on {new Date(order.placedAt).toLocaleDateString()}</p>
      <OrderSummary order={order} />
    </>
  );
}

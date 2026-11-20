import { useState } from "react";
import { placeOrder } from "@/api/orders";
import { CheckoutForm } from "@/components/CheckoutForm";
import { OrderConfirmation } from "@/components/OrderConfirmation";
import type { BasketItem, Order } from "@/types";
import { basketTotal } from "@/utils/basket";
import { formatPrice } from "@/utils/money";

type CheckoutPageProps = {
  items: BasketItem[];
  onPlaced: () => void;
};

export function CheckoutPage({ items, onPlaced }: CheckoutPageProps) {
  const [order, setOrder] = useState<Order>();

  if (order) return <OrderConfirmation order={order} />;
  if (items.length === 0) return <p className="muted">Your basket is empty.</p>;

  async function handlePlaceOrder() {
    const placed = await placeOrder(items.map((item) => ({ productId: item.product.id, quantity: item.quantity })));
    setOrder(placed);
    onPlaced();
  }

  return (
    <>
      <h1>Checkout</h1>
      <p>You're paying {formatPrice(basketTotal(items))}, including delivery.</p>
      <CheckoutForm onSubmit={handlePlaceOrder} />
    </>
  );
}

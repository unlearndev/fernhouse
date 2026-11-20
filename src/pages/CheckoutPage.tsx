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
  if (items.length === 0)
    return (
      <div className="empty">
        <h2>Your basket is empty</h2>
        <a href="#/" className="button secondary">
          Browse the plants
        </a>
      </div>
    );

  async function handlePlaceOrder() {
    const placed = await placeOrder(items.map((item) => ({ productId: item.product.id, quantity: item.quantity })));
    setOrder(placed);
    onPlaced();
  }

  return (
    <>
      <header className="page-header">
        <h1>Checkout</h1>
      </header>
      <p>You're paying {formatPrice(basketTotal(items))}, including delivery.</p>
      <CheckoutForm onSubmit={handlePlaceOrder} />
    </>
  );
}

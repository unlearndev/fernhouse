import { Button } from "@/components/ui/Button";
import type { BasketItem } from "@/types";
import { basketTotal, deliveryFor, subtotal } from "@/utils/basket";
import { formatPrice, multiplyMoney } from "@/utils/money";

type BasketPageProps = {
  items: BasketItem[];
  onRemove: (productId: string) => void;
};

export function BasketPage({ items, onRemove }: BasketPageProps) {
  if (items.length === 0)
    return (
      <div className="empty">
        <h2>Your basket is empty</h2>
        <a href="#/" className="button secondary">
          Browse the plants
        </a>
      </div>
    );
  const amount = subtotal(items);
  const delivery = deliveryFor(amount);

  return (
    <>
      <header className="page-header">
        <h1>Basket</h1>
      </header>
      <ul className="lines">
        {items.map((item) => (
          <li key={item.product.id}>
            {item.quantity} × {item.product.name} <span>{formatPrice(multiplyMoney(item.product.price, item.quantity))}</span>
            <Button variant="secondary" onClick={() => onRemove(item.product.id)}>
              Remove
            </Button>
          </li>
        ))}
      </ul>
      <p>
        Delivery <span>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
      </p>
      <p className="total">
        Total <span>{formatPrice(basketTotal(items))}</span>
      </p>
      <Button onClick={() => (window.location.hash = "#/checkout")}>Checkout</Button>
    </>
  );
}

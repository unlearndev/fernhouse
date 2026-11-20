import { useEffect, useState } from "react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { AccountPage } from "@/pages/AccountPage";
import { BasketPage } from "@/pages/BasketPage";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { ContactPage } from "@/pages/ContactPage";
import { OrderPage } from "@/pages/OrderPage";
import { OrdersPage } from "@/pages/OrdersPage";
import { ProductPage } from "@/pages/ProductPage";
import { ShopPage } from "@/pages/ShopPage";
import type { BasketItem, Product } from "@/types";

function useHash(): string {
  const [hash, setHash] = useState(window.location.hash || "#/");
  useEffect(() => {
    const update = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return hash;
}

export function App() {
  const hash = useHash();
  const [basket, setBasket] = useState<BasketItem[]>([]);
  const [, page, id] = hash.split("/");

  function addToBasket(product: Product) {
    setBasket((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) return items.map((item) => (item === existing ? { ...item, quantity: item.quantity + 1 } : item));
      return [...items, { product, quantity: 1 }];
    });
  }

  function removeFromBasket(productId: string) {
    setBasket((items) => items.filter((item) => item.product.id !== productId));
  }

  const count = basket.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="header">
        <a href="#/" className="logo">
          Fernhouse
        </a>
        <nav>
          <a href="#/orders">Orders</a>
          <a href="#/account">Account</a>
          <a href="#/contact">Contact</a>
          <a href="#/basket">Basket ({count})</a>
        </nav>
      </header>
      <main className="main">
        {page === "products" && id ? (
          <ProductPage id={id} onAdd={addToBasket} />
        ) : page === "basket" ? (
          <BasketPage items={basket} onRemove={removeFromBasket} />
        ) : page === "checkout" ? (
          <CheckoutPage items={basket} onPlaced={() => setBasket([])} />
        ) : page === "orders" && id ? (
          <OrderPage id={id} />
        ) : page === "orders" ? (
          <OrdersPage />
        ) : page === "account" ? (
          <AccountPage />
        ) : page === "contact" ? (
          <ContactPage />
        ) : (
          <ShopPage onAdd={addToBasket} />
        )}
      </main>
      <footer className="footer">
        <NewsletterForm />
      </footer>
    </>
  );
}

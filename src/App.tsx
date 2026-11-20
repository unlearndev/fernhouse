import { Mail, Package, ShoppingBasket, Sprout, Store, User } from "lucide-react";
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

  const current = (section: string) => (page === section ? "page" : undefined);

  return (
    <div className="app-top">
      <header className="topbar">
        <a href="#/" className="brand">
          <span className="mark">
            <Sprout strokeWidth={1.75} />
          </span>
          Fernhouse
        </a>
        <nav className="nav">
          <a href="#/" aria-current={current("") ?? current("products")}>
            <Store size={16} strokeWidth={1.75} /> Shop
          </a>
          <a href="#/orders" aria-current={current("orders")}>
            <Package size={16} strokeWidth={1.75} /> Orders
          </a>
          <a href="#/account" aria-current={current("account")}>
            <User size={16} strokeWidth={1.75} /> Account
          </a>
          <a href="#/contact" aria-current={current("contact")}>
            <Mail size={16} strokeWidth={1.75} /> Contact
          </a>
        </nav>
        <div className="actions">
          <a href="#/basket" className="button secondary">
            <ShoppingBasket size={16} strokeWidth={1.75} /> Basket ({count})
          </a>
        </div>
      </header>
      <main>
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
    </div>
  );
}

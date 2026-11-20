import { getProducts } from "@/api/products";
import { ProductCard } from "@/components/ProductCard";
import { DeliveryNote } from "@/components/DeliveryNote";
import { useData } from "@/hooks/useData";
import type { Product } from "@/types";

type ShopPageProps = {
  onAdd: (product: Product) => void;
};

export function ShopPage({ onAdd }: ShopPageProps) {
  const products = useData(getProducts, []);
  if (!products)
    return (
      <p className="loading">
        <span className="spinner" /> Loading plants…
      </p>
    );

  return (
    <>
      <header className="page-header">
        <h1>House plants</h1>
      </header>
      <DeliveryNote />
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </>
  );
}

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
  if (!products) return <p className="muted">Loading plants…</p>;

  return (
    <>
      <h1>House plants</h1>
      <DeliveryNote />
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </>
  );
}

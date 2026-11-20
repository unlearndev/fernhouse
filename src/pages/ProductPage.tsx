import { ChevronRight } from "lucide-react";
import { getProduct } from "@/api/products";
import { RestockNote } from "@/components/RestockNote";
import { ReviewForm } from "@/components/ReviewForm";
import { ReviewList } from "@/components/ReviewList";
import { Button } from "@/components/ui/Button";
import { useData } from "@/hooks/useData";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/money";

type ProductPageProps = {
  id: string;
  onAdd: (product: Product) => void;
};

export function ProductPage({ id, onAdd }: ProductPageProps) {
  const product = useData(() => getProduct(id), [id]);
  if (!product)
    return (
      <p className="loading">
        <span className="spinner" /> Loading…
      </p>
    );

  return (
    <>
      <header className="page-header">
        <div className="crumbs">
          <a href="#/">House plants</a>
          <ChevronRight size={16} strokeWidth={1.75} />
          <h1>{product.name}</h1>
        </div>
      </header>
      <section className="product">
        <p>{product.description}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <RestockNote product={product} />
        {product.stock > 0 && <Button onClick={() => onAdd(product)}>Add to basket</Button>}
      </section>
      <section className="section">
        <div className="section-title">
          <h2>Reviews</h2>
        </div>
        <ReviewList productId={product.id} />
      </section>
      <section className="section">
        <div className="section-title">
          <h2>Write a review</h2>
        </div>
        <ReviewForm productId={product.id} />
      </section>
    </>
  );
}

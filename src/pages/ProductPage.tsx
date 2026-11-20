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
  if (!product) return <p className="muted">Loading…</p>;

  return (
    <>
      <a href="#/">← All plants</a>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="price">{formatPrice(product.price)}</p>
      <RestockNote product={product} />
      {product.stock > 0 && <Button onClick={() => onAdd(product)}>Add to basket</Button>}
      <h2>Reviews</h2>
      <ReviewList productId={product.id} />
      <h3>Write a review</h3>
      <ReviewForm productId={product.id} />
    </>
  );
}

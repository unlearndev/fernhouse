import type { Product } from "@/types";
import { formatPrice } from "@/utils/money";
import { Button } from "./ui/Button";

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="card">
      <a href={`#/products/${product.id}`}>
        <h3>{product.name}</h3>
      </a>
      <p className="muted">{product.description}</p>
      <p className="price">{formatPrice(product.price)}</p>
      {product.stock > 0 ? (
        <Button onClick={() => onAdd(product)}>Add to basket</Button>
      ) : (
        <span className="badge">Out of stock</span>
      )}
    </article>
  );
}

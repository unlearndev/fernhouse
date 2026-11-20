import type { Product } from "@/types";
import { formatDate } from "@/utils/date";

type RestockNoteProps = {
  product: Product;
};

export function RestockNote({ product }: RestockNoteProps) {
  if (product.stock > 0) return null;
  if (!product.restockOn) return <p className="banner amber">Out of stock.</p>;
  return <p className="banner amber">Out of stock. Back on {formatDate(product.restockOn)}.</p>;
}

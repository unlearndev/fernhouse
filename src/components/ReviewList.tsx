import { formatDate } from "@/utils/date";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { Review } from "@/types";

type ReviewListProps = {
  productId: string;
};

export function ReviewList({ productId }: ReviewListProps) {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch(`/api/reviews?productId=${productId}`)
      .then((response) => response.json())
      .then(setReviews);
  }, [productId]);

  if (reviews.length === 0) return <p className="muted">No reviews yet.</p>;

  return (
    <ul className="reviews">
      {reviews.map((review) => (
        <li key={review.id}>
          <p>
            <span className="stars" aria-label={`${review.rating} out of 5`}>
              {Array.from({ length: review.rating }, (_, i) => (
                <Star key={i} size={16} strokeWidth={1.75} fill="currentColor" />
              ))}
            </span> {review.author},{" "}
            {formatDate(new Date(review.createdAt))}
          </p>
          <p>{review.body}</p>
        </li>
      ))}
    </ul>
  );
}

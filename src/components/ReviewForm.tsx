import { useState, type FormEvent } from "react";

type ReviewFormProps = {
  productId: string;
};

export function ReviewForm({ productId }: ReviewFormProps) {
  const [rating, setRating] = useState("5");
  const [body, setBody] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (body.trim().length < 10) {
      alert("Please write a few words about the plant.");
      return;
    }
    await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, rating: Number(rating), body }),
    });
    alert("Thanks for your review.");
    setBody("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Rating
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          {["5", "4", "3", "2", "1"].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <label>
        Your review
        <textarea value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      <button type="submit" className="button button-primary">
        Post review
      </button>
    </form>
  );
}

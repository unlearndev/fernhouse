import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    alert("You're signed up.");
    setEmail("");
  }

  return (
    <form className="newsletter" onSubmit={handleSubmit}>
      <label>
        Plant care tips, once a month
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
      </label>
      <button type="submit" className="button button-secondary">
        Sign up
      </button>
    </form>
  );
}

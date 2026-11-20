import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name || !email.includes("@") || !message) {
      alert("Please fill in your name, email and message.");
      return;
    }
    setSending(true);
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
    setSending(false);
    alert("Thanks, we'll be in touch.");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Message
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <button type="submit" className="button button-primary" disabled={sending}>
        {sending ? "Sending…" : "Send"}
      </button>
    </form>
  );
}

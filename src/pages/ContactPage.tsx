import { ContactForm } from "@/components/ContactForm";

export function ContactPage() {
  return (
    <>
      <header className="page-header">
        <h1>Contact us</h1>
      </header>
      <p>Questions about an order or a plant? Send us a message.</p>
      <ContactForm />
    </>
  );
}

"use client";
import { useState } from "react";

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const phone = process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "");
const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!key) {
      if (!email) return setStatus("The form is not set up yet.");
      location.href = `mailto:${email}?subject=${encodeURIComponent("Chatbot enquiry from " + data.name)}&body=${encodeURIComponent(data.message + "\n\nReply to: " + data.email)}`;
      return setStatus("Your email app should open. Press send there.");
    }
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: key, subject: "New chatbot enquiry" }) });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus("Could not send. Please try again, or use email or WhatsApp.");
    }
    setBusy(false);
  }

  return (
    <section id="contact" className="contact">
      <div>
        <h2>Let’s build your chatbot</h2>
        <p>Tell me about your business and what your customers usually ask.</p>
        {email && <p><a href={`mailto:${email}`}>✉ {email}</a></p>}
        {phone && <p><a href={`https://wa.me/${phone}`} target="_blank" rel="noopener">💬 WhatsApp +{phone}</a></p>}
      </div>
      <form onSubmit={send}>
        <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Message<textarea name="message" required rows={4} maxLength={2000} /></label>
        <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}

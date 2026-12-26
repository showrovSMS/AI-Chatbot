"use client";
import { useState } from "react";

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const phone = process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "");
const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const thanksCss = `
.thanks{text-align:center;justify-self:center;align-self:center;animation:pop .6s cubic-bezier(.2,1.4,.4,1)}
.thanks p{margin-inline:auto}
.thanks svg{fill:none;stroke:#8be9ff;stroke-width:3;stroke-linecap:round;filter:drop-shadow(0 0 14px #4f5dff)}
.thanks circle{stroke-dasharray:151;stroke-dashoffset:151;animation:draw .7s .2s forwards}
.thanks path{stroke-dasharray:36;stroke-dashoffset:36;animation:draw .4s .8s forwards}
@keyframes pop{from{opacity:0;transform:scale(.8)}}
@keyframes draw{to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.thanks circle,.thanks path{stroke-dashoffset:0}}
`;

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState("");

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!key) return setStatus("The form is not set up yet. Please contact us by email or WhatsApp.");
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: key, subject: "New chatbot enquiry" }) });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error();
      form.reset();
      setSentTo(data.name);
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
      {sentTo ? (
        <div className="thanks" role="status">
          <style>{thanksCss}</style>
          <svg viewBox="0 0 52 52" width="96" height="96" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l8 8 15-17" /></svg>
          <h3>Thank you, {sentTo}!</h3>
          <p>Your message has been submitted. We will reply to your email.</p>
          <button type="button" className="btn" onClick={() => setSentTo("")}>Send another message</button>
        </div>
      ) : (
      <form onSubmit={send}>
        <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Message<textarea name="message" required rows={4} maxLength={2000} /></label>
        <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
        <p role="status">{status}</p>
      </form>
      )}
    </section>
  );
}

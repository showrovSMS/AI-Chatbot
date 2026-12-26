import Script from "next/script";

const contact = process.env.NEXT_PUBLIC_CONTACT_URL || "mailto:you@example.com";
const css = `
.p{max-width:960px;margin:0 auto;padding:0 20px 120px;line-height:1.65}
.hero{padding:88px 0 56px}
.hero h1{font-size:clamp(2.2rem,6vw,4rem);line-height:1.08;letter-spacing:-.03em;margin:0 0 20px;max-width:14ch}
.hero p{font-size:1.15rem;max-width:52ch}
.cta{display:inline-block;background:#1f4d3a;color:#fff;padding:14px 24px;border-radius:40px;text-decoration:none;font-weight:600}
.row{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:32px;padding:36px 0;border-top:1px solid #cfdad4}
.row h3{margin:0 0 6px}.row p{margin:0}
.end{background:#14201b;color:#eef4f1;border-radius:24px;padding:40px 32px;margin-top:40px}
.end h2{margin-top:0}.end .cta{background:#eef4f1;color:#14201b}
`;

export default function Demo() {
  return (
    <main className="p">
      <style>{css}</style>
      <section className="hero">
        <h1>Experience AI-powered customer support</h1>
        <p>Press “Chat with us” and ask Nova Digital Studio, a fictional business, about services, pricing or timelines. You can ask in English or Bangla.</p>
        <a className="cta" href={contact}>Get a chatbot for your business</a>
      </section>
      <section className="row">
        <div><h3>Answers from your information</h3><p>The assistant is set up to reply from your business details and to say when it doesn’t know.</p></div>
        <div><h3>Available any time</h3><p>Visitors get replies to common questions outside office hours.</p></div>
        <div><h3>One line to install</h3><p>Works with Webflow, WordPress, Shopify and plain HTML sites.</p></div>
      </section>
      <section className="row">
        <div><h3>1. Share your details</h3><p>Services, prices, FAQs and policies.</p></div>
        <div><h3>2. We set up your assistant</h3><p>It learns your information and matches your brand colour.</p></div>
        <div><h3>3. Paste the code</h3><p>Add one script tag and it goes live.</p></div>
      </section>
      <section className="end">
        <h2>Want an AI chatbot for your business?</h2>
        <a className="cta" href={contact}>Let’s build yours</a>
      </section>
      <Script src="/widget.js" data-chatbot-id="nova-demo" data-contact={contact} strategy="afterInteractive" />
    </main>
  );
}

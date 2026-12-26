import Script from "next/script";

export default function Demo() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "64px 20px", lineHeight: 1.6 }}>
      <h1>Experience AI-powered customer support</h1>
      <p>Press Chat and ask Nova Digital Studio, a fictional business, about services, pricing or timelines.</p>
      <h2>How it works</h2>
      <p>Your business information is indexed, the assistant answers from it, and you add it to your site with one script tag. It works with Webflow, WordPress, Shopify and plain HTML.</p>
      <p><a href={process.env.NEXT_PUBLIC_CONTACT_URL || "mailto:you@example.com"}>Want an AI chatbot for your business? Let’s build yours.</a></p>
      <Script src="/widget.js" data-chatbot-id="nova-demo" strategy="afterInteractive" />
    </main>
  );
}

import type { Metadata } from "next";
import Script from "next/script";

const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"}`;
const contact = process.env.NEXT_PUBLIC_CONTACT_URL || "mailto:you@example.com";
const title = "AI Chatbot for Business Websites | Live Demo";
const description = "Try a live AI chatbot that answers from your business information, reads images and PDFs, and installs on any website with one script tag.";

export const metadata: Metadata = {
  metadataBase: new URL(site), title, description,
  alternates: { canonical: "/demo" },
  openGraph: { title, description, url: "/demo", type: "website" },
};

const features = [
  ["💬", "Answers from your business", "Replies using your services, prices and policies, and says when it doesn’t know."],
  ["📎", "Reads images and PDFs", "Visitors can attach a PNG, JPG, WEBP, PDF or text file up to 3 MB and ask about it."],
  ["🎤", "Voice typing", "Speak a question instead of typing, in supported browsers."],
  ["🌐", "Many languages", "Ask in Bangla or English and get a reply in the same language."],
  ["🧩", "Fits any website", "WordPress, Webflow, Shopify, Wix or plain HTML, with one line of code."],
  ["⤓", "Keep the conversation", "Copy an answer or download the whole chat."],
];
const faqs = [
  ["How does it learn my business?", "You send your services, FAQs, prices and policies, and they are indexed for your chatbot."],
  ["How do I install it?", "Paste one script tag before the closing body tag of your site."],
  ["Can it match my brand?", "Yes. The name, welcome message and colour are set for each business."],
];
const ld = { "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

const css = `
body{overflow-x:hidden}.p{max-width:1040px;margin:auto;padding:0 20px 120px;line-height:1.65}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:48px;align-items:center;padding:72px 0}
h1{font-size:clamp(2.3rem,5.5vw,3.8rem);line-height:1.08;letter-spacing:-.03em;margin:0 0 20px}
h2{font-size:1.9rem;letter-spacing:-.02em;margin:64px 0 20px}
.btn{display:inline-block;background:#1f4d3a;color:#fff;padding:14px 26px;border-radius:40px;text-decoration:none;font-weight:600;transition:.2s}
.btn:hover{transform:translateY(-3px);box-shadow:0 10px 24px #1f4d3a55}
.stage{position:relative;height:380px;perspective:900px}
.blob{position:absolute;inset:20px;background:linear-gradient(135deg,#7fd1ae,#1f4d3a);border-radius:42% 58% 63% 37%/45% 40% 60% 55%;animation:morph 9s ease-in-out infinite alternate}
.mock{position:absolute;inset:60px 40px;background:#ffffffe6;border-radius:24px;padding:22px;box-shadow:0 30px 60px #0004;transform:rotateY(-16deg) rotateX(8deg);animation:float 6s ease-in-out infinite;transition:transform .4s}
.stage:hover .mock{transform:none}
.mock p{background:#eef2f0;border-radius:14px;padding:10px 14px;margin:0 0 12px;width:fit-content}
.mock p:nth-child(2){background:#1f4d3a;color:#fff;margin-left:auto}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}
.card{background:#fff;border:1px solid #dbe5df;border-radius:20px;padding:24px;transition:.25s}
.card:hover{transform:translateY(-6px) rotateX(3deg);box-shadow:0 18px 36px #1f4d3a22}
.card span{font-size:28px}.card h3{margin:8px 0}.card p{margin:0}
details{background:#fff;border-radius:14px;padding:16px 20px;margin-bottom:10px}summary{cursor:pointer;font-weight:600}
.end{background:#14201b;color:#fff;border-radius:28px;padding:44px 32px;margin-top:64px}.end h2{margin-top:0}
@keyframes morph{to{border-radius:63% 37% 38% 62%/55% 60% 40% 45%;transform:rotate(12deg)}}
@keyframes float{50%{translate:0 -14px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

export default function Demo() {
  return (
    <main className="p">
      <style>{css}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="hero">
        <div>
          <h1>Experience AI-powered customer support</h1>
          <p>Press “Chat with us” and ask Nova Digital Studio, a fictional business, about its services, pricing or timelines.</p>
          <a className="btn" href={contact}>Get a chatbot for your business</a>
        </div>
        <div className="stage" aria-hidden="true"><div className="blob" /><div className="mock">
          <p>Hi! How can I help?</p><p>How much is a landing page?</p><p>Landing pages start from $600.</p>
        </div></div>
      </section>
      <h2>What the chatbot can do</h2>
      <div className="grid">{features.map(([icon, h, text]) => <article className="card" key={h}><span aria-hidden="true">{icon}</span><h3>{h}</h3><p>{text}</p></article>)}</div>
      <h2>How it works</h2>
      <ol><li>Share your business details.</li><li>We set up and test your chatbot.</li><li>Paste one script tag and go live.</li></ol>
      <h2>Common questions</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <section className="end"><h2>Want an AI chatbot for your business?</h2><a className="btn" href={contact}>Let’s build yours</a></section>
      <Script src="/widget.js" data-chatbot-id="nova-demo" data-contact={contact} strategy="afterInteractive" />
    </main>
  );
}

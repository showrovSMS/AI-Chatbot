import type { Metadata } from "next";
import Script from "next/script";
import Orb, { OpenChat } from "./orb";
import Contact from "./contact";

const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"}`;
const contact = "#contact";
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
html{scroll-behavior:smooth;scroll-padding-top:80px}*{box-sizing:border-box}
body{background:radial-gradient(circle at 85% 0,#cdeede,transparent 40%),#f5f8f6!important}
nav{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;padding:14px 0;backdrop-filter:blur(12px);background:#f5f8f6cc}
nav b{margin-right:auto}nav a{color:inherit;text-decoration:none;font-weight:500}nav a:hover{text-decoration:underline}
.hero{grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
.grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
@media(min-width:900px){.grid{grid-template-columns:repeat(3,1fr)}.card:first-child{grid-column:span 2;background:#1f4d3a;color:#fff}.card:last-child{grid-column:1/-1}}
ol{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:18px;counter-reset:s}
ol li{counter-increment:s;border-top:3px solid #1f4d3a;padding-top:12px}ol li::before{content:counter(s);display:block;font-size:2rem;font-weight:700}
.contact{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:32px;background:#14201b;color:#fff;border-radius:28px;padding:clamp(20px,5vw,48px);margin-top:64px}
.contact h2{margin-top:0}.contact a{color:#a9e6cb;overflow-wrap:anywhere}
.contact label{display:block;margin-bottom:12px}
.contact input,.contact textarea{display:block;width:100%;margin-top:4px;padding:12px;border-radius:12px;border:1px solid #3b5247;background:#1d2e26;color:#fff;font:16px system-ui,sans-serif}
.contact .btn{border:0;background:#a9e6cb;color:#14201b;cursor:pointer;font-size:16px}
@media(max-width:480px){.hero{padding:40px 0}.stage{height:320px}.mock{inset:36px 14px;padding:16px}.blob{inset:12px}}
@keyframes morph{to{border-radius:63% 37% 38% 62%/55% 60% 40% 45%;transform:rotate(12deg)}}
@keyframes float{50%{translate:0 -14px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
html{scroll-behavior:auto;color-scheme:dark}
body{background:radial-gradient(circle at 80% 0,#2a1f6b80,transparent 45%),radial-gradient(circle at 0 40%,#0b4a6b55,transparent 40%),#070812!important;color:#e8eaf6!important}
nav{background:#070812b3}
h1{background:linear-gradient(110deg,#fff 40%,#8be9ff,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent;animation:rise .8s ease-out}
.card,details,.contact,.card:first-child{background:#ffffff0a;border:1px solid #ffffff1a;color:inherit;backdrop-filter:blur(14px)}
@media(min-width:900px){.card:first-child{background:linear-gradient(135deg,#4f46e566,#0891b233)}}
.btn{background:linear-gradient(120deg,#5b5bf0,#8b5cf6);color:#fff;border:0;cursor:pointer;font:600 16px system-ui}
.contact .btn{background:#8be9ff;color:#070812}
.contact input,.contact textarea{background:#0d0f1f;border-color:#ffffff22}
.contact a{color:#8be9ff}
ol li{border-color:#8b5cf6}
.ctas{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.ghost{color:#8be9ff}
.orb{height:clamp(300px,45vw,460px);min-width:0;position:relative}.orb canvas{display:block}
.orb.fallback::after{content:"";position:absolute;inset:20%;border-radius:50%;background:radial-gradient(circle at 30% 30%,#8be9ff,#5b5bf0 45%,#1b1145)}
@supports (animation-timeline:view()){.card,ol li,.contact{animation:rise linear both;animation-timeline:view();animation-range:entry 0% entry 60%}}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

export default function Demo() {
  return (
    <main className="p">
      <style>{css}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Main"><b>Nova Digital Studio</b><a href="#features">Features</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
      <section className="hero">
        <div>
          <h1>Experience AI-powered customer support</h1>
          <p>Press “Chat with us” and ask Nova Digital Studio, a fictional business, about its services, pricing or timelines.</p>
          <p className="ctas"><OpenChat /><a className="ghost" href={contact}>Build your own AI chatbot</a></p>
        </div>
        <Orb />
      </section>
      <h2 id="features">What the chatbot can do</h2>
      <div className="grid">{features.map(([icon, h, text]) => <article className="card" key={h}><span aria-hidden="true">{icon}</span><h3>{h}</h3><p>{text}</p></article>)}</div>
      <h2>How it works</h2>
      <ol><li>Share your business details.</li><li>We set up and test your chatbot.</li><li>Paste one script tag and go live.</li></ol>
      <h2 id="faq">Common questions</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <Contact />
      <Script src="/widget.js" data-chatbot-id="nova-demo" data-contact={contact} data-accent="#5b5bf0" strategy="afterInteractive" />
    </main>
  );
}

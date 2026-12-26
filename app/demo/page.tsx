import type { Metadata } from "next";
import Script from "next/script";
import Orb, { OpenChat } from "./orb";
import Contact from "./contact";
import Fx from "./fx";
import Faq from "./faq";
import "./demo.css";

const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"}`;
const contact = "#contact";
const title = "AI Chatbot for Business Websites | Live Demo";
const description = "Try a live AI chatbot that answers from your business information, reads images and PDFs, and installs on any website with one script tag.";

export const metadata: Metadata = {
  metadataBase: new URL(site), title, description,
  alternates: { canonical: "/demo" },
  openGraph: { title, description, url: "/demo", type: "website" },
};

const faqs = [
  ["Which AI powers this demo?", "It is built on Google Gemini’s free API tier, which has usage limits. Please don’t share private information in the demo."],
  ["Will my chatbot be free to run?", "A small, low-traffic setup may fit within free tiers. Business use usually needs paid hosting or AI usage, and I will explain the costs before we start."],
  ["How does it learn my business?", "You send your services, FAQs, prices and policies, and they are indexed for your chatbot."],
  ["How do I install it?", "Paste one script tag before the closing body tag of your site."],
  ["Can it match my brand?", "Yes. The name, welcome message and colour are set for each business."],
];
const ld = { "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

const panels = [
  ["Ask", "Business knowledge", "Answers come from your services, prices and policies. When something is missing, it is set up to say so."],
  ["PDF", "Files and images", "Visitors attach an image, PDF or text file up to 3 MB and ask about it."],
  ["Talk", "Voice", "Speak a question and listen to the answer, in browsers that support it."],
  ["বাংলা", "Many languages", "Ask in Bangla or English and get a reply in the same language."],
  ["</>", "One script tag", "Paste one line into your site. No rebuild needed."],
  ["Save", "Conversation history", "The chat stays in the visitor’s browser and can be copied or downloaded."],
];

export default function Demo() {
  return (
    <main id="top">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Fx />
      <section className="hero">
        <Orb />
        <h1><span>Your business.</span><span>Now it answers.</span></h1>
        <p>An AI assistant that knows your business and replies to customer questions. Try it with Nova Digital Studio, a fictional company.</p>
        <p><span className="note">Demo built on a free AI API tier</span></p>
        <p className="ctas"><OpenChat /><a href="#contact">Build your AI</a><span className="status">Live demo. Scroll to explore</span></p>
      </section>
      <section id="intro" className="paper">
        <h2 data-r>Same questions, every day?</h2>
        <p data-r>Prices, timelines, services. Let an assistant take the first reply, so you can spend your time on the work.</p>
        <div data-r><OpenChat /></div>
      </section>
      <section id="can" className="rail">
        <div className="track">{panels.map(([art, h, text]) => <article className="panel" key={h}><div className="art" aria-hidden="true">{art}</div><h3>{h}</h3><p>{text}</p></article>)}</div>
      </section>
      <section id="flow">
        <h2 data-r>From your notes to their answer</h2>
        <div className="flow" data-r>
          <div className="node"><b>Knowledge</b>Your business details</div><div className="wire" />
          <div className="node"><b>AI</b>Finds what is relevant</div><div className="wire" />
          <div className="node"><b>Chat</b>Customer gets a reply</div>
        </div>
      </section>
      <section>
        <h2 data-r>Lives where your site lives</h2>
        <div className="sites" data-r>{["Webflow", "WordPress", "Shopify", "Wix", "Custom HTML"].map((n) => <span key={n}>{n}</span>)}</div>
      </section>
      <section id="faq" className="paper faq">
        <h2 data-r>Before you ask</h2>
        <Faq items={faqs} />
      </section>
      <section><h2 data-r>Your website deserves a smarter conversation.</h2></section>
      <Contact />
      <footer>
        <strong>NOVA AI</strong>
        <p className="ctas"><a className="btn" href="#contact">Start your project</a><a href="#top">Back to top</a></p>
        <p>© {new Date().getFullYear()} Nova Digital Studio (demo)</p>
      </footer>
      <Script src="/widget.js" data-chatbot-id="nova-demo" data-contact={contact} data-accent="#4f5dff" strategy="afterInteractive" />
    </main>
  );
}

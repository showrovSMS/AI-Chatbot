"use client";
import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Faq({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(-1);
  return (
    <div onTransitionEnd={(e) => { if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh(); }}>
      {items.map(([q, a], i) => (
        <div key={q} className={open === i ? "qa open" : "qa"}>
          <button id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<span aria-hidden="true">+</span></button>
          <div id={`a${i}`} className="ans" role="region" aria-labelledby={`q${i}`}><div><p>{a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

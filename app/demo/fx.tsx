"use client";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const links = [["#intro", "Idea"], ["#can", "Capabilities"], ["#flow", "System"], ["#faq", "Questions"], ["#contact", "Contact"]];

export default function Fx() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const onScroll = () => setSmall(scrollY > 60);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    const off = () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return off;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const track = document.querySelector<HTMLElement>(".track")!;
      const distance = () => track.scrollWidth - document.documentElement.clientWidth;
      gsap.to(track, { x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: ".rail", pin: true, scrub: 0.6, end: () => "+=" + distance(), invalidateOnRefresh: true } });
    });
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-r]").forEach((el) =>
        gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.to(".hero .orb", { yPercent: 25, scale: 0.8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    });

    const cursor = document.querySelector<HTMLElement>(".cursor")!;
    let magnet: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const hit = (e.target as HTMLElement).closest<HTMLElement>("a,button");
      gsap.to(cursor, { x: e.clientX, y: e.clientY, scale: hit ? 2.6 : 1, opacity: 1, duration: 0.25 });
      if (magnet && magnet !== hit) gsap.to(magnet, { x: 0, y: 0 });
      magnet = hit?.classList.contains("btn") ? hit : null;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        gsap.to(magnet, { x: (e.clientX - r.x - r.width / 2) * 0.15, y: (e.clientY - r.y - r.height / 2) * 0.25 });
      }
    };
    addEventListener("pointermove", move);
    return () => { off(); removeEventListener("pointermove", move); mm.revert(); ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  return (
    <>
      <div className="cursor" aria-hidden="true" />
      <header className={small ? "nav small" : "nav"}>
        <a href="#top" className="mark">NOVA<i />AI</a>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">{open ? "Close" : "Menu"}</button>
      </header>
      <nav id="menu" className={open ? "menu open" : "menu"} aria-label="Main">
        {links.map(([href, name], i) => <a key={href} href={href} style={{ transitionDelay: `${open ? 0.15 + i * 0.06 : 0}s` }} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
    </>
  );
}

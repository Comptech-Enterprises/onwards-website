"use client";

import { useEffect, useRef, useState } from "react";

const TABS = [
  { id: "markets", label: "Locations" },
  { id: "solutions", label: "Solutions" },
  { id: "tour", label: "Connect with Us" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQs" },
];

export default function SubNav() {
  const [active, setActive] = useState<string | null>(null);
  const strip = useRef<HTMLElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    function spy() {
      const line = window.innerHeight * 0.38;
      let best: string | null = null;
      for (const { id } of TABS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line + 60) best = id;
      }
      const hero = document.querySelector(".cp .hero");
      if (hero && hero.getBoundingClientRect().bottom > 140) best = null;
      setActive(best);
    }
    let tick = false;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        spy();
        tick = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", spy);
    spy();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", spy);
    };
  }, []);

  useEffect(() => {
    const c = strip.current;
    const on = active ? links.current[active] : null;
    if (c && on && c.scrollWidth > c.clientWidth) c.scrollTo({ left: on.offsetLeft - 12, behavior: "smooth" });
  }, [active]);

  return (
    <div className="sub-nav">
      <div className="wrap">
        <nav className="tabs" aria-label="On this page" id="tabs" ref={strip}>
          {TABS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className={active === t.id ? "on" : undefined}
              ref={(el) => {
                links.current[t.id] = el;
              }}
              onClick={(e) => {
                const el = document.getElementById(t.id);
                if (!el) return;
                e.preventDefault();
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${t.id}`);
              }}
            >
              {t.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

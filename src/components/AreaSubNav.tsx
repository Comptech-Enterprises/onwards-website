"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "centres", label: "Centres" },
  { id: "clients", label: "Clients" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQs" },
];

export default function AreaSubNav({ hasClients }: { hasClients: boolean }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = sections
      .filter((s) => hasClients || s.id !== "clients")
      .map((s) => s.id);

    function spy() {
      const line = window.innerHeight * 0.38;
      let best: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line + 60) best = id;
      }
      setActive(best);
    }

    let ticking = false;
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => { spy(); ticking = false; });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    spy();
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasClients]);

  const visibleSections = sections.filter(
    (s) => hasClients || s.id !== "clients"
  );

  return (
    <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-[8px] border-b border-[#E4E2DC]">
      <div className="max-w-[1240px] mx-auto px-6 flex items-center gap-4 h-[52px]">
        <nav
          className="flex gap-1 overflow-x-auto flex-1 min-w-0"
          aria-label="On this page"
          style={{ scrollbarWidth: "none" }}
        >
          {visibleSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`whitespace-nowrap text-sm font-medium px-3.5 py-2 rounded-full transition-colors ${
                active === s.id
                  ? "bg-[#111] text-white"
                  : "text-[#6c6a64] hover:text-[#111]"
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

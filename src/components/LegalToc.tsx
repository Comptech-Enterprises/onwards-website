"use client";

import { useEffect, useState } from "react";

export default function LegalToc({
  items,
}: {
  items: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <ol className="space-y-1">
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            className={`flex gap-2 rounded-lg border-l-2 px-3 py-2 text-sm transition-colors ${
              active === item.id
                ? "border-[#d4622b] bg-white font-semibold text-[#1a1a2e] shadow-sm"
                : "border-transparent text-gray-500 hover:text-[#d4622b]"
            }`}
          >
            <span>{i + 1}.</span>
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

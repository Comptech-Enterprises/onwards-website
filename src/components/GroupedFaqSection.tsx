import type { FaqGroup } from "@/data/locations";

export default function GroupedFaqSection({ groups }: { groups: FaqGroup[] }) {
  return (
    <section className="py-9 md:py-[72px] bg-[#F4F3F0]">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="flex flex-col gap-2.5 mb-4 md:mb-8 max-w-[64ch]">
          <span className="text-[13px] font-bold tracking-[0.08em] uppercase text-[#F2561D]">
            FAQs
          </span>
          <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-[#111] tracking-tight leading-[1.08]">
            Frequently Asked Questions
          </h2>
        </div>

        {groups.map((group, gi) => (
          <div key={group.category} className={`max-w-[900px] ${gi < groups.length - 1 ? "mb-9" : ""}`}>
            <h3 className="text-sm font-bold tracking-[0.08em] uppercase text-[#F2561D] mb-1.5">
              {group.category}
            </h3>
            <div className="border-t border-[#E4E2DC] faq-accordion">
              {group.items.map((faq, fi) => (
                <details key={faq.q} open={gi === 0 && fi === 0 ? true : undefined}>
                  <summary>{faq.q}</summary>
                  <p className="text-[#3d3d3a] leading-relaxed pb-5 pr-12 max-w-[68ch]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .faq-accordion details { border-bottom: 1px solid #E4E2DC; }
        .faq-accordion summary {
          display: flex; justify-content: space-between; align-items: center;
          gap: 16px; padding: 18px 0; font-size: 18px; font-weight: 600;
          letter-spacing: -0.01em; cursor: pointer; list-style: none;
        }
        .faq-accordion summary::-webkit-details-marker { display: none; }
        .faq-accordion summary::after {
          content: "+"; font-size: 28px; line-height: 1; font-weight: 400;
          color: #F2561D; transition: transform 0.2s; flex-shrink: 0;
        }
        .faq-accordion details[open] summary::after { transform: rotate(45deg); }
      `}</style>
    </section>
  );
}

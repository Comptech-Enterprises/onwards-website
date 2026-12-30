import Image from "next/image";
import type { ClientLogo } from "@/data/locations";

export default function ClientLogosPanel({
  logos,
  heading,
  subheading,
  areaName,
}: {
  logos: ClientLogo[];
  heading?: string;
  subheading?: string;
  areaName: string;
}) {
  const n = logos.length;
  const cols = n >= 6 ? 3 : n >= 4 ? 3 : n;

  const gridStyle =
    n === 5
      ? { gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }
      : n <= 3
        ? { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }
        : { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` };

  return (
    <section className="py-9 sm:py-10" id="clients">
      <div className="max-w-[1240px] mx-auto px-6">
        <div
          className="rounded-[22px] sm:rounded-[28px] overflow-hidden"
          style={{ background: "linear-gradient(135deg,#1c1c1c 0%,#0a0a0a 100%)" }}
        >
          <div className="grid lg:grid-cols-[0.85fr_1.5fr] gap-5 lg:gap-9 p-6 sm:py-[34px] sm:px-10 items-center">
            <div>
              <span className="text-[13px] font-bold tracking-[0.08em] uppercase text-[#ff7a45]">
                Our Community
              </span>
              <h2 className="mt-2 mb-2.5 text-[clamp(24px,2.6vw,34px)] font-bold text-white tracking-tight leading-[1.08]">
                {heading ?? `Enterprises at ${areaName}`}
              </h2>
              <p className="text-[15.5px] text-white/70">
                {subheading ??
                  `Discover the businesses that call Onward Workspaces in ${areaName} their workplace.`}
              </p>
            </div>

            <ul
              className="grid gap-0 list-none p-0 m-0"
              style={gridStyle}
              aria-label={`Clients at ${areaName}`}
            >
              {logos.map((logo, i) => {
                const isLastCol = n === 5 ? i === 2 || i === 4 : (i + 1) % cols === 0;
                const isBottomRow = n === 5 ? i >= 3 : n <= 3 ? true : i >= n - cols;

                return (
                  <li
                    key={logo.src}
                    className="flex items-center justify-center h-[72px] sm:h-[92px] px-2.5 sm:px-[18px]"
                    style={{
                      gridColumn: n === 5 ? "span 2" : undefined,
                      borderRight: isLastCol ? "none" : "1px solid rgba(255,255,255,0.13)",
                      borderBottom: isBottomRow ? "none" : "1px solid rgba(255,255,255,0.13)",
                    }}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={120}
                      height={logo.height ?? 30}
                      loading="lazy"
                      className="w-auto object-contain"
                      style={{ maxWidth: "82%", maxHeight: logo.height ? `${logo.height}px` : "30px" }}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

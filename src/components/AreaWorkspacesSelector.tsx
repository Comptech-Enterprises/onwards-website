"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import type { AreaDetail } from "@/data/locations";
import { getWorkspacesForArea } from "@/data/workspaces";
import type { WorkspaceUnit } from "@/data/workspaces";
export type { WorkspaceUnit } from "@/data/workspaces";
export { getWorkspacesForArea } from "@/data/workspaces";

function WorkspaceCard({ ws, area, cityBasePath }: { ws: WorkspaceUnit; area: AreaDetail; cityBasePath?: string }) {
  const Heading = ws.cardTag ?? "h3";
  const centreHref = cityBasePath ? `${cityBasePath}/${area.slug}/${ws.centreKey}` : undefined;
  const isManaged = ws.category === "managed";
  const badgeLabel = isManaged ? "Custom-Built" : "Coworking";

  return (
    <li className="bg-white border border-[#E4E2DC] rounded-[22px] overflow-hidden flex flex-col md:flex-row md:items-stretch transition-[border-color,box-shadow] duration-200 hover:border-[#F2561D] hover:shadow-[0_12px_32px_#f2561d24]">
      {/* Image */}
      <div className="relative md:w-[250px] md:shrink-0 h-[150px] md:h-auto md:min-h-[168px] overflow-hidden">
        <Image
          src={ws.img}
          alt={ws.title}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 250px"
          className="object-cover"
        />
        <span className={`absolute left-3.5 top-3.5 text-xs font-bold px-3.5 py-1.5 rounded-full text-white ${isManaged ? "bg-[#111]" : "bg-[#F2561D]"}`}>
          {badgeLabel}
        </span>
      </div>

      {/* Body */}
      <div className="flex-1 p-4 md:py-4 md:px-[22px] grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_auto] md:grid-rows-[auto_auto] gap-y-2.5 md:gap-y-1 md:gap-x-7 items-center"
        style={{ gridTemplateAreas: "unset" }}>

        {/* Title - area t */}
        <Heading className="text-[20px] font-bold tracking-[-0.02em] text-[#111] md:self-end" style={{ gridArea: "auto" }}>
          {ws.cardTitle ?? ws.title}
        </Heading>

        {/* Address - area a */}
        <p className="text-[13.5px] text-[#3d3d3a] md:self-start md:col-start-1 md:row-start-2">
          {ws.copy?.address ?? ""}
        </p>

        {/* Stats - area k */}
        <dl className="border border-[#E4E2DC] rounded-xl overflow-hidden grid grid-cols-[auto_auto] md:row-span-2 md:col-start-2 md:row-start-1">
          <div className="flex flex-col-reverse gap-0.5 px-3.5 py-2">
            <dt className="text-[11.5px] text-[#6c6a64] uppercase tracking-[0.05em]">Seats</dt>
            <dd className="text-[15px] font-bold m-0">{ws.seats}</dd>
          </div>
          <div className="flex flex-col-reverse gap-0.5 px-3.5 py-2 border-l border-[#E4E2DC]">
            <dt className="text-[11.5px] text-[#6c6a64] uppercase tracking-[0.05em]">Price</dt>
            <dd className="text-[15px] font-bold m-0">
              {ws.copy?.price ? (
                <>{ws.copy.price}</>
              ) : (
                "Pricing on Request"
              )}
            </dd>
          </div>
        </dl>

        {/* Buttons - area b */}
        <div className="flex flex-row md:flex-col flex-wrap gap-2 md:row-span-2 md:col-start-3 md:row-start-1">
          <a
            href="#enquire"
            className="inline-flex items-center justify-center min-h-[40px] px-5 rounded-full text-sm font-semibold bg-[#F2561D] border-[1.5px] border-[#F2561D] text-white hover:bg-[#D4430E] hover:border-[#D4430E] transition-colors whitespace-nowrap"
          >
            Connect with Us
          </a>
          {centreHref ? (
            <Link
              href={centreHref}
              prefetch={false}
              className="inline-flex items-center justify-center min-h-[40px] px-5 rounded-full text-sm font-semibold border-[1.5px] border-[#111] text-[#111] hover:bg-[#111] hover:text-white transition-colors whitespace-nowrap"
            >
              Explore This Centre
            </Link>
          ) : (
            <span className="inline-flex items-center justify-center min-h-[40px] px-5 rounded-full text-sm font-semibold border-[1.5px] border-[#111] text-[#111] whitespace-nowrap">
              Explore This Centre
            </span>
          )}
        </div>
      </div>
    </li>
  );
}

export default function AreaWorkspacesSelector({ area, cityBasePath }: { area: AreaDetail; cityBasePath?: string }) {
  const [activeFilter, setActiveFilter] = useState<"all" | "managed" | "coworking">("all");

  const allWorkspaces = useMemo(() => getWorkspacesForArea(area), [area]);

  const managedCount = useMemo(
    () => allWorkspaces.filter((w) => w.category === "managed").length,
    [allWorkspaces]
  );
  const coworkingCount = useMemo(
    () => allWorkspaces.filter((w) => w.category === "coworking").length,
    [allWorkspaces]
  );

  const filteredWorkspaces = useMemo(() => {
    const sorted = [...allWorkspaces].sort((a, b) => {
      if (a.category === b.category) return 0;
      return a.category === "coworking" ? -1 : 1;
    });
    if (activeFilter === "managed") return sorted.filter((w) => w.category === "managed");
    if (activeFilter === "coworking") return sorted.filter((w) => w.category === "coworking");
    return sorted;
  }, [allWorkspaces, activeFilter]);

  const filterBtn = (filter: "all" | "managed" | "coworking", label: string) => (
    <button
      type="button"
      onClick={() => setActiveFilter(filter)}
      aria-pressed={activeFilter === filter}
      className={`min-h-[44px] px-5 rounded-full text-[15px] font-semibold border-[1.5px] cursor-pointer transition-[background,color,border-color] duration-150 ${
        activeFilter === filter
          ? "bg-[#111] border-[#111] text-white"
          : "bg-white border-[#E4E2DC] text-[#111] hover:border-[#111]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <section className="pt-[22px] pb-7" id="centres">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Header row: heading left, filters right */}
        <div className="flex flex-wrap items-center justify-between gap-3.5 gap-x-6 mb-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-[clamp(26px,3vw,36px)] font-bold tracking-[-0.02em] leading-[1.08] text-[#111]" style={{ textWrap: "balance" as never }}>
              {area.centresHeading ?? `Office Space in ${area.name}`}
            </h2>
            {area.centresSubheading && (
              <p className="text-[16px] text-[#3d3d3a]">{area.centresSubheading}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by workspace type">
            {filterBtn("all", "All")}
            {coworkingCount > 0 && filterBtn("coworking", "Coworking")}
            {managedCount > 0 && filterBtn("managed", "Custom-Built")}
          </div>
        </div>

        {/* Centre cards */}
        <ul className="list-none p-0 m-0 flex flex-col gap-3.5">
          {filteredWorkspaces.map((ws) => (
            <WorkspaceCard key={ws.id} ws={ws} area={area} cityBasePath={cityBasePath} />
          ))}
        </ul>

        {/* Amenities chips */}
        {area.amenities && area.amenities.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 gap-x-2.5">
            <b className="text-sm mr-1.5">Workspace Amenities</b>
            {area.amenities.map((a) => (
              <span key={a} className="text-[13px] font-medium px-3 py-[5px] rounded-full bg-[#F4F3F0] border border-[#E4E2DC]">
                {a}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import CityLeadForm from "./CityLeadForm";

interface Props {
  areas: string[];
  teamSizes: string[];
  timelines: string[];
  phoneHref: string;
  phoneLabel: string;
}

export default function EnquiryDrawer({ areas, teamSizes, timelines, phoneHref, phoneLabel }: Props) {
  const [open, setOpen] = useState(false);
  const [area, setArea] = useState(areas[0]);
  const [offer, setOffer] = useState("");
  const lastFocus = useRef<HTMLElement | null>(null);
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const trigger = target?.closest("[data-open]");
      if (!trigger) return;
      lastFocus.current = document.activeElement as HTMLElement | null;
      const a = trigger.getAttribute("data-area");
      setArea(a && areas.includes(a) ? a : areas[0]);
      setOffer(trigger.getAttribute("data-offer") ?? "");
      setOpen(true);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [areas]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => {
        nameRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true });
      }, 120);
      return () => clearTimeout(t);
    }
    lastFocus.current?.focus?.({ preventScroll: true });
  }, [open]);

  return (
    <>
      <div className={`scrim${open ? " on" : ""}`} onClick={() => setOpen(false)} />
      <aside
        className={`drawer${open ? " on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="d-h"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="top-r">
          <div>
            <h2 id="d-h">Find Your Ideal Workspace</h2>
            <p className="sub">Our team will get in touch with you.</p>
          </div>
          <button className="x" type="button" aria-label="Close form" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        {offer && <p className="offer-b on">Offer selected: {offer}</p>}
        <div ref={nameRef}>
          <CityLeadForm
            variant="drawer"
            idPrefix="d"
            areas={areas}
            teamSizes={teamSizes}
            timelines={timelines}
            areaLabel="Preferred area"
            submitLabel="Request Callback"
            area={area}
            onAreaChange={setArea}
            offer={offer}
          />
        </div>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          Or call{" "}
          <a href={phoneHref} style={{ fontWeight: 700, color: "var(--ink)" }}>
            {phoneLabel}
          </a>
        </p>
      </aside>
    </>
  );
}

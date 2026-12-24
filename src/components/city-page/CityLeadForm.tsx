"use client";

import { useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Variant = "hero" | "tour" | "drawer";

interface Props {
  variant: Variant;
  idPrefix: string;
  areas: string[];
  teamSizes: string[];
  timelines?: string[];
  areaLabel: string;
  submitLabel: string;
  area?: string;
  onAreaChange?: (area: string) => void;
  offer?: string;
}

const FIELD_LABELS: Record<string, string> = {
  name: "name",
  phone: "mobile number",
  email: "work email",
};

export default function CityLeadForm({
  variant,
  idPrefix: p,
  areas,
  teamSizes,
  timelines,
  areaLabel,
  submitLabel,
  area,
  onAreaChange,
  offer,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const loadedAt = useRef(Date.now());
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    const missing = Object.keys(FIELD_LABELS).filter((k) => !get(k));
    if (missing.length) {
      const names = missing.map((k) => FIELD_LABELS[k]);
      const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
      setMsg(`Please fill in your ${list}.`);
      (e.currentTarget.elements.namedItem(missing[0]) as HTMLElement | null)?.focus();
      return;
    }

    const requirements = [
      get("area") && `Preferred area: ${get("area")}`,
      get("when") && `Move-in timeline: ${get("when")}`,
      offer && `Offer selected: ${offer}`,
      `Enquiry form: ${variant}`,
    ]
      .filter(Boolean)
      .join(" | ");

    setMsg("");
    setSending(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          teamSize: get("team"),
          heardFrom: "",
          requirements,
          pathname,
          _t: loadedAt.current,
          company_url: get("company_url"),
          "cf-turnstile-response": "",
        }),
      });
      if (res.ok) {
        router.push("/thank-you");
        return;
      }
      const data = await res.json().catch(() => null);
      const first = data?.errors ? (Object.values(data.errors)[0] as string) : "";
      setMsg(first || "Something went wrong. Please try again or call us.");
    } catch {
      setMsg("Something went wrong. Please try again or call us.");
    }
    setSending(false);
  }

  const field = (
    id: string,
    label: string,
    name: string,
    extra: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <div className="fld">
      <label htmlFor={`${p}-${id}`}>
        {label} <span className="req" aria-hidden="true">*</span>
      </label>
      <input id={`${p}-${id}`} name={name} required {...extra} />
    </div>
  );

  const nameField = field("name", "Name", "name", { autoComplete: "name" });
  const phoneField = field("phone", "Mobile number", "phone", { type: "tel", autoComplete: "tel" });
  const emailField = field("email", "Work email", "email", { type: "email", autoComplete: "email" });

  const teamField = (
    <div className="fld">
      <label htmlFor={`${p}-team`}>Team size</label>
      <select id={`${p}-team`} name="team">
        {teamSizes.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
  const areaField = (
    <div className="fld">
      <label htmlFor={`${p}-area`}>{areaLabel}</label>
      <select
        id={`${p}-area`}
        name="area"
        {...(onAreaChange
          ? { value: area, onChange: (e) => onAreaChange(e.target.value) }
          : { defaultValue: "" })}
      >
        {!onAreaChange && <option value="" disabled>Select area</option>}
        {areas.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
  const whenField = timelines && (
    <div className="fld">
      <label htmlFor={`${p}-when`}>Move-in timeline</label>
      <select id={`${p}-when`} name="when">
        {timelines.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );

  return (
    <form className="lead-form" noValidate onSubmit={onSubmit}>
      <input
        type="text"
        name="company_url"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      {variant === "tour" ? (
        <>
          <div className="row2">
            {nameField}
            {phoneField}
          </div>
          {emailField}
          <div className="row2">
            {teamField}
            {areaField}
          </div>
          {whenField}
        </>
      ) : (
        <>
          {nameField}
          {phoneField}
          {emailField}
          <div className="row2">
            {teamField}
            {areaField}
          </div>
          {variant === "drawer" && whenField}
        </>
      )}
      <button className="btn btn-p" type="submit" disabled={sending}>
        {sending ? "Sending…" : submitLabel}
      </button>
      <p className="msg" role="status">
        {msg}
      </p>
    </form>
  );
}

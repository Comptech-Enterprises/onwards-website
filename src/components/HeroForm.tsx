"use client";

import { useState, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Script from "next/script";

function validateFields(fields: { name: string; phone: string }) {
  const errs: Record<string, string> = {};
  const { name, phone } = fields;

  if (!name.trim() || name.trim().length < 2) errs.name = "Enter a valid name";
  else if (/\d/.test(name)) errs.name = "Name should not contain numbers";
  else if (name.trim().length > 100) errs.name = "Name is too long";

  const digits = phone.replace(/\D/g, "");
  if (!digits) errs.phone = "Phone number is required";
  else if (digits.length < 10 || digits.length > 15) errs.phone = "Enter a valid phone number";

  return errs;
}

export default function HeroForm({
  heading = "Find Your Ideal Workspace",
  subtitle,
  cta = "Request Callback",
}: {
  heading?: string;
  subtitle?: string;
  cta?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  const loadedAt = useRef(Date.now());

  const renderTurnstile = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      (window as any).turnstile &&
      turnstileRef.current &&
      turnstileRef.current.childElementCount === 0 &&
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
    ) {
      (window as any).turnstile.render(turnstileRef.current, {
        sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
        size: "invisible",
        callback: (token: string) => setTurnstileToken(token),
      });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const fields = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
    };

    const fieldErrors = validateFields(fields);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          email: "",
          teamSize: String(fd.get("team") || ""),
          interest: String(fd.get("interest") || ""),
          heardFrom: "",
          requirements: "",
          pathname,
          _t: loadedAt.current,
          company_url: fd.get("company_url") || "",
          "cf-turnstile-response": turnstileToken,
        }),
      });

      if (res.ok) {
        router.push("/thank-you");
      } else {
        const data = await res.json().catch(() => null);
        if (data?.errors) {
          setErrors(data.errors);
          setStatus("idle");
        } else {
          setStatus("error");
        }
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field: string) =>
    `w-full min-h-[44px] px-3 py-2.5 border-[1.5px] rounded-[10px] text-[15px] bg-white text-[#111] focus:outline-none focus:border-[#F2561D] transition-colors ${
      errors[field] ? "border-red-400" : "border-[#E4E2DC] hover:border-[#bdbab2]"
    }`;

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="lazyOnload"
        onLoad={renderTurnstile}
      />
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-[20px] p-6 text-center shadow-[0_20px_50px_#0006]"
          >
            <div className="w-12 h-12 mx-auto rounded-full bg-[#F2561D]/10 text-[#F2561D] flex items-center justify-center text-2xl font-bold mb-3">
              ✓
            </div>
            <h2 className="text-lg font-bold text-[#111]">Request Received!</h2>
            <p className="text-[#6c6a64] text-sm mt-1">
              Our team will contact you shortly.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-3 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F2561D] text-white hover:bg-[#D4430E] transition-colors cursor-pointer"
            >
              Submit Another
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={false}
            exit={{ opacity: 0 }}
            className="bg-white rounded-[20px] p-6 flex flex-col gap-3.5 shadow-[0_20px_50px_#0006]"
            id="enquire"
          >
            <div>
              <h2 className="text-[22px] font-bold text-[#111] tracking-[-0.02em]">{heading}</h2>
              {subtitle && <p className="text-sm text-[#6c6a64] mt-1">{subtitle}</p>}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5" noValidate>
              {/* Honeypot */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="h-name" className="text-[13px] font-semibold text-[#111]">Name</label>
                <input
                  id="h-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  className={inputClass("name")}
                  onChange={() => errors.name && setErrors((p) => { const { name: _, ...rest } = p; return rest; })}
                />
                {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="h-phone" className="text-[13px] font-semibold text-[#111]">Mobile number</label>
                <input
                  id="h-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  required
                  inputMode="numeric"
                  className={inputClass("phone")}
                  onKeyDown={(e) => {
                    if (
                      e.key.length === 1 &&
                      !/[\d+\-() ]/.test(e.key) &&
                      !e.ctrlKey && !e.metaKey
                    ) {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    e.target.value = e.target.value.replace(/[^\d+\-() ]/g, "");
                    if (errors.phone) setErrors((p) => { const { phone: _, ...rest } = p; return rest; });
                  }}
                />
                {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex flex-col gap-1">
                  <label htmlFor="h-int" className="text-[13px] font-semibold text-[#111]">I am looking for</label>
                  <select
                    id="h-int"
                    name="interest"
                    className="w-full min-h-[44px] px-3 py-2.5 border-[1.5px] border-[#E4E2DC] rounded-[10px] text-[15px] bg-white text-[#111] hover:border-[#bdbab2] focus:outline-none focus:border-[#F2561D] transition-colors appearance-none cursor-pointer"
                  >
                    <option>Not sure yet</option>
                    <option>Coworking</option>
                    <option>Custom-Built</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="h-team" className="text-[13px] font-semibold text-[#111]">Team size</label>
                  <select
                    id="h-team"
                    name="team"
                    className="w-full min-h-[44px] px-3 py-2.5 border-[1.5px] border-[#E4E2DC] rounded-[10px] text-[15px] bg-white text-[#111] hover:border-[#bdbab2] focus:outline-none focus:border-[#F2561D] transition-colors appearance-none cursor-pointer"
                  >
                    <option>1 to 5</option>
                    <option>6 to 20</option>
                    <option>21 to 50</option>
                    <option>51 to 130</option>
                    <option>130+</option>
                  </select>
                </div>
              </div>

              <div ref={turnstileRef} />

              {(status === "error" || errors._form) && (
                <p className="text-red-500 text-[13px] text-center min-h-[18px]">
                  {errors._form || "Something went wrong. Please try again."}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full min-h-[48px] mt-0.5 rounded-full text-base font-semibold bg-[#F2561D] border-[1.5px] border-[#F2561D] text-white hover:bg-[#D4430E] hover:border-[#D4430E] transition-colors disabled:opacity-70 cursor-pointer"
              >
                {status === "submitting" ? "Processing..." : cta}
              </button>
            </form>

            <p className="text-[13.5px] text-[#6c6a64] text-center">
              Or call <a href="tel:9910668152" className="font-bold text-[#111]">99106 68152</a> or <a href="tel:9217304534" className="font-bold text-[#111]">92173 04534</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

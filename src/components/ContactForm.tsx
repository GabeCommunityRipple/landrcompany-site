"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SITE } from "@/lib/constants";

const schema = z.object({
  name: z.string().min(1, "Required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone required"),
  address: z.string().min(3, "Address required"),
  service: z.string().min(1, "Select a service"),
  message: z.string().default(""),
  website: z.string().default(""),
});
type FormValues = {
  name: string; email: string; phone: string; address: string;
  service: string; message: string; website: string;
};

declare global {
  interface Window {
    google?: any;
    turnstile?: any;
    onTurnstileLoad?: () => void;
  }
}

export default function ContactForm({ defaultService }: { defaultService?: string } = {}) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: "", email: "", phone: "", address: "",
      service: defaultService || "", message: "", website: "",
    },
  });

  const addressRef = useRef<HTMLInputElement | null>(null);
  const [place, setPlace] = useState<{ lat: number | null; lng: number | null; place_id: string | null }>({
    lat: null, lng: null, place_id: null,
  });
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const tsWidgetId = useRef<string | null>(null);
  const [tsToken, setTsToken] = useState("");

  // Google Places
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!key || typeof window === "undefined") return;
    const existing = document.querySelector<HTMLScriptElement>("script[data-gmaps]");
    const init = () => {
      if (!window.google || !addressRef.current) return;
      const ac = new window.google.maps.places.Autocomplete(addressRef.current, {
        componentRestrictions: { country: "us" },
        types: ["address"],
        fields: ["formatted_address", "geometry", "place_id"],
      });
      ac.addListener("place_changed", () => {
        const p = ac.getPlace();
        if (p.formatted_address) setValue("address", p.formatted_address, { shouldValidate: true });
        setPlace({
          lat: p.geometry?.location?.lat?.() ?? null,
          lng: p.geometry?.location?.lng?.() ?? null,
          place_id: p.place_id ?? null,
        });
      });
    };
    if (existing) {
      if (window.google) init();
      else existing.addEventListener("load", init);
    } else {
      const s = document.createElement("script");
      s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places`;
      s.async = true;
      s.defer = true;
      s.dataset.gmaps = "1";
      s.onload = init;
      document.head.appendChild(s);
    }
  }, [setValue]);

  // Turnstile
  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!siteKey || typeof window === "undefined") return;
    const render = () => {
      if (!window.turnstile || !turnstileRef.current || tsWidgetId.current) return;
      tsWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        callback: (t: string) => setTsToken(t),
        "error-callback": () => setTsToken(""),
        "expired-callback": () => setTsToken(""),
      });
    };
    if (window.turnstile) render();
    else {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      s.async = true;
      s.defer = true;
      s.onload = render;
      document.head.appendChild(s);
    }
  }, []);

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...values,
          turnstileToken: tsToken,
          lat: place.lat,
          lng: place.lng,
          place_id: place.place_id,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Submission failed");
      }
      setStatus("ok");
      reset({ service: defaultService || "" });
      setPlace({ lat: null, lng: null, place_id: null });
      if (window.turnstile && tsWidgetId.current) window.turnstile.reset(tsWidgetId.current);
      setTsToken("");
    } catch (e) {
      setStatus("error");
      setErrorMsg(e instanceof Error ? e.message : "Something went wrong");
    }
  };

  if (status === "ok") {
    return (
      <div className="rounded-lg bg-green-50 border border-green-200 p-6 text-green-900">
        <h3 className="text-lg font-semibold">Thanks — we got your request!</h3>
        <p className="mt-1 text-sm">We&apos;ll be in touch shortly to schedule your estimate.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        {...register("website")}
        style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
        aria-hidden="true"
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name")} className={inputClass} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input type="tel" {...register("phone")} className={inputClass} />
        </Field>
      </div>

      <Field label="Email" error={errors.email?.message}>
        <input type="email" {...register("email")} className={inputClass} />
      </Field>

      <Field label="Property address" error={errors.address?.message}>
        <input
          {...register("address")}
          ref={(el) => { register("address").ref(el); addressRef.current = el; }}
          className={inputClass}
          placeholder="Start typing address..."
          autoComplete="off"
        />
      </Field>

      <Field label="Service needed" error={errors.service?.message}>
        <select {...register("service")} className={inputClass}>
          <option value="">Select a service…</option>
          {SITE.services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </Field>

      <Field label="Tell us about the project (optional)">
        <textarea {...register("message")} rows={4} className={inputClass} />
      </Field>

      <div ref={turnstileRef} />

      {status === "error" && (
        <div className="text-red-600 text-sm">{errorMsg}</div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Request Free Estimate"}
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary";

function Field({
  label, error, children,
}: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-800">{label}</span>
      <div className="mt-1">{children}</div>
      {error && <span className="text-xs text-red-600 mt-1 block">{error}</span>}
    </label>
  );
}

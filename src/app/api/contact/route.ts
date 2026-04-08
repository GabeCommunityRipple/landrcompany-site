import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase";
import { checkRateLimit } from "@/lib/rate-limit";
import { buildLeadEmailHtml, buildLeadSubject } from "@/lib/lead-email";
import { SITE } from "@/lib/constants";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  phone: z.string().min(7).max(40),
  address: z.string().min(3).max(300),
  service: z.string().min(1).max(80),
  message: z.string().max(4000).optional().default(""),
  website: z.string().optional().default(""), // honeypot
  turnstileToken: z.string().optional().default(""),
  lat: z.number().nullable().optional(),
  lng: z.number().nullable().optional(),
  place_id: z.string().nullable().optional(),
});

async function verifyTurnstile(token: string, ip: string) {
  if (!process.env.TURNSTILE_SECRET_KEY) return true; // skip in dev
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: ip,
    }),
  });
  const data = (await res.json()) as { success?: boolean };
  return !!data.success;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const rl = checkRateLimit(ip, 3, 60 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }

  let body: unknown;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission", details: parsed.error.flatten() }, { status: 400 });
  }
  const data = parsed.data;

  // Honeypot — silently accept
  if (data.website) return NextResponse.json({ ok: true });

  // Turnstile
  const ok = await verifyTurnstile(data.turnstileToken, ip);
  if (!ok) return NextResponse.json({ error: "Verification failed" }, { status: 400 });

  // Save to Supabase
  try {
    const { error } = await supabaseAdmin.from("leads").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
      service: data.service,
      message: data.message || null,
      source: SITE.domain,
      lat: data.lat ?? null,
      lng: data.lng ?? null,
      place_id: data.place_id ?? null,
    });
    if (error) console.error("supabase insert error", error);
  } catch (e) {
    console.error("supabase exception", e);
  }

  // Email via Resend (wrapped — never block lead capture)
  try {
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || `noreply@${SITE.domain}`,
        to: [process.env.CONTACT_EMAIL || SITE.email],
        bcc: [
          process.env.CONTACT_BCC_1 || "gabe@fulldeckagency.com",
          process.env.CONTACT_BCC_2 || "help@skyruler.com",
        ],
        replyTo: data.email,
        subject: buildLeadSubject(data),
        html: buildLeadEmailHtml(data),
      });
    }
  } catch (e) {
    console.error("resend send failed", e);
  }

  return NextResponse.json({ ok: true });
}

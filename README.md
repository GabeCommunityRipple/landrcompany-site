# L & R Company — Website

Next.js 16 / React 19 / Tailwind v4 rebuild of landrcompany.com.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4 (brand colors in `src/app/globals.css` under `@theme`)
- Supabase (shared project, `leads` table with `source=landrcompany.com`)
- Resend (custom domain `landrcompany.com`)
- Cloudflare Turnstile (managed mode)
- react-hook-form + zod validation
- Google Places autocomplete + Maps Static / Street View embedded in lead emails
- lucide-react icons

## Local dev

```bash
cp .env.example .env.local
# fill in all env vars
npm install
npm run dev
```

## Required env vars

See `.env.example`. Apply to Production, Preview, and Development in Vercel.

## Contact form flow

`POST /api/contact`:
1. Rate limit — 3/hr per IP (in-memory, keyed by `x-forwarded-for`)
2. Zod schema validation
3. Honeypot `website` field → silent success, drop
4. Turnstile token verified server-side
5. Insert into Supabase `leads` with `source=landrcompany.com`, plus `lat`, `lng`, `place_id`
6. Send Resend email with satellite + Street View images and Estimator Tools links
   - `replyTo: customer` (current Resend SDK uses camelCase — the earlier `reply_to` lesson is now out of date)
   - `bcc`: `gabe@fulldeckagency.com` + `help@skyruler.com`
   - Subject: `[Lead] LandR - {name} - {service}`
   - Wrapped in try/catch so email failure never blocks lead capture

## Preserved legacy URLs

- `/` — homepage
- `/landscaping-services`
- `/our-services31a031a8`
- `/locations`
- `/newpage` (Charlottesville)
- `/newpagecca054cb` (Gordonsville)
- `/contact`
- `/schedule-a-service`

All listed in `src/app/sitemap.ts`.

## Images

Copied to `public/images/`:
- `logo.png` — horizontal logo
- `logo-icon.png` — square icon

**TODO — copy manually from `../Website/Images/`** (the automated copy hit a FUSE `Resource deadlock avoided` error inside the sandbox):

- `landrstock2.png` → `public/images/hero.png`
- `landrstock3.png` → `public/images/landscaping.png`
- `landrstock4.png` → `public/images/hardscaping.png`
- `treedown1small.jpg` → `public/images/tree-service.jpg`
- `lanr7stock.jpg` → `public/images/lawncare.jpg`

Also add `og-image.jpg` (1200×630) to `public/images/`.

## Supabase `leads` table

Shared across all Full Deck sites. Required columns:

```
id           uuid pk
created_at   timestamptz default now()
name         text
email        text
phone        text
address      text
service      text
message      text
source       text    -- 'landrcompany.com'
lat          float8  nullable
lng          float8  nullable
place_id     text    nullable
```

## Deployment checklist

1. **Google Cloud** — new project → enable Maps JS, Places, Maps Static, Street View → create:
   - Browser key (referrer-restricted: `*.landrcompany.com/*`, `landrcompany.com/*`, `*.vercel.app/*`, `localhost:3000/*`)
   - Server key (no referrer / IP-restricted; Maps Static + Street View only)
   - Budget alert at $20/mo
2. **Cloudflare Turnstile** — new widget, managed mode, hostnames `landrcompany.com`, `www.landrcompany.com`
3. **Resend** — verify root `landrcompany.com` (DKIM/SPF green) BEFORE launch
4. **Supabase** — confirm `leads` table exists with all columns
5. `git init && git add . && git commit -m "initial"` → push → import to Vercel → paste env vars → deploy
6. **Cloudflare DNS** — transfer to Full Deck account → add Vercel A + CNAME records

## Pre-launch QA

Incognito on production URL:

- [ ] All legacy URLs load (no 404s)
- [ ] Address autocomplete works
- [ ] Test lead → Supabase row has `lat`, `lng`, `place_id`
- [ ] Lead email arrives at `landrcompany1@gmail.com`
- [ ] BCCs arrive at gabe@ and help@skyruler.com
- [ ] Email has satellite + Street View + 4 estimator links
- [ ] Reply goes to customer email, not noreply
- [ ] 4 rapid submits → 4th is rate-limited
- [ ] Turnstile widget visible
- [ ] Honeypot filled via devtools → "succeeds" but no Supabase row
- [ ] Mobile responsive
- [ ] Lighthouse SEO 95+
- [ ] `/sitemap.xml` and `/robots.txt` accessible

## Skyruler handoff

Gmail filters:
- `subject:[Lead] LandR` → label `LandR Leads`
- `subject:[Lead]` → label `All Estimates`

## Notes

- `npx tsc --noEmit` passes clean
- Brand colors live in `src/app/globals.css` under `@theme` (Tailwind v4). Use `bg-primary`, `text-primary`, `bg-secondary` etc.
- `lucide-react` pinned to ^0.469.0 for React 19 compatibility

# IDENTITY.md — spiral-landing

## What This Is
- **Name:** spiral-landing
- **Type:** Marketing + SEO site for Spiral (mood + behavior correlation tracker)
- **Stack:** Next.js 14 app router + TypeScript + Tailwind
- **Deploy:** Replit (port 5000, bind 0.0.0.0)
- **Status:** v1 build 2026-04-18

## Purpose
Drive traffic to waitlist. Product is a daily check-in app that finds hidden correlations in your own data (mood, sleep, alcohol, exercise, coffee, phone usage, etc.).

## Sections (v1)
1. **Hero** — "Find the patterns you can't see yourself." Subhead about AI finding correlations in your own data. CTA: Join waitlist.
2. **Why Spiral** — 3 cards: *You log, it correlates* / *Insights you can't derive alone* / *Your data is the moat.*
3. **Example insights** — 3 static example cards framed as anonymized user insights. E.g. "Anxious mornings correlate 3x with drinks the night before." "Sleep drops 40 min when phone charges in bedroom." "Mood tracks strongly with steps >8000." Clearly labeled "example insight."
4. **How it works** — 3 steps: Pick what to track → Daily 30-second check-in → Weekly insight report.
5. **Waitlist form** — email POST to `/api/waitlist` → append to `data/waitlist.jsonl`. Return `{ok:true}`. Show success state.
6. **Footer** — disclaimer: "Spiral is self-knowledge tooling, not a medical device. Not a diagnostic."

## Tech config
- Next.js 14 app router, TypeScript strict, Tailwind. Dark-mode-only palette: bg `#0a0a0a`, ink `#f5f5f5`, accent `#6366f1` (indigo for Spiral).
- `package.json`: `"dev": "next dev -H 0.0.0.0 -p 5000"` and `"start": "next start -H 0.0.0.0 -p 5000"`.
- `.replit`: `run = "npm run dev"`, `[[ports]] localPort = 5000, externalPort = 80`.
- `replit.nix`: `{ pkgs }: { deps = [ pkgs.nodejs_20 pkgs.nodePackages.typescript ]; }`.

## Non-negotiables
- **No medical claims.** Not a replacement for therapy or diagnostics.
- **No fake testimonials or user counts.** Example insights are labeled as examples.
- **Mobile-first responsive.**
- **Lighthouse mobile perf > 90.**
- **No emojis in code, copy, or UI.**
- **No fabricated statistics.** Any numbers must be labeled as illustrative.

## Verification
`npm install` clean → `npm run build` exit 0 → `npm run dev`, curl localhost:5000 returns 200 with hero h1 text.

## File conventions
- `app/` (layout, page, api/waitlist/route.ts)
- `components/` (Hero, WhyCards, ExampleInsights, HowItWorks, Waitlist, Footer)
- No `content/` directory needed (copy is inline)

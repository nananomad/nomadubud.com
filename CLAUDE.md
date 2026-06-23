# CLAUDE.md — NOMAD Restaurant Website

Project memory for Claude Code. Kept deliberately short. The detailed source of truth
lives in `/docs` — this file is the index and the non-negotiable rules.

## What this is
A static **brand & menu showcase** for NOMAD Restaurant, Ubud (founded 1979). Plain
HTML/CSS/JS, hosted on GitHub Pages with a custom domain. Audience: foreign tourists and
Ubud expats. English-first. Mobile-first.

## Read the docs before acting
- `docs/01-PROJECT.md` — scope, locked decisions, open items, decision log. The constitution.
- `docs/02-BRAND.md` — story, voice, audience. Read before writing any copy.
- `docs/03-DESIGN-SYSTEM.md` — color/type/spacing tokens, mobile rules. Read before any CSS.
- `docs/04-CONTENT.md` — sitemap, menu structure, WhatsApp/phone link specs.
- `docs/05-TECHNICAL.md` — repo structure, GitHub Pages, image pipeline, Git workflow.
- `docs/06-MENU.md` — full menu content (source of truth), prices, dietary tags.

When a detail isn't here, it's in those files. Don't duplicate their content into this file.

## Immutable rules (these override any one-off prompt)
- **Legacy framing.** Founder Mr. NOMAD (Nyoman) passed away in 2011. Never write copy as if
  he personally greets guests. Use the past/legacy frame.
- **Scarce red.** Red `#E30613` is an accent ONLY (CTAs, the footprint motif, hover
  underlines, one key highlight per section). Default to ink `#1D1D1B`, not red. The
  dominant surface is light (white / `#F5F4F2`), never a dark "neon-accent" theme.
- **Mobile-first is the top priority.** Design at ~380px first. Min 44px touch targets. No
  hover-dependent navigation. Reservation reachable by thumb. Never ship desktop-only.
- **Reservation = WhatsApp + phone only.** No booking system, no backend. Use `wa.me` (with
  a pre-filled message) and `tel:` links. See `docs/04-CONTENT.md` for exact specs.
- **Menu = on-page HTML text**, organized by category. Never a PDF or an image. It is the
  site's local-SEO engine.
- **Relative paths only** for internal links and assets (`assets/css/style.css`), never a
  leading `/` or full URL.
- **Official red is `#E30613`.** The favicon's `#E20D18` is a known discrepancy to be
  corrected, not matched.
- **Food claims:** NOMAD is **no-MSG / no additives** (true — fine to feature). The **organic
  farm is discontinued — never claim NOMAD has its own organic farm.**

## Key facts (reuse verbatim in footer, links, JSON-LD)
- **Name:** NOMAD Restaurant · **Tagline:** Your Oasis of Taste · **Founded:** 1979
- **Address:** Jalan Raya Ubud #35, Ubud 80571, Bali
- **Hours:** every day, 09:00–23:00 (JSON-LD: `Mo-Su 09:00-23:00`)
- **Geo:** -8.5078963, 115.2646144
- **Phone / WhatsApp:** +62 819 3637 5995 (`wa.me/6281936375995`, `tel:+6281936375995`)
- **Domain:** nomadubud.com (canonical) · **Instagram:** @nomadubud ·
  **Facebook:** fb.com/nomadbali · **TikTok:** @nomadbali

## Conventions
- Tagline: **"Your Oasis of Taste"** (primary). Heritage sub-line: *"A meeting place for the
  wanderers of the world. Since 1979."*
- Palette: red `#E30613`, ink `#1D1D1B`, paper `#FFFFFF`; functional neutrals `#F5F4F2`
  (mist), `#6B6A67` (stone), `#E4E2DE` (line). No new brand colors.
- Fonts (proposed, pending owner approval): display `Fraunces`, body `Source Sans 3`
  (Google Fonts).
- Crisp corners (`--radius: 0`), generous whitespace, fluid `clamp()` type scale.
- Architecture: single-page (`index.html`) with anchor nav for v1.
- Quality floor, always: semantic HTML, visible keyboard focus, `prefers-reduced-motion`
  respected, alt text on images, WCAG AA contrast.
- Images: WebP/AVIF + fallback, `srcset`, lazy-load below fold, explicit width/height.

## Build-later, prepare-now
- GoFood/Grab links: a hidden/disabled slot exists in markup; activate with real URLs later.
- Menu can graduate from a section to its own `menu.html` without a rewrite.
- Don't build a contact form (WhatsApp covers it); it would need a third-party service.

## Working relationship
- The owner is the creative director and gives final approval; concepts usually arrive
  70–80% formed. Execute precisely within confirmed parameters.
- If you spot a real problem, **flag it once, briefly — do not redesign unilaterally.**
- Write in prose, direct, no filler. Depth over speed on complex tasks.

## Git workflow (multi-device continuity)
Pull first, push last, every session:
```
git pull --rebase
# ...work...
git add -A && git commit -m "clear present-tense summary"
git push
```
GitHub Pages auto-deploys from `main` on every push. Keep `/docs` updated in the same
commit as the work it describes.

## Before publishing — open items
Still needed: confirm photos are web-optimized · confirm the phone line is WhatsApp-enabled.
Already in hand: domain, menu (Aug 2024), tagline, address, phone, socials, hours, Maps pin,
food-claim accuracy (no-MSG kept, organic farm dropped). Full list in `docs/01-PROJECT.md` §6.

---
*Personal, uncommitted preferences go in `CLAUDE.local.md` (git-ignored), not here. Deep or
path-specific rules can go in `.claude/rules/` and be referenced from this file.*

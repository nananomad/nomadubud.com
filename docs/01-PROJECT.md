# 01 — Project Instruction

The constitution of this project. When a decision is unclear, this document settles it.
When something here changes, update it and note the change in the log at the bottom.

---

## 1. What we are building

A **brand & menu showcase** website for NOMAD Restaurant, Ubud. Its single job is to make
a first-time visitor understand who NOMAD is, want to eat there, see what's on the menu,
and reach out to reserve — all from a phone, in under a minute.

It is **not** an e-commerce site, not a booking system, and not a blog. Keeping the scope
this tight is a deliberate strength, not a limitation.

## 2. Who it is for

Foreign tourists and Ubud expats. English-first. Mostly on mobile, often on the move,
often discovering NOMAD through Google Maps or a search like "best lunch Ubud."
Full personas in [02-BRAND.md](02-BRAND.md).

## 3. Goals, in priority order

1. **Communicate the brand** — the 1979 heritage and the nomad spirit, told with quiet pride.
2. **Show the menu** — as readable on-page content, so search engines can index every dish.
3. **Make reaching out effortless** — one-tap WhatsApp and phone, reachable by thumb.
4. **Load fast on a phone** — even on a so-so mobile connection in Ubud.

## 4. Locked decisions

These were settled during the project audit. They are not re-opened without a reason.

- **Positioning:** casual lunch & dinner; local + Asian fusion + Western.
- **Audience:** foreign tourists & Ubud expats; site language is English.
- **Reservation:** WhatsApp + phone only. No online booking system.
- **Menu:** on-page HTML content, not a PDF or image.
- **Delivery:** none by NOMAD yet. Prepare an inactive slot for GoFood & Grab links.
- **Visual direction:** editorial heritage — see [03-DESIGN-SYSTEM.md](03-DESIGN-SYSTEM.md).
- **Palette:** red `#E30613`, near-black `#1D1D1B`, white `#FFFFFF` (functional neutrals
  derived from these; see design system).
- **Stack:** plain HTML / CSS / JavaScript. No framework.
- **Hosting:** GitHub Pages + the existing custom domain.
- **Release:** ship the core version first; iterate from there.

## 5. Design-for-the-known-future (build later, prepare now)

We do not build these now, but we leave room so there is no rework later:

- **GoFood / Grab links** — a prepared, hidden/disabled area in the layout. Activated by
  swapping in real URLs when ready.
- **Menu as its own page** — for v1 the menu lives as a section. If it grows large, it
  graduates to a dedicated page. Content is structured to allow this without a rewrite.
- **Contact form** — not needed for v1 (WhatsApp covers it). If ever needed, it requires a
  third-party service (e.g. Formspree) because GitHub Pages is static-only.

## 6. Open items — inputs still needed from the owner

Nothing here blocks us from starting structure and design. These are needed before the
site goes **live**. Marked `[ ]` until provided.

- [x] **Domain name** — `nomadubud.com` (apex canonical; `www` redirects to it). Locked in `CNAME`.
- [ ] **WhatsApp number** to confirm — menu lists **+62 819 3637 5995**; confirm this line
      is WhatsApp-enabled (used for the `wa.me` link).
- [x] **Phone number** — **+62 819 3637 5995** (from menu).
- [x] **Menu content** — provided (printed menu, August 2024). See [06-MENU.md](06-MENU.md).
      Confirm still current before launch.
- [x] **Operating hours** — Open every day, **09:00–23:00** (confirmed; corrects the 2014
      "until midnight" claim).
- [ ] **Photo web-status** — confirm photos are web-optimized (WebP/AVIF, compressed,
      multiple sizes) or hand over the high-res originals for processing during build.
- [x] **Legacy copy facts** — organic farm **discontinued** (do not claim it); **no-MSG**
      remains true and is kept as a selling point. See [02-BRAND.md](02-BRAND.md) §3.
- [x] **Address** — **Jalan Raya Ubud #35, Ubud 80571, Bali** (from menu). Maps pin still needed.
- [x] **Google Maps** — listing pinned; coordinates **-8.5078963, 115.2646144**.
- [x] **Social media handles** — Instagram **@nomadubud**, Facebook **fb.com/nomadbali**,
      TikTok **@nomadbali**.
- [x] **Domain** — resolved: **nomadubud.com** is the canonical web address.

## 7. Flags raised during the audit (resolved or noted)

- **Legacy framing:** Mr. NOMAD (Nyoman) passed away in 2011. All copy is written in a
  *legacy* frame ("NOMAD was founded by…"), never as if he personally greets guests.
- **"Free wifi" is not a selling point** in 2026 (it's expected). The *wartel* history,
  however, is kept as a strong heritage detail.
- **Red hex unification:** the favicon uses `#E20D18`; the logos use `#E30613`. We adopt
  **`#E30613`** as the single official red across all assets. The favicon can be corrected
  when convenient.

## 8. Roles

- **Owner / creative director:** sets concept, gives final approval. Concept usually
  arrives 70–80% formed; execution stays within confirmed parameters.
- **Build / execution:** precise execution within those parameters. Potential issues are
  flagged briefly before proceeding, not redesigned unilaterally.

## 9. Decision log

| Date | Decision | Note |
|---|---|---|
| (audit) | Scope = brand & menu showcase | Confirmed by owner |
| (audit) | Reservation via WhatsApp + phone | No booking system |
| (audit) | Menu as on-page content | For local SEO |
| (audit) | GitHub Pages, custom domain | "See how it develops" |
| (audit) | Core version first | Iterate afterward |
| (audit) | Official red = `#E30613` | Favicon `#E20D18` to be corrected |
| (audit) | Domain = `nomadubud.com` | Apex canonical; `www` redirects to apex |
| (menu) | Menu received (Aug 2024) | Transcribed to `docs/06-MENU.md` |
| (menu) | Tagline = "Your Oasis of Taste" | From printed menu; supersedes drafts |
| (menu) | Address/phone/socials confirmed | Jl. Raya Ubud #35; +62 819 3637 5995 |
| (fix) | Domain discrepancy resolved | `nomadubud.com` is canonical |
| (fix) | Socials confirmed | IG `@nomadubud` · FB `fb.com/nomadbali` · TikTok `@nomadbali` |
| (fix) | Hours = daily 09:00–23:00 | Corrects 2014 "until midnight" |
| (fix) | Maps pinned | Geo -8.5078963, 115.2646144 |
| (fix) | Organic farm discontinued | Must not be claimed in copy |
| (fix) | No-MSG retained | Kept as an honest selling point |

*Add new rows as decisions are made. This is how a future session learns why things are
the way they are.*

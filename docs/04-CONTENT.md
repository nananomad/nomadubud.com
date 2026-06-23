# 04 — Content & Structure

The sitemap, the page-by-page plan, the menu structure, and the exact link specs.

---

## 1. Architecture: single-page, anchored

For the core version, **one scrolling page** with anchor navigation. This is the best fit
for the audience (mobile, fast, no clicks-between-pages), the simplest to host on GitHub
Pages, and the easiest to maintain. The menu can graduate to its own page later if it grows
large (see [01-PROJECT.md](01-PROJECT.md) §5).

```
HOME (index.html)
├── Hero            #top      — photo + heritage/nomad thesis + Reserve action
├── Story           #story    — the 1979 / wartel / legacy narrative
├── Menu            #menu      — on-page, by category (the SEO engine of the site)
├── Visit           #visit     — hours, address, Google Maps
├── Reserve         #reserve   — WhatsApp + phone block
└── Footer                     — logo, hours, address, socials, [hidden GoFood/Grab slot]
```

## 2. Page-by-page plan

**Hero (`#top`).** One strong image (venue or signature dish). Headline = the thesis: the
nomad spirit / a meeting place since 1979. One short supporting line. One red **Reserve**
action. Nothing else competing.

**Story (`#story`).** The narrative from [02-BRAND.md](02-BRAND.md), in a readable prose
column. Lead with the wartel/meeting-place idea. Legacy framing throughout. One or two
photos. This is where the brand earns trust.

**Menu (`#menu`).** Real HTML text, organized by category. This is what ranks in search for
"vegetarian lunch Ubud," "nasi campur Ubud," etc. Structure in §3 below.

**Visit (`#visit`).** The essentials, scannable at a glance:
- **Hours:** Open every day, **09:00–23:00**.
- **Address:** Jalan Raya Ubud #35, Ubud 80571, Bali.
- **Map:** link to the Google Maps listing, and/or an embedded map. Coordinates:
  **-8.5078963, 115.2646144**.
  - Clickable link (the listing): use the full Google Maps place URL provided by the owner.
  - No-API-key embed (works on static GitHub Pages):
    `https://maps.google.com/maps?q=-8.5078963,115.2646144&z=17&output=embed` in an
    `<iframe loading="lazy">`.

For JSON-LD `openingHours`, use: `Mo-Su 09:00-23:00`. Geo: `latitude -8.5078963,
longitude 115.2646144`.

**Reserve (`#reserve`).** The WhatsApp + phone block. Spec in §4. Warm one-liner inviting
the guest to get in touch for a table, a dinner, or a special arrangement.

**Footer.** Logo (icon), hours, address, social links (Instagram **@nomadubud**, Facebook
**fb.com/nomadbali**, TikTok **@nomadbali**), and the prepared but hidden GoFood/Grab area (§5).

## 3. Menu structure

Each item is plain, indexable text. A clean, repeatable pattern:

```
Category (e.g. Breakfast / Salads / Local / Asian / Western / Drinks)
  └── Item name
      Short description (one line, optional)
      Price
      [tags: vegetarian / vegan / spicy — optional]
```

Notes:
- Keep descriptions short and specific; they double as SEO text.
- Mark dietary tags where useful — the audience asks for them.
- Prices and items are **owner-provided** `[NEEDED]`.
- Built so the whole menu block can move to its own `menu.html` later without a rewrite.

## 4. Reservation link specs (WhatsApp + phone)

No backend. Both are plain links — they work on a static GitHub Pages site.

**WhatsApp** — pre-fill an opening message so a hesitant foreign guest doesn't face a blank
chat. Number in full international format, digits only, no `+` or spaces:

```html
<a href="https://wa.me/6281936375995?text=Hi%20NOMAD%2C%20I%27d%20like%20to%20reserve%20a%20table%20for%20"
   target="_blank" rel="noopener">Reserve via WhatsApp</a>
```

The pre-filled text decodes to: *"Hi NOMAD, I'd like to reserve a table for "* — leaving the
guest to finish with their party size and time. Number `6281936375995` is from the menu
(+62 819 3637 5995); confirm it is WhatsApp-enabled before launch.

**Phone** — a tap-to-call link:

```html
<a href="tel:+6281936375995">Call us</a>
```

## 5. GoFood / Grab — prepared, inactive

A real area in the footer (or Visit section), present in the markup but hidden/disabled.
Activated later by un-hiding it and dropping in the real URLs — no layout rework.

```html
<!-- DELIVERY: prepared, inactive. Un-hide + add real URLs when launching delivery. -->
<div class="delivery" hidden>
  <a href="#" data-pending="gofood">Order on GoFood</a>
  <a href="#" data-pending="grab">Order on GrabFood</a>
</div>
```

## 6. SEO essentials (because the menu is on-page)

- One clear `<h1>` (the brand thesis); logical `<h2>`/`<h3>` for sections and menu categories.
- `<title>` and meta description naming NOMAD, Ubud, and the cuisine.
- **LocalBusiness / Restaurant structured data** (JSON-LD): name, address, hours, geo,
  phone, price range, cuisine. This is what helps Google show the right info and map card.
- Descriptive `alt` text on every photo (also accessibility).
- Open Graph / Twitter card tags so shared links look good in chat and social.
- A `sitemap.xml` and `robots.txt`.

## 7. Content status checklist

- [ ] Hero headline + supporting line (draft in [02-BRAND.md](02-BRAND.md) taglines)
- [ ] Story copy finalized (legacy framing, facts verified)
- [ ] Menu items + descriptions + prices `[NEEDED]`
- [ ] Hours confirmed for 2026 `[VERIFY]`
- [ ] Address + Maps link/pin `[NEEDED]`
- [ ] WhatsApp + phone numbers `[NEEDED]`
- [ ] Social handles `[NEEDED]`
- [ ] Photo set selected + web-optimized

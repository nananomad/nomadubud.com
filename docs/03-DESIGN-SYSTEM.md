# 03 — Design System

Read before touching CSS. Every color and type decision on the site derives from this
document. The goal is a site that feels expensive yet casual, modern yet rooted in 1979.

---

## 1. Direction: editorial heritage

Think of a high-end travel magazine: generous white space, photography given room to
breathe, a serif with historical weight for headlines, near-black body text, and red used
*sparingly* as a single sharp accent.

**A deliberate note on the palette (important).** NOMAD's brand colors are near-black +
vermilion red — which happens to match a common, templated "dark mode with one neon
accent" look. We avoid that cliché on purpose: our dominant surface is **light** (white /
warm off-white), red is a **rare** accent, not a glow. The discipline of *scarce red* is
what makes the red land. If red is everywhere, it stops meaning anything.

## 2. Color tokens

The brand palette is three values. Building a readable interface needs a few functional
neutrals — these are **derived tints of the brand near-black**, deliberately subordinate,
not new brand colors.

```css
:root {
  /* Brand — the only three "official" colors */
  --color-red:    #E30613;  /* accent ONLY: CTAs, footprint, key emphasis, hover underline */
  --color-ink:    #1D1D1B;  /* near-black: primary text, dark surfaces */
  --color-paper:  #FFFFFF;  /* dominant background */

  /* Functional neutrals — derived, subordinate, not brand colors */
  --color-mist:   #F5F4F2;  /* warm off-white: alternating section backgrounds */
  --color-stone:  #6B6A67;  /* muted gray: captions, secondary text */
  --color-line:   #E4E2DE;  /* hairline rules, borders */

  /* Reserved */
  --color-black:  #000000;  /* true black — rare, only if a pure value is required */
  --color-red-ink:#B00510;  /* darker red for text-on-light if contrast demands it */
}
```

**Red usage rule:** primary call-to-action (Reserve / WhatsApp), the footprint motif,
hover underlines, and at most one key highlight per section. Nothing else. When in doubt,
use ink, not red.

**Contrast:** body text is `--color-ink` on `--color-paper` (or on `--color-mist`). Red on
white passes large-text contrast; for small red text use `--color-red-ink`. Always meet
WCAG AA.

## 3. Typography

> **Status: proposed pairing — pending owner approval.** Fonts strongly shape the feel, so
> these are recommendations with rationale, not locked. All are free via Google Fonts
> (works on GitHub Pages, no licensing cost).

- **Display — `Fraunces`.** A soft, characterful "old-style" serif with optical sizing and
  real warmth. Carries 45 years of heritage without the overused, generic high-contrast
  serif look. Used with restraint, large, for headlines and the wordmark-adjacent moments.
- **Body — `Source Sans 3`.** A clean humanist sans, highly legible on small screens, with
  a touch more warmth than the default neutral sans everyone reaches for.
- **Utility (optional) — `Source Sans 3` (caps, letter-spaced)** for eyebrows, labels,
  hours, and captions. No separate font needed.

```css
:root {
  --font-display: "Fraunces", Georgia, "Times New Roman", serif;
  --font-body:    "Source Sans 3", system-ui, -apple-system, sans-serif;
}
```

### Type scale (mobile-first, fluid)

Sizes scale smoothly from phone to desktop with `clamp()`, so there are no awkward jumps.

```css
:root {
  --step--1: clamp(0.83rem, 0.80rem + 0.15vw, 0.94rem);  /* small / captions   */
  --step-0:  clamp(1.00rem, 0.95rem + 0.25vw, 1.13rem);  /* body               */
  --step-1:  clamp(1.20rem, 1.10rem + 0.50vw, 1.50rem);  /* lead / subheads     */
  --step-2:  clamp(1.44rem, 1.25rem + 0.95vw, 2.00rem);  /* h3                  */
  --step-3:  clamp(1.73rem, 1.40rem + 1.65vw, 2.67rem);  /* h2                  */
  --step-4:  clamp(2.07rem, 1.55rem + 2.60vw, 3.55rem);  /* h1 / hero           */
  --step-5:  clamp(2.49rem, 1.65rem + 4.20vw, 4.74rem);  /* hero display, sparingly */
}
```

- **Body line length:** ~60–70 characters max on wide screens (`max-width: 65ch`).
- **Line height:** ~1.6 for body, ~1.1 for large display.
- **Weights:** display uses heavier optical weights for headlines; body stays at 400/600.

## 4. Spacing & layout

```css
:root {
  --space-1: 0.25rem;  --space-2: 0.5rem;   --space-3: 0.75rem;
  --space-4: 1rem;     --space-6: 1.5rem;   --space-8: 2rem;
  --space-12: 3rem;    --space-16: 4rem;    --space-24: 6rem;

  --content-max: 72rem;   /* outer content width on desktop */
  --reading-max: 40rem;   /* prose column width */
  --radius: 0;            /* editorial = crisp corners; revisit only if it feels too hard */
}
```

- **Section rhythm:** generous vertical space between sections (`--space-16`/`--space-24`
  on desktop, less on mobile). White space is part of the "expensive" feel.
- **Alternating surfaces:** `--color-paper` and `--color-mist` to separate sections without
  heavy borders.

## 5. The signature element — the footprint

The footprint mark is the one memorable device, used with restraint:

- As the favicon and social avatar (already isolated in `favicon-nomad-ok.svg`).
- As a quiet **section divider** or a small marker between content blocks.
- Optionally as a subtle scroll cue — a "path" the visitor follows down the page.

One signature, used quietly. Do not scatter footprints everywhere; that kills the effect
(Chanel rule: take one accessory off before leaving the house).

## 6. Components (v1)

- **Header / nav** — minimal. Logo left; a short anchor menu (Story · Menu · Visit) and a
  red **Reserve** action. On mobile, collapse to a simple toggle; never rely on hover.
- **Hero** — a strong venue or dish photo + the headline thesis (heritage / nomad). The
  most characteristic thing in NOMAD's world goes first.
- **Story** — the heritage narrative ([02-BRAND.md](02-BRAND.md)), with the wartel thread.
- **Menu** — readable on-page sections by category; each item is real text (indexable).
  Spec in [04-CONTENT.md](04-CONTENT.md).
- **Visit** — hours, address, Google Maps embed/link.
- **Reserve** — the WhatsApp + phone block; spec in [04-CONTENT.md](04-CONTENT.md).
- **Sticky reserve CTA** — a thumb-reachable WhatsApp button, persistent on mobile.
- **Footer** — logo, hours, address, socials, the prepared (hidden) GoFood/Grab slot.

## 7. Mobile-first rules (the project's top priority)

These are non-negotiable. Build for ~380px first, then expand.

- **Breakpoints:** base `≤640px` (design here first), `md 641–1024px`, `lg ≥1025px`.
- **Touch targets:** minimum 44×44px for anything tappable.
- **No hover-dependent navigation or content.** Hover is an enhancement, never a requirement.
- **Reservation always reachable** by thumb on mobile (sticky CTA).
- **Fluid type** via the `clamp()` scale above — readable without zoom.
- **Responsive images:** `srcset` + modern formats (WebP/AVIF), lazy-loaded below the fold,
  explicit `width`/`height` to prevent layout shift.
- **Performance budget:** fast first paint on a mid-range phone over mobile data. Compress
  images hard; minimal JS.

## 8. Quality floor (build to it without announcing it)

Responsive down to mobile; visible keyboard focus states; `prefers-reduced-motion`
respected; semantic HTML; alt text on all images; AA color contrast.

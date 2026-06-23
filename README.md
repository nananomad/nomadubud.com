# NOMAD Restaurant — Website

Brand & menu showcase for **NOMAD Restaurant**, Ubud — serving local, Asian fusion,
and Western food since **1979**.

This repository contains the website and the full set of project documents that
guide its design, content, and execution. The docs are written so the project can be
picked up from any device, at any time, without losing context.

---

## Start here

If you are opening this project after a break, or on a new machine, read in this order:

1. **[docs/01-PROJECT.md](docs/01-PROJECT.md)** — what we are building, why, the locked
   decisions, and the list of inputs still needed. This is the project's constitution.
2. **[docs/02-BRAND.md](docs/02-BRAND.md)** — the story, voice, and audience. Read before
   writing any copy.
3. **[docs/03-DESIGN-SYSTEM.md](docs/03-DESIGN-SYSTEM.md)** — colors, type, spacing, and the
   mobile-first rules. Read before touching CSS.
4. **[docs/04-CONTENT.md](docs/04-CONTENT.md)** — sitemap, page-by-page plan, menu structure,
   and the WhatsApp/phone link specs.
5. **[docs/05-TECHNICAL.md](docs/05-TECHNICAL.md)** — tech stack, repo structure, GitHub Pages
   + custom domain setup, image pipeline, and the multi-device Git workflow.

---

## Project at a glance

| | |
|---|---|
| **Type** | Static brand & menu showcase |
| **Audience** | Foreign tourists & Ubud expats (English-first) |
| **Priority** | Mobile-first, fast, no-friction reservation |
| **Reservation** | WhatsApp + phone (no online booking) |
| **Menu** | On-page HTML content (for local SEO) |
| **Delivery** | Not yet — GoFood/Grab slot prepared, inactive |
| **Stack** | Plain HTML / CSS / JavaScript (no framework) |
| **Hosting** | GitHub Pages + custom domain (`nomadubud.com`) |
| **Launch** | Core version first, iterate afterward |

---

## Working across devices (the one rule that keeps it sane)

This project assumes you may work from more than one computer. To avoid conflicts,
follow this loop every session:

```
git pull        # before you start — get the latest
...do your work...
git add -A
git commit -m "short description of what changed"
git push        # before you stop — save it for the next device
```

GitHub Pages rebuilds the live site automatically on every push to the main branch.
Full details and conventions are in **[docs/05-TECHNICAL.md](docs/05-TECHNICAL.md)**.

---

*Mr. NOMAD opened this restaurant in 1979 as a meeting place for the wanderers of the
world. This site continues that journey.*

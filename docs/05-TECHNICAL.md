# 05 — Technical

Stack, repository structure, GitHub Pages + custom domain, the image pipeline, and the
multi-device Git workflow that keeps the project continuous.

---

## 1. Stack

- **Plain HTML / CSS / JavaScript.** No framework, no build step required for v1. This keeps
  the site fast, the repo simple, and maintenance possible from any machine with a browser
  and a text editor.
- **Fonts:** Google Fonts (`Fraunces`, `Source Sans 3`) — see [03-DESIGN-SYSTEM.md](03-DESIGN-SYSTEM.md).
- **No backend.** GitHub Pages serves static files only. Everything runs client-side.
  Reservation is via `wa.me` / `tel:` links, so this is a non-issue for v1.

## 2. Repository structure

```
/
├── index.html
├── CNAME                 # custom domain — contains: nomadubud.com
├── robots.txt
├── sitemap.xml
├── README.md
├── CLAUDE.md             # project memory for Claude Code (index + immutable rules)
├── .gitignore
├── /.claude
│   └── /rules            # optional: deep/path-specific rules referenced from CLAUDE.md
├── /assets
│   ├── /css
│   │   └── style.css
│   ├── /js
│   │   └── main.js
│   ├── /img            # web-optimized photos (WebP/AVIF + fallbacks, multiple sizes)
│   └── /brand          # logos + favicon (the SVGs)
│       ├── logo-color.svg
│       ├── logo-bw.svg
│       └── favicon.svg
└── /docs               # these project documents
    ├── 01-PROJECT.md
    ├── 02-BRAND.md
    ├── 03-DESIGN-SYSTEM.md
    ├── 04-CONTENT.md
    └── 05-TECHNICAL.md
```

Use **relative paths** for all internal links and assets (`assets/css/style.css`, not a
leading `/` and not a full URL). With a custom domain this keeps paths clean and portable.

## 3. GitHub Pages + custom domain

The domain is already owned. Setup, in order:

1. Push the site to the repository's main branch.
2. In the repo: **Settings → Pages →** set source to the `main` branch, root folder.
3. Add the **custom domain** in that same Pages settings screen. GitHub creates/updates the
   `CNAME` file with the domain.
4. At the domain registrar, point DNS at GitHub Pages:
   - The **apex domain** (`nomadubud.com`, our canonical address) → four `A` records to
     GitHub's IPs (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`) — confirm the
     current IPs in GitHub's docs at build time, as they can change.
   - **`www.nomadubud.com`** → a `CNAME` record to `<username>.github.io`. GitHub Pages then
     redirects `www` to the apex automatically.
5. Enable **Enforce HTTPS** in Pages settings (free certificate, may take a little while to
   provision after DNS propagates).

GitHub Pages **auto-rebuilds and redeploys on every push** to main. No manual deploy step.

## 4. Image pipeline

Photos are the main conversion driver and the heaviest payload — handle them with care:

- **Format:** serve WebP/AVIF with a JPEG fallback via `<picture>`.
- **Sizes:** export multiple widths; use `srcset` + `sizes` so phones download small files.
- **Compression:** compress hard; aim for visually-lossless at the smallest size that holds.
- **Dimensions:** always set `width`/`height` (or `aspect-ratio`) to prevent layout shift.
- **Lazy-load** anything below the fold (`loading="lazy"`).
- If the owner's "processed" photos are only high-res originals, optimization happens during
  the build (see [01-PROJECT.md](01-PROJECT.md) open items).

## 5. Multi-device Git workflow (continuity)

This is what lets the project move between machines without conflicts or lost work.

**Every session, without exception:**

```bash
git pull --rebase      # START: get the latest before you do anything
# ...do your work...
git add -A
git commit -m "clear, present-tense summary of the change"
git push               # END: hand the work off to the next device
```

- **Pull first, push last.** Most multi-device pain comes from forgetting the pull.
- **Commit in small, meaningful steps** with readable messages — your future self on another
  laptop reads these to understand what happened.
- **One branch (`main`) is fine** for a solo project; GitHub Pages deploys from it directly.
- Keep `/docs` updated in the same commits as the work it describes, so documentation and
  code never drift apart.

## 6. `.gitignore` (starter)

```gitignore
.DS_Store
Thumbs.db
*.log
node_modules/        # only if tooling is ever added
.vscode/
.idea/
CLAUDE.local.md      # personal, uncommitted Claude Code preferences
```

## 6a. Claude Code integration

This repo is set up to work with **Claude Code**, Anthropic's command-line coding agent.
The point of the integration is continuity: Claude Code reads `CLAUDE.md` automatically at
the start of every session, so the full project context loads the moment you open the repo
on any machine — no re-explaining.

- **`CLAUDE.md`** (repo root) is a lean **index + rules** file. It points to `/docs` for
  detail and lists the immutable rules. Keep it short (well under ~200 lines); put deep or
  path-specific rules in `.claude/rules/` and reference them, rather than growing this file.
- **`CLAUDE.local.md`** holds personal, machine-specific preferences. It is git-ignored, so
  it never reaches teammates or other devices.
- **Workflow fit:** make changes with Claude Code, then commit and push (§5). GitHub Pages
  redeploys automatically. The same pull-first/push-last loop keeps multiple devices safe.
- Setup and prerequisites change over time — confirm the current install steps and version
  requirements in the official docs: https://docs.claude.com/en/docs/claude-code/overview

## 7. Local preview

No build step needed. To preview before pushing, either open `index.html` directly, or run
a tiny local server so relative paths and `fetch` behave like production:

```bash
python3 -m http.server 8000     # then visit http://localhost:8000
```

## 8. Testing checklist before each release

- [ ] Real device test on a phone (not just the browser's responsive mode).
- [ ] WhatsApp link opens a chat with the pre-filled message.
- [ ] `tel:` link triggers a call on mobile.
- [ ] Google Maps link/embed points to the correct pin.
- [ ] Images load fast on a throttled (mobile) connection; no layout shift.
- [ ] Keyboard focus is visible; reduced-motion respected; alt text present.
- [ ] `<title>`, meta description, JSON-LD, and Open Graph tags are correct.
- [ ] HTTPS is enforced and the custom domain resolves.

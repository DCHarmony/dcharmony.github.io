# D.C. Harmony — Portfolio

Static portfolio site for D.C. Harmony / Isia Knights Studio. Games, music, devlog, contact.
No build step — plain HTML, CSS, and one small JS file. Deploys to GitHub Pages as-is.

```
portfolio/
├── index.html      ← homepage
├── style.css       ← all styling, including devlog post pages
├── script.js       ← scroll reveals, nav highlight, mobile menu
├── posts/
│   └── shori-rps-combat.html
└── README.md
```

---

## Status — what's live, what's pending

**Wired and working:** contact email, YouTube channel, Legacy Steam page (linked from both
the game card and the contact grid). Twitter/X and the Kemajuan lore link were cut.

**Two links are intentionally disabled.** Both render greyed-out and non-clickable, so
neither is a dead link — but each has a comment above it in `index.html` explaining the
one-line fix:

1. **SCR Steam page** — featured game card, currently reads "Steam page coming soon."
2. **Isia Knights YouTube** — second channel tile in the Music section.

## Images to add

All optional; the site works without them. Drop each at the repo root unless noted.

| File | Size | Purpose |
|---|---|---|
| `og-banner.png` | 1200×630 | Link previews on Discord, X, Slack. Tag already points at it. |
| `favicon.png` | 512×512 | Browser tab icon. Tag already in place. |
| `apple-touch-icon.png` | 180×180 | iOS home screen. Tag already in place. |
| `images/hero.png` | 900×900, transparent | Replaces the animated seal. See the commented block in the hero section. |
| `images/*.png` | 920×430 | Optional game card headers — 2× Steam capsule, so you can reuse existing capsule art. Add `<img class="game-art">` as the first child of a `.game-card`. |

PNG for line art and transparency, WebP for painted or photographic work. Keep the hero
under ~400KB. Any text on the og-banner needs to be large — previews often render around
250px wide.

---

## Deploy to GitHub Pages

**Root site** (`dcharmony.github.io`)

1. Create a public repo named exactly `dcharmony.github.io` — substitute your real username.
2. Drop every file from this folder into the repo root. Commit and push.
3. **Settings → Pages** should auto-detect "Deploy from branch: main / root".
4. Live at `https://dcharmony.github.io` in a minute or two.

**Subpath site** (`dcharmony.github.io/portfolio`)

Same, but the repo can be named anything. Under **Settings → Pages → Source**, choose
*Deploy from branch → main → / (root)*.

**Custom domain**

1. Add a file named `CNAME` at the repo root containing just your domain, e.g. `isiaknights.com`.
2. At your registrar, add four `A` records pointing to `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`.
3. Back in Settings → Pages, enter the domain and tick **Enforce HTTPS**. Certificate
   provisioning takes 10–60 minutes.

---

## Local preview

```bash
cd portfolio
python3 -m http.server 8000
```

Open `http://localhost:8000`. Use this rather than double-clicking `index.html` — the
YouTube embed and relative paths behave more like production.

---

## Customizing

**Colors.** Every color lives in `:root` at the top of `style.css`. The palette is
`--bronze` / `--bronze-lit` for warm accents, `--patina` / `--patina-lit` for the teal,
`--copper` for a third accent, and `--ink` / `--ink-soft` / `--ink-line` for surfaces.
Change those seven values and the whole site re-themes.

**Adding a devlog post.**

1. Duplicate `posts/shori-rps-combat.html`, rename it to match the `href` already in
   `index.html` — `posts/victory-power-system.html` or `posts/emag-timeline.html`.
2. Edit the `<title>`, `<h1>`, `<p class="post-meta">`, and the `.post-body` content.
3. In `index.html`, delete `is-draft` from that entry's `<li>`. That removes the greyed-out
   "Soon" pill and re-enables the link.

**Adding a game card.** Copy any `<article class="game-card">` block inside `.games-grid`.
The `data-accent` attribute accepts `patina`, `bronze`, or `copper` and sets the left edge
color. Only the featured card should carry `game-card-featured` — it spans the full grid width.

**Fonts.** Eczar for headlines, Pirata One for the brand mark and section numerals only,
EB Garamond for body, JetBrains Mono for dates and code. Loaded from Google Fonts in a
single `<link>`; self-host the `.woff2` files later if you want the extra performance.

---

## Notes

- Responsive to ~360px. The nav collapses to a menu button below 880px.
- `prefers-reduced-motion` is respected — the rotating seal and scroll reveals stop for
  users who've asked their OS to reduce motion.
- Keyboard focus is visible on every interactive element, and there's a skip link.
- The parchment grain is an inline SVG filter in the CSS. No image file needed.

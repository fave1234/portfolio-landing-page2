# portfolio-landing-page2

Personal portfolio site for **Favour Onasanya TL — Brand Designer | Brand Identity & Visual Systems**.

Static HTML/CSS/JS (no build step). Open `index.html` locally, or serve the folder
with any static host.

## Site structure

| Route | File | Purpose |
|-------|------|---------|
| `/` | `index.html` | Landing page — hero positioning, skills marquee, **Selected Case Studies** (4 cards), contact footer |
| `/work/jannas-bowls/` | `work/jannas-bowls/index.html` | Janna's Bowls case study — overview, challenge, strategy & naming, colour + typography, results, 10-slot gallery |
| `/work/frootify-ramadan/` | `work/frootify-ramadan/index.html` | Frootify Ramadan case study — overview, challenge, art direction, deliverables, result, Figma CTAs, 10-slot gallery |
| `/work/justprints-ai-workflow/` | `work/justprints-ai-workflow/index.html` | JustPrints AI Workflow case study — objective, 3-step generative pipeline, before/after comparison slider, 4-asset gallery |
| `/work/digital-brand-ecosystem/` | `work/digital-brand-ecosystem/index.html` | Multi-Channel Brand Ecosystem case study — content architecture, channel touchpoints, short-form video system, email + link-in-bio |
| `/archive/` | `archive/index.html` | **Visual Archive** — standalone designs, social campaigns, presentations (2022 – 2026) with filters + lightbox |
| `/about.html` | `about.html` | Bio, experience timeline, skills, presentations, contact |
| `/work.html` | `work.html` | Legacy URL — redirects to `/archive/` |

## Local preview

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

Directory-style URLs (`/archive/`, `/work/jannas-bowls/`) resolve automatically
because each route is a folder containing an `index.html` — this works on GitHub
Pages, Netlify, Vercel and any static server without extra config.

## Editing content

- **Hero copy / capability pills** — `index.html`, `section.hero` and `.pillar-row`.
- **Marquee items** — `index.html`, `.ticker-track` (two identical `.ticker-group`
  blocks are required for the seamless 50% loop).
- **Case study cards** — `index.html`, `.cs-grid`. All four cards are live and
  link to `/work/jannas-bowls/`, `/work/frootify-ramadan/`,
  `/work/justprints-ai-workflow/` and `/work/digital-brand-ecosystem/`. No
  reserved slots remain.
- **Case study images** — Janna's Bowls and Frootify Ramadan each use a
  full-bleed 10-slot asymmetrical gallery; JustPrints AI Workflow uses a
  4-asset gallery; Multi-Channel Brand Ecosystem uses a mixed set of 16:9,
  1:1 and 9:16 modules. See `images/case-studies/README.md` for the maps and
  swap instructions.
- **Shared case-study chrome** — the Back pill at the top of every case study
  comes from `css/case-study-chrome.css` + `js/case-study-chrome.js`. See
  `css/README.md` for the three-step integration on a new page.
- **Archive gallery** — `archive/index.html`, `allItems` / `presentations` data
  arrays near the bottom of the file.

## Notes

- Dark theme tokens live in `:root` in each page (`--bg`, `--ink`, `--line`, …).
- Backgrounds are solid dark — there is no repeating grid pattern.
- Motion respects `prefers-reduced-motion`.
- The contact CTA buttons use Calendly; the archive lightbox uses EmailJS for
  like notifications.

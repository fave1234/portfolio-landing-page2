# Case study image slots

> **Status:** placeholder brand visuals are generated and wired in. Replace them
> with your own high-resolution exports whenever you're ready — keep the same
> filenames and nothing else needs to change.

## Janna's Bowls — `/work/jannas-bowls/`

The case study uses a **full-bleed asymmetrical gallery of exactly 10 slots**.
Slot order, span and ratio are set by the `.g-*` class on each `<figure>`.

| # | Slot | Current file | Class | Desktop span | Ratio |
|---|------|--------------|-------|--------------|-------|
| 01 | Hero / full-width opening | `jannas-hero.jpg` | `.g-hero` | 12 / 12 | 21:9 |
| 02 | Old vs new logo comparison | `jannas-logo-compare.jpg` | `.g-compare` | 7 / 12 | 16:10 |
| 03 | Logo sketches / process | `jannas-process.jpg` | `.g-process` | 5 / 12 | 16:10 |
| 04 | Final wordmark on dark | `jannas-wordmark-dark.jpg` | `.g-word-dark` | 4 / 12 | 4:5 |
| 05 | Final wordmark on light / colour variations | `jannas-wordmark-light.jpg` | `.g-word-light` | 4 / 12 | 4:5 |
| 06 | Brand colour palette application | `jannas-palette.jpg` | `.g-palette` | 4 / 12 | 4:5 |
| 07 | Packaging / bowl mockup (full width) | `jannas-packaging-02.jpg` | `.g-packaging` | 12 / 12 | 21:9 |
| 08 | Apparel & merch flat-lay | `jannas-merch.jpg` | `.g-apparel` | 6 / 12 | 4:3 |
| 09 | Bags + collateral | `jannas-bags.jpg` | `.g-bags` | 6 / 12 | 4:3 |
| 10 | Wide closing lifestyle / environmental | `jannas-closing.jpg` | `.g-closing` | 12 / 12 | 21:9 |

`jannas-lockup.jpg`, `jannas-packaging-01.jpg` and `jannas-monogram.jpg` are
still in the folder and free to swap into any slot.

### How to swap an image

Replace the file, or point the `src` at something else:

```html
<figure class="g-item g-apparel">
  <img src="../../images/case-studies/my-new-shot.jpg" alt="Describe the shot">
  <span class="g-num">08</span>
  <figcaption class="g-cap">Apparel &amp; merch</figcaption>
</figure>
```

- Keep the **`.g-*` class** — it controls grid span and aspect ratio.
- All images use `object-fit: cover`, so any source ratio will fill the frame
  without distortion. Export close to the slot ratio to avoid cropping.
- `loading="lazy"` is set on every gallery image.

### Layout behaviour

| Breakpoint | Grid | Behaviour |
|------------|------|-----------|
| Desktop | 12 columns | Full asymmetric rhythm (table above) |
| ≤ 1024px | 12 columns | Paired spans even out; tall tiles keep 4:5 |
| ≤ 820px | 6 columns | 2-up blocks — 6, 4+2, 3+3 |
| ≤ 600px | 1 column | Single column, still edge-to-edge |

The gallery sits **outside** the `.sec` max-width shell, so tiles run from the
left viewport edge to the right. `body { overflow-x: hidden }` guards against
horizontal scroll.

### Recommended export sizes

- Full-width (21:9): 2560 × 1097px
- 16:10 slots: 1800 × 1125px
- 4:3 slots: 1600 × 1200px
- 4:5 portrait slots: 1200 × 1500px

WebP at quality 80–85 keeps the page fast.


## Frootify Ramadan — `/work/frootify-ramadan/`

Same full-bleed asymmetrical system as Janna's Bowls, with Frootify brand accents
(green / orange / lantern gold).

| # | Slot | Current file | Class | Desktop span | Ratio |
|---|------|--------------|-------|--------------|-------|
| 01 | Hero desktop | `frootify-hero-desktop.jpg` | `.g-hero` | 12 / 12 | 21:9 |
| 02 | Devices mockup | `frootify-devices-mockup.jpg` | `.g-devices` | 7 / 12 | 16:10 |
| 03 | Packaging pouch | `frootify-packaging-pouch.jpg` | `.g-pouch` | 5 / 12 | 16:10 |
| 04 | Why you'll love it | `frootify-why-love-it.jpg` | `.g-why` | 4 / 12 | 4:5 |
| 05 | Papiano Kutoria | `frootify-papiano-kutoria.jpg` | `.g-papiano` | 4 / 12 | 4:5 |
| 06 | Tapioca Melodia | `frootify-tapioca-melodia.jpg` | `.g-tapioca` | 4 / 12 | 4:5 |
| 07 | Pre-order form (full width) | `frootify-preorder-form.jpg` | `.g-preorder` | 12 / 12 | 21:9 |
| 08 | Ramadan atmosphere | `frootify-ramadan-atmosphere.jpg` | `.g-atmosphere` | 6 / 12 | 4:3 |
| 09 | Social templates | `frootify-social-templates.jpg` | `.g-social` | 6 / 12 | 4:3 |
| 10 | Closing wide | `frootify-closing-wide.jpg` | `.g-closing` | 12 / 12 | 21:9 |

**Figma links:** the two prototype buttons in the hero (`.figma-row`) are live and
open in a new tab. To point them elsewhere, update the `href` on
`.figma-btn--primary` (desktop) / `.figma-btn--secondary` (mobile) in
`work/frootify-ramadan/index.html`. Keep `target="_blank"` and
`rel="noopener noreferrer"`.

## JustPrints AI Workflow — `/work/justprints-ai-workflow/`

All current files are generated placeholders — swap them the same way as the
other case studies (keep the filename, nothing else changes).

### Before / after pairs — the drag component

The page has **four** `.compare` frames. The component clips the `after` layer
with `clip-path` against a `--pos` custom property, so **both images in a pair
must share the same aspect ratio and the subject must sit in roughly the same
place**, or the wipe will look broken.

| # | Pair | Before | After |
|---|------|--------|-------|
| 1 | Book cover | `justprints-compare-before.jpg` | `justprints-compare-after.jpg` |
| 2 | Source → mockup | `justprints-source-before.jpg` | `justprints-source-after.jpg` |
| 3 | Bottle | `justprints-ba-bottle-before.jpg` | `justprints-ba-bottle-after.jpg` |
| 4 | Tote bag | `justprints-ba-bag-before.jpg` | `justprints-ba-bag-after.jpg` |

All eight are 16:9. Any frame is added by copying a `<figure class="compare-fig">`
block — the script picks up every `[data-compare]` element automatically.

> `justprints-ba-outfit-before.jpg` / `-after.jpg` are unused. The pair was
> dropped because the "before" is a side-by-side flat-lay while the "after" is
> stacked, so the two do not line up under a wipe. Re-generate both at the same
> framing if you want the outfit pair included.

### Asset gallery — 3 tiles

| # | Slot | File | Class | Span | Ratio |
|---|------|------|-------|------|-------|
| 01 | AI editing canvas | `justprints-ai-edit.jpg` | `.a-wide` | 12 / 12 | 16:9 |
| 02 | Outfit regrade | `justprints-ba-outfit-after.jpg` | `.a-square` | 6 / 12 | 1:1 |
| 03 | Editorial spread | `justprints-asset-spread.jpg` | `.a-square` | 6 / 12 | 1:1 |

### Bespoke media

| Location | File | Ratio | Notes |
|----------|------|-------|-------|
| Hero frame | `justprints-hero-book.jpg` | 16:9 | also the homepage card 03 thumbnail |
| Demo frame (below hero) | `justprints-workflow-demo.jpg` | 16:9 | replace with a Cap `.webm` when recorded |
| Step 01 card | `justprints-step-01-geometry.jpg` | 4:3 | artwork / design stage |
| Step 02 card | `justprints-step-02-inpaint.jpg` | 4:3 | reference mockup stage |
| Step 03 card | `justprints-step-03-grade.jpg` | 4:3 | design swapped onto the mockup |

**Hero and demo frames** are stacked directly on top of one another and share
`max-width`, `aspect-ratio:16/9` and `border-radius:16px`, so they stay equal in
both width and height at every breakpoint. If you change one, change the other.

**Demo video:** replace the `<img>` inside `.demo-media` with:

```html
<video autoplay loop muted playsinline poster="../../images/case-studies/justprints-workflow-demo.jpg">
  <source src="../../images/case-studies/justprints-workflow-demo.webm" type="video/webm">
</video>
```

and add `.demo-media video{width:100%;height:100%;object-fit:cover;display:block;}`.

## Homepage card

`index.html` → `.cs-grid`. Card 01 uses `jannas-hero.jpg`, card 02 uses
`frootify-hero-desktop.jpg` and card 03 uses `justprints-hero-book.jpg`. Swap
those `<img src>` values if you change any hero.

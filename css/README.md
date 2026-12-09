# Shared case-study chrome

`case-study-chrome.css` + `../js/case-study-chrome.js` provide the **Back pill**
that appears at the top of every case study page.

## Adding the Back pill to a new case study

1. **Link the stylesheet** in `<head>`, after the Google Fonts link:

   ```html
   <link rel="stylesheet" href="../../css/case-study-chrome.css">
   ```

2. **Drop the markup** immediately inside `<div class="wrap">`, before the
   topbar and hero:

   ```html
   <div class="cs-backbar">
     <a class="cs-back-pill" href="../../index.html#work" data-fallback="../../index.html#work">
       <svg class="cs-back-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
         <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
       </svg>
       <span class="cs-back-text">Back</span>
       <span class="cs-back-avatar" aria-hidden="true">
         <img src="../../images/favour-photo.jpg" alt="">
         <svg class="fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
           <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6"/>
         </svg>
       </span>
     </a>
   </div>
   ```

3. **Load the behaviour** just before `</body>`:

   ```html
   <script src="../../js/case-study-chrome.js" defer></script>
   ```

4. **Let the bar own the top offset.** `.cs-backbar` already clears the fixed
   64px `.topbar`. Reduce the page's own hero top padding so it isn't doubled:

   ```css
   .cs-hero{padding:clamp(18px,2.6vw,26px) clamp(20px,5vw,56px) 0;}
   ```

That is the whole integration — three lines of markup, one stylesheet, one script.

## Behaviour

- **Navigation** goes via `history.back()` when the visitor arrived from this
  site, so they keep their scroll position on the case-study grid. Otherwise it
  falls back to the `href` (`../../index.html#work`).
- **Avatar spin** runs 600ms on click, matching the homepage logo spin.
- **Modified clicks** (ctrl / cmd / shift / alt / middle) are left alone so
  "open in new tab" still works.
- **Reduced motion** is respected — the spin is skipped.
- **Missing photo** falls back to a person icon, matching the homepage.

## Notes

- Colours are hard-coded (`#000` fill, `rgba(255,255,255,.26)` outline) rather
  than using CSS variables, so the pill renders identically regardless of a
  page's `:root` tokens. Brand-specific case studies can't accidentally recolour
  it.
- The pill is left-aligned and sits inside `.wrap`, so it lines up with the
  hero content rather than hugging the viewport edge.

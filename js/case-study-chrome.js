/* ══════════════════════════════════════════════════════════════════
   CASE STUDY CHROME — shared behaviour for /work/<slug>/ pages
   ──────────────────────────────────────────────────────────────────
   Wires up the Back pill:
     • navigates back (history.back() when there is history to go
       back to, otherwise falls back to the homepage "/")
     • spins the avatar a full 360° on activation, mirroring the
       homepage logo spin (600ms)
   Dependency-free. Include with <script src="../../js/case-study-chrome.js" defer>
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var SPIN_CLASS = 'is-spinning';
  var SPIN_MS = 600;

  function init() {
    var pill = document.querySelector('.cs-back-pill');
    if (!pill) return;

    var avatar = pill.querySelector('.cs-back-avatar');

    /* ── avatar fallback if the photo is missing ───────────── */
    if (avatar) {
      var img = avatar.querySelector('img');
      if (img) {
        var showFallback = function () {
          var icon = avatar.querySelector('.fallback-icon');
          if (icon) icon.style.display = 'block';
          if (img.parentNode) img.parentNode.removeChild(img);
        };
        img.addEventListener('error', showFallback);
        if (img.complete && img.naturalWidth === 0) showFallback();
      }
    }

    /* ── spin helper: restart the animation on repeat presses ─ */
    function spin() {
      if (!avatar) return;
      avatar.classList.remove(SPIN_CLASS);
      /* force reflow so removing/adding restarts the keyframes */
      void avatar.offsetWidth;
      avatar.classList.add(SPIN_CLASS);
      window.setTimeout(function () {
        avatar.classList.remove(SPIN_CLASS);
      }, SPIN_MS + 60);
    }

    /* ── decide the destination ────────────────────────────── */
    function goBack() {
      var ref = document.referrer || '';
      var sameOrigin =
        ref.indexOf(window.location.origin) === 0 &&
        ref !== window.location.href;

      /* Use history when we know we arrived from this site, so the
         visitor keeps their scroll position on the case-study grid.
         Otherwise go to the homepage work section. */
      if (window.history.length > 1 && sameOrigin) {
        window.history.back();
      } else {
        window.location.href = pill.getAttribute('data-fallback') || '/';
      }
    }

    /* ── click / keyboard / middle-click handling ──────────── */
    pill.addEventListener('click', function (e) {
      /* let cmd/ctrl/shift/middle clicks open in a new tab as usual */
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      spin();
      /* brief delay so the spin is perceivable before we leave */
      window.setTimeout(goBack, SPIN_MS + 20);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

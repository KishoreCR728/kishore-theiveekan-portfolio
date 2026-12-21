// Keyboard focus: keep the top of a focused element clear of the fixed header.
// scroll-margin-top (globals.css) handles elements that fit on screen. An element taller than the space
// below the header (a card on a short phone, a video in landscape) can't fit, so the browser leaves its
// top under the header. After the browser's own focus scroll, move the top to just below the header.
(function () {
  var GAP = 12;
  function headerBottom(el) {
    var bottom = 0, bars = document.querySelectorAll("header, nav");
    for (var i = 0; i < bars.length; i++) {
      var s = getComputedStyle(bars[i]);
      if ((s.position !== "fixed" && s.position !== "sticky") || s.visibility === "hidden") continue;
      var r = bars[i].getBoundingClientRect();
      if (r.top > 1 || r.bottom <= 0 || r.width < innerWidth / 2 || r.height > innerHeight / 2) continue;
      if (bars[i].contains(el)) return -1; // focus is in the header itself
      bottom = Math.max(bottom, r.bottom);
    }
    return bottom;
  }
  document.addEventListener("focusin", function (e) {
    var el = e.target;
    if (!el || !el.getBoundingClientRect) return;
    try { if (!el.matches(":focus-visible")) return; } catch (x) { return; } // keyboard focus only, not taps or clicks
    requestAnimationFrame(function () {
      if (document.activeElement !== el) return;
      var head = headerBottom(el);
      if (head < 0) return; // focus is inside the header itself
      // head is 0 when no bar is stuck (short screens, where the header scrolls away): then just keep the top on screen
      var top = el.getBoundingClientRect().top;
      if (top < head) window.scrollBy(0, top - head - GAP);
    });
  });
})();

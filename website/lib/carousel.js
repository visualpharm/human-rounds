/* Carousel: the one component for every row of slides on the public site.

   Markup (data attributes only, the look stays with the page's CSS):
     [data-carousel]                 the block; data-carousel-autoplay="ms" turns slides by themselves
       [data-carousel-track]         a horizontal scroller with scroll-snap, one slide per screen
         [data-carousel-slide] ×N
       [data-carousel-prev] [data-carousel-dot] ×N [data-carousel-next]

   Every way of moving works at every width: a swipe (the track is a native
   scroller, so the finger drags the slide), a click near either edge, the
   arrow buttons, the dots and the Left/Right keys while the focus is inside
   the block. The last slide
   leads back to the first and the other way round.

   Autoplay stops while a mouse or the focus is on the block and while the
   tab is hidden, for good once the visitor moves the slides themselves, and
   never starts for a visitor who asked for reduced motion. */
(function () {
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setup(root) {
    var track = root.querySelector('[data-carousel-track]');
    if (!track) return;
    var slides = track.querySelectorAll('[data-carousel-slide]');
    var dots = root.querySelectorAll('[data-carousel-dot]');
    var prev = root.querySelector('[data-carousel-prev]');
    var next = root.querySelector('[data-carousel-next]');
    if (slides.length < 2) {
      var bar = root.querySelector('.carousel-controls');
      if (bar) bar.style.display = 'none';
      return;
    }
    var current = 0, timer = null, held = false, picked = false, frame = 0, moving = 0;
    var every = parseInt(root.getAttribute('data-carousel-autoplay'), 10) || 0;

    function mark(n) {
      current = n;
      for (var i = 0; i < slides.length; i++) {
        var on = i === n;
        slides[i].setAttribute('aria-hidden', on ? 'false' : 'true');
        if (dots[i]) dots[i].setAttribute('aria-current', on ? 'true' : 'false');
      }
    }
    function go(n, smooth) {
      n = (n + slides.length) % slides.length;
      mark(n);
      // while the track glides to the slide the scroll handler leaves the
      // index alone, so a wrap from the last slide never lights the middle one
      clearTimeout(moving);
      moving = smooth && !still ? setTimeout(function () { moving = 0; }, 800) : 0;
      var left = slides[n].offsetLeft - slides[0].offsetLeft;
      if (track.scrollTo) track.scrollTo({ left: left, behavior: smooth && !still ? 'smooth' : 'auto' });
      else track.scrollLeft = left;
    }
    // the slide that fills the track after a swipe is the current one
    track.addEventListener('scrollend', function () { clearTimeout(moving); moving = 0; });
    track.addEventListener('scroll', function () {
      if (frame || moving) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        var w = track.clientWidth || 1;
        var n = Math.round(track.scrollLeft / w);
        if (n >= 0 && n < slides.length && n !== current) mark(n);
      });
    }, { passive: true });

    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      stop();
      if (!every || still || picked || held || document.hidden) return;
      timer = setInterval(function () { go(current + 1, true); }, every);
    }
    function pick() { picked = true; stop(); }
    function hold(on) { return function () { held = on; start(); }; }

    if (prev) prev.addEventListener('click', function () { pick(); go(current - 1, true); });
    if (next) next.addEventListener('click', function () { pick(); go(current + 1, true); });
    for (var d = 0; d < dots.length; d++) (function (n) {
      dots[n].addEventListener('click', function () { pick(); go(n, true); });
    })(d);
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      pick();
      go(current + (e.key === 'ArrowRight' ? 1 : -1), true);
    });
    // a click near either edge of the slide turns it, like the arrows; the
    // zone is a fifth of the width and never narrower than a 44px finger
    // a drag that ends as a click (a mouse drag, or a short swipe the
    // browser still reports as a tap) has already moved the slide: it must
    // not turn it a second time
    // (a glide we started ourselves — autoplay, a previous tap — also moves
    // scrollLeft, so that motion is not a drag and the tap still counts)
    var px = 0, py = 0, startLeft = 0, gliding = false;
    track.addEventListener('pointerdown', function (e) { px = e.clientX; py = e.clientY; startLeft = track.scrollLeft; gliding = !!moving; }, { passive: true });
    track.addEventListener('click', function (e) {
      if (!e.target.closest || e.target.closest('figcaption')) return;
      if (Math.abs(e.clientX - px) > 10 || Math.abs(e.clientY - py) > 10) return;
      if (!gliding && !moving && Math.abs(track.scrollLeft - startLeft) > 4) return;
      var sel = window.getSelection && window.getSelection();
      if (sel && String(sel)) return;
      var box = track.getBoundingClientRect();
      var zone = Math.max(44, box.width / 5);
      var x = e.clientX - box.left;
      if (x < zone) { pick(); go(current - 1, true); }
      else if (x > box.width - zone) { pick(); go(current + 1, true); }
    });
    // a finger stops autoplay only when it drags the slides sideways, not
    // when it scrolls the page down past them
    var sx = 0, sy = 0;
    track.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    track.addEventListener('touchmove', function (e) {
      var dx = Math.abs(e.touches[0].clientX - sx), dy = Math.abs(e.touches[0].clientY - sy);
      if (dx > 10 && dx > dy) pick();
    }, { passive: true });
    track.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pick(); }, { passive: true });
    // a tap on a phone is no hover: only a mouse or a pen holds the slide
    function pointer(on) { var h = hold(on); return function (e) { if (e.pointerType !== 'touch') h(); }; }
    root.addEventListener('pointerenter', pointer(true));
    root.addEventListener('pointerleave', pointer(false));
    root.addEventListener('focusin', hold(true));
    root.addEventListener('focusout', hold(false));
    document.addEventListener('visibilitychange', start);
    // a new width keeps the same slide in view
    window.addEventListener('resize', function () { go(current, false); });

    mark(0);
    start();
  }

  function init() {
    var all = document.querySelectorAll('[data-carousel]');
    for (var i = 0; i < all.length; i++) setup(all[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

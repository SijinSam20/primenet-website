/* PrimeNet Solutions — shared script 1: preloader (extracted from index.html) */
    (function () {
      var el = document.getElementById('preloader');
      if (!el) return;
      var start = performance.now();
      var MIN_VISIBLE = 1200;  // brief premium loading moment, then hide
      var MAX_VISIBLE = 4000;  // never trap the visitor if an asset stalls
      var done = false;

      document.body.classList.add('preloader-lock');

      function hide() {
        if (done) return;
        done = true;
        var wait = Math.max(0, MIN_VISIBLE - (performance.now() - start));
        setTimeout(function () {
          el.classList.add('preloader-hide');
          document.body.classList.remove('preloader-lock');
          setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 450);
        }, wait);
      }

      if (document.readyState === 'complete') hide();
      else window.addEventListener('load', hide, { once: true });
      setTimeout(hide, MAX_VISIBLE);
    })();
  

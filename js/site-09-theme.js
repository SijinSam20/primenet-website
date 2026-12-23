/* PrimeNet Solutions — shared script 9: theme (extracted from index.html) */
    /* Theme: the site always follows the device (OS) theme. The toggle is a
       temporary switch for this visit; a device theme change re-applies. */
    (function () {
      var root = document.documentElement;
      var media = document.querySelector('meta[name="theme-color"]');
      var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
      try { localStorage.removeItem('pns-theme'); } catch (e) {}

      function isLight() { return root.classList.contains('light'); }

      function render() {
        var light = isLight();
        document.querySelectorAll('[data-theme-label]').forEach(function (el) {
          el.textContent = light ? 'Switch to dark theme' : 'Switch to light theme';
        });
        document.querySelectorAll('[data-theme-toggle]').forEach(function (el) {
          el.setAttribute('aria-pressed', light ? 'true' : 'false');
          el.setAttribute('title', light ? 'Switch to dark theme' : 'Switch to light theme');
        });
        if (media) media.setAttribute('content', light ? '#f7f9fc' : '#0b1120');
      }

      window.toggleTheme = function () {
        root.classList.toggle('light');
        render();
      };

      function syncToDevice() {
        if (!mq) return;
        root.classList.toggle('light', !mq.matches);
        render();
      }

      if (mq) {
        if (mq.addEventListener) mq.addEventListener('change', syncToDevice);
        else if (mq.addListener) mq.addListener(syncToDevice);
      }

      render();
    })();
  

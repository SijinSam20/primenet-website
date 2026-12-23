/* PrimeNet Solutions — shared script 4: fab-lottie (extracted from index.html) */
    (function () {
      if (!window.matchMedia('(min-width: 641px)').matches) return;
      var container = document.getElementById('fabLottie');
      if (!container) return;
      function markReady() {
        window.__PNS_FAB_LOTTIE_READY = true;
        var toggle = document.getElementById('fabToggle');
        if (toggle) toggle.classList.add('lottie-active');
        if (typeof window.__pnsSyncFab === 'function') window.__pnsSyncFab();
      }
      function initLottie() {
        if (!window.lottie || !window.__PNS_CHATBOT_ANIM) return;
        try {
          window.lottie.loadAnimation({
            container: container,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            animationData: window.__PNS_CHATBOT_ANIM
          });
          markReady();
        } catch (e) {}
      }
      if (window.lottie) { initLottie(); return; }
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/lottie-web@5.12.2/build/player/lottie.min.js';
      s.async = true;
      s.onload = initLottie;
      document.head.appendChild(s);
    })();
  

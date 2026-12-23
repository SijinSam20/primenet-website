/* PrimeNet Solutions — shared script 7: scrolltop (extracted from index.html) */
    (function () {
      const btn = document.getElementById('scrollTopBtn');
      const btnMobile = document.getElementById('scrollTopBtnMobile');
      if (!btn && !btnMobile) return;
      function getY() { return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0; }
      function toggle() {
        const show = getY() > 200;
        if (btn) btn.classList.toggle('is-visible', show);
        if (btnMobile) btnMobile.classList.toggle('is-visible', show);
      }
      window.addEventListener('scroll', toggle, { passive: true });
      document.addEventListener('scroll', toggle, { passive: true, capture: true });
      window.addEventListener('resize', toggle, { passive: true });
      // Fallback poller in case scroll events are missed
      setInterval(toggle, 300);
      toggle();
      if (btn) btn.addEventListener('click', (e) => {
        e.preventDefault();
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) {}
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });
    })();
  

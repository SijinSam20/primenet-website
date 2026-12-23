/* PrimeNet Solutions — shared script 8: contact-strip (extracted from index.html) */
    /* Hide the mobile contact strip once the page is scrolled */
    (function () {
      var navbar = document.getElementById('navbar');
      if (!navbar) return;
      var hidden = null;
      function update() {
        var y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
        var next = y > 48;
        if (next === hidden) return;
        hidden = next;
        navbar.classList.toggle('contact-hidden', next);
      }
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
      update();
    })();
  

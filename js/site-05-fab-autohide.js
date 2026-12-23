/* PrimeNet Solutions — shared script 5: fab-autohide (extracted from index.html) */
    (function () {
      var fab = document.getElementById('chatWidget');
      if (!fab) return;
      var timer = null;
      var isMobile = function () { return window.innerWidth < 640; };
      function show() {
        fab.style.transform = '';
        fab.style.opacity = '';
        fab.style.pointerEvents = '';
        var soundBubble = document.getElementById('soundToggleMobile');
        if (soundBubble) { soundBubble.style.transform = ''; soundBubble.style.opacity = ''; soundBubble.style.pointerEvents = ''; }
      }
      function hide() {
        if (!isMobile()) { show(); return; }
        if (window.collapseFab) window.collapseFab();
        fab.style.transform = 'translateY(140%)';
        fab.style.opacity = '0';
        fab.style.pointerEvents = 'none';
        var soundBubble = document.getElementById('soundToggleMobile');
        if (soundBubble) { soundBubble.style.transform = 'translateY(140%)'; soundBubble.style.opacity = '0'; soundBubble.style.pointerEvents = 'none'; }
      }
      function onScroll() {
        if (!isMobile()) { show(); return; }
        hide();
        clearTimeout(timer);
        timer = setTimeout(show, 900);
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', function () { if (!isMobile()) show(); }, { passive: true });
    })();
  

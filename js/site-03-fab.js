/* PrimeNet Solutions — shared script 3: fab (extracted from index.html) */
    (function () {
      var fabMenu = document.getElementById('fabMenu');
      var fabToggle = document.getElementById('fabToggle');
      var fabLottie = document.getElementById('fabLottie');
      var fabToggleIcon = document.getElementById('fabToggleIcon');
      function getFabIcons() { return Array.prototype.slice.call(document.querySelectorAll('[data-fab-icon]')); }
      function getFabToggles() { return Array.prototype.slice.call(document.querySelectorAll('[data-fab-toggle], #fabToggle')); }
      var expanded = false;
      function syncFabUI() {
        if (fabMenu) {
          if (expanded) {
            fabMenu.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4', 'scale-95');
            fabMenu.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0', 'scale-100');
          } else {
            fabMenu.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4', 'scale-95');
            fabMenu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0', 'scale-100');
          }
        }
        getFabToggles().forEach(function (btn) { btn.setAttribute('aria-expanded', expanded ? 'true' : 'false'); });
        getFabIcons().forEach(function (icon) {
          icon.className = expanded
            ? 'fa-solid fa-xmark text-lg sm:text-xl transition-transform'
            : 'fa-solid fa-comment-dots text-lg sm:text-xl group-hover:rotate-12 transition-transform';
        });
        // Desktop floating button: show Lottie when closed, X icon when open.
        // Keep "lottie-active" in both states so the button size never changes
        // (prevents the menu from shifting when opening/closing).
        if (fabLottie && fabToggleIcon) {
          var lottieReady = !!window.__PNS_FAB_LOTTIE_READY;
          if (lottieReady && !expanded) {
            fabLottie.classList.remove('hidden');
            fabLottie.classList.add('sm:block');
            fabToggleIcon.style.display = 'none';
          } else {
            fabLottie.classList.add('hidden');
            fabLottie.classList.remove('sm:block');
            fabToggleIcon.style.display = '';
          }
          if (fabToggle) {
            fabToggle.classList.toggle('lottie-active', lottieReady);
            fabToggle.classList.toggle('fab-menu-open', expanded);
          }
        }
      }
      window.__pnsSyncFab = syncFabUI;
      window.toggleFab = function () {
        expanded = !expanded;
        syncFabUI();
      };
      window.collapseFab = function () {
        if (!expanded) return;
        expanded = false;
        syncFabUI();
      };
      // Close FAB menu when clicking outside
      document.addEventListener('click', function (e) {
        if (!expanded) return;
        var widget = document.getElementById('chatWidget');
        if (widget && widget.contains(e.target)) return;
        if (e.target && e.target.closest && e.target.closest('[data-fab-toggle]')) return;
        collapseFab();
      });
      // Keep initial state in sync
      syncFabUI();
    })();
  

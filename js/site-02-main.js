/* PrimeNet Solutions — shared script 2: main (extracted from index.html) */
    function showToast(msg) {
      const toast = document.getElementById('toast');
      const messageEl = document.getElementById('toast-message');
      messageEl.textContent = msg;
      toast.classList.remove('-translate-y-20', 'opacity-0');
      setTimeout(() => {
        toast.classList.add('-translate-y-20', 'opacity-0');
      }, 3500);
    }

    let attachedFile = null;
    let useMailto = false;
    const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

    function handleFileSelected(event) {
      const file = event.target.files[0];
      if (!file) return;

      if (!ALLOWED_TYPES.includes(file.type)) {
        showToast('Only PDF, JPEG and PNG files are allowed.');
        event.target.value = '';
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        showToast('File exceeds 10MB limit. Please attach a smaller file.');
        event.target.value = '';
        return;
      }

      attachedFile = file;
      const fileNameDisplay = document.getElementById('fileNameDisplay');
      const fileSizeDisplay = document.getElementById('fileSizeDisplay');
      const fileUploadIcon = document.getElementById('fileUploadIcon');
      const clearBtn = document.getElementById('clearFileBtn');
      const dropArea = document.getElementById('fileDropArea');

      if (fileNameDisplay) {
        fileNameDisplay.textContent = file.name;
        fileNameDisplay.classList.remove('text-textSub');
        fileNameDisplay.classList.add('text-sky-300', 'font-semibold');
      }
      if (fileSizeDisplay) {
        const sizeKb = (file.size / 1024).toFixed(1);
        const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
        fileSizeDisplay.textContent = file.size > 1024 * 1024 ? `${sizeMb} MB` : `${sizeKb} KB`;
        fileSizeDisplay.classList.remove('hidden');
      }
      if (fileUploadIcon) {
        fileUploadIcon.className = 'fa-solid fa-file-circle-check text-sm text-accentMint';
      }
      if (clearBtn) clearBtn.classList.remove('hidden');
      if (dropArea) {
        dropArea.classList.add('border-sky-400/60', 'bg-sky-500/5');
      }
      showToast(`Attached: ${file.name}`);
    }

    function clearSelectedFile(event) {
      if (event) {
        event.stopPropagation();
        event.preventDefault();
      }
      attachedFile = null;
      const fileInput = document.getElementById('modalFile');
      if (fileInput) fileInput.value = '';
      
      const fileNameDisplay = document.getElementById('fileNameDisplay');
      const fileSizeDisplay = document.getElementById('fileSizeDisplay');
      const fileUploadIcon = document.getElementById('fileUploadIcon');
      const clearBtn = document.getElementById('clearFileBtn');
      const dropArea = document.getElementById('fileDropArea');

      if (fileNameDisplay) {
        fileNameDisplay.textContent = 'Click to attach file (PDF / JPEG / PNG)';
        fileNameDisplay.classList.add('text-textSub');
        fileNameDisplay.classList.remove('text-sky-300', 'font-semibold');
      }
      if (fileSizeDisplay) fileSizeDisplay.classList.add('hidden');
      if (fileUploadIcon) {
        fileUploadIcon.className = 'fa-solid fa-cloud-arrow-up text-sm';
      }
      if (clearBtn) clearBtn.classList.add('hidden');
      if (dropArea) {
        dropArea.classList.remove('border-sky-400/60', 'bg-sky-500/5');
      }
    }

    function handleCategoryInquire(categoryName) {
      openModal();
      const modalTitle = document.getElementById('modalTitle');
      const fileLabelTitle = document.getElementById('fileLabelTitle');
      const submitBtnText = document.getElementById('submitBtnText');
      if (modalTitle) modalTitle.textContent = 'Request Quotation';
      if (fileLabelTitle) fileLabelTitle.textContent = 'Attach Specs (Optional)';
      if (submitBtnText) submitBtnText.textContent = 'Send Quotation Request';

      const messageInput = document.getElementById('modalMessage');
      if (messageInput) {
        messageInput.value = `Hello PrimeNet Team,\n\nI would like to request a formal quotation for: ${categoryName}.\n\nProject scope: \nSite location: \nPlease get in touch with me.`;
      }
      const waModalBtn = document.getElementById('modalWhatsAppBtn');
      if (waModalBtn) {
        const textEncoded = encodeURIComponent(`Hello PrimeNet Solutions, I would like a formal quotation for ${categoryName}.`);
        waModalBtn.href = `https://wa.me/971526081576?text=${textEncoded}`;
      }
    }

    function handleCareerApply(jobTitle) {
      openModal();
      const modalTitle = document.getElementById('modalTitle');
      const fileLabelTitle = document.getElementById('fileLabelTitle');
      const submitBtnText = document.getElementById('submitBtnText');
      
      if (modalTitle) modalTitle.textContent = `Apply: ${jobTitle}`;
      if (fileLabelTitle) fileLabelTitle.innerHTML = '<span class="text-sky-400 font-bold">Attach Resume / CV *</span>';
      if (submitBtnText) submitBtnText.textContent = 'Submit Application';

      const messageInput = document.getElementById('modalMessage');
      if (messageInput) {
        if (jobTitle === 'General Application') {
          messageInput.value = `Hello PrimeNet HR Team,\n\nI am submitting a general application to join PrimeNet Solutions in the UAE. Please find my CV attached with my experience summary.`;
        } else {
          messageInput.value = `Hello PrimeNet HR Team,\n\nI would like to apply for the position: ${jobTitle}.\n\nPlease find my contact details above and my CV attached for your review.`;
        }
      }
      const waModalBtn = document.getElementById('modalWhatsAppBtn');
      if (waModalBtn) {
        const textEncoded = encodeURIComponent(`Hello PrimeNet HR, I am applying for ${jobTitle} and would like to share my CV.`);
        waModalBtn.href = `https://wa.me/971526081576?text=${textEncoded}`;
      }
    }

    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('carouselDots');
    const dots = dotsContainer ? dotsContainer.querySelectorAll('button') : [];
    const progressBar = document.getElementById('slideProgressBar');

    function resetProgressBar() {
      if (!progressBar) return;
      progressBar.style.transitionDuration = '0ms';
      progressBar.style.width = '0%';
      void progressBar.offsetWidth;
      progressBar.style.transitionDuration = '5000ms';
      progressBar.style.width = '100%';
    }

    function updateCarousel() {
      slides.forEach((slide, idx) => {
        if (idx === currentSlide) {
          slide.classList.remove('opacity-0', 'hidden');
          slide.classList.add('opacity-100', 'block');
        } else {
          slide.classList.remove('opacity-100', 'block');
          slide.classList.add('opacity-0', 'hidden');
        }
      });
      dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
          dot.classList.remove('w-2.5', 'sm:w-3', 'bg-white/30');
          dot.classList.add('w-6', 'sm:w-8', 'bg-white');
        } else {
          dot.classList.remove('w-6', 'sm:w-8', 'bg-white');
          dot.classList.add('w-2.5', 'sm:w-3', 'bg-white/30');
        }
      });
      resetProgressBar();
    }

    function resetTimer() {
      clearInterval(slideInterval);
      if (carouselPaused) return;
      slideInterval = setInterval(nextSlide, 5000);
      resetProgressBar();
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      updateCarousel();
      resetTimer();
    }

    function prevSlide() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateCarousel();
      resetTimer();
    }

    function goToSlide(idx) {
      currentSlide = idx;
      updateCarousel();
      resetTimer();
    }

    let slideInterval = setInterval(nextSlide, 5000);
    resetProgressBar();

    const heroSection = document.getElementById('hero');
    if (heroSection) {
      let touchStartX = 0;
      let touchEndX = 0;
      heroSection.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      heroSection.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) {
          nextSlide();
        } else if (touchEndX - touchStartX > 50) {
          prevSlide();
        }
      }, { passive: true });
    }

    // Autoplay is intentionally NOT paused on hover: on desktop the cursor
    // commonly rests over the hero, which would stop the slideshow indefinitely.
    // It still pauses for keyboard focus and prefers-reduced-motion (a11y).
    let carouselPaused = false;
    (function initCarouselA11y() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        clearInterval(slideInterval);
        carouselPaused = true;
        return;
      }
      const section = document.getElementById('hero');
      if (!section) return;
      function pause() {
        if (!carouselPaused) { clearInterval(slideInterval); carouselPaused = true; }
      }
      function resume() {
        if (carouselPaused) {
          carouselPaused = false;
          slideInterval = setInterval(nextSlide, 5000);
          resetProgressBar();
        }
      }
      function keyboardFocus(el) {
        try { return !!(el && el.matches && el.matches(':focus-visible')); }
        catch (e) { return false; }
      }
      section.addEventListener('focusin', function (e) {
        if (keyboardFocus(e.target)) pause();
      });
      section.addEventListener('focusout', function (e) {
        if (!section.contains(e.relatedTarget)) resume();
      });
    })();

    function toggleMobileMenu() {
      const menu = document.getElementById('mobileMenu');
      const btn = document.getElementById('menuBtn');
      if (menu.style.maxHeight && menu.style.maxHeight !== '0px') {
        menu.style.maxHeight = '0px';
        if (btn) btn.setAttribute('aria-expanded', 'false');
      } else {
        menu.style.maxHeight = menu.scrollHeight + 'px';
        if (btn) btn.setAttribute('aria-expanded', 'true');
      }
    }

    // Close mobile menu when clicking or scrolling outside
    function closeMobileMenuIfOutside(e) {
      const menu = document.getElementById('mobileMenu');
      const btn = document.getElementById('menuBtn');
      if (!menu || !btn) return;
      const isOpen = menu.style.maxHeight && menu.style.maxHeight !== '0px';
      if (!isOpen) return;
      const target = e && e.target;
      if (target && (menu.contains(target) || btn.contains(target))) return;
      toggleMobileMenu();
    }
    document.addEventListener('click', closeMobileMenuIfOutside);
    window.addEventListener('scroll', closeMobileMenuIfOutside, { passive: true });
    document.addEventListener('touchmove', closeMobileMenuIfOutside, { passive: true });

    /* ── Google reCAPTCHA v2 (optional bot protection) ── */
    function recaptchaEnabled() {
      return typeof window.PNS_RECAPTCHA_SITE_KEY === 'string' &&
        window.PNS_RECAPTCHA_SITE_KEY.trim() !== '';
    }
    function loadRecaptcha() {
      if (!recaptchaEnabled() || window.__pnsRecaptchaLoading) return;
      window.__pnsRecaptchaLoading = true;
      const s = document.createElement('script');
      s.src = 'https://www.google.com/recaptcha/api.js?render=explicit&onload=__pnsRecaptchaOnLoad';
      s.async = true;
      s.defer = true;
      s.onerror = function () { window.__pnsRecaptchaFailed = true; };
      document.head.appendChild(s);
    }
    window.__pnsRecaptchaOnLoad = function () {
      window.__pnsRecaptchaLoaded = true;
      renderRecaptcha();
    };
    function renderRecaptcha() {
      if (!recaptchaEnabled()) return;
      const wrap = document.getElementById('recaptchaWrap');
      if (!wrap) return;
      if (!window.grecaptcha || typeof window.grecaptcha.render !== 'function') return;
      if (window.__pnsRecaptchaWidget !== undefined && window.__pnsRecaptchaWidget !== null) {
        wrap.classList.remove('hidden');
        wrap.classList.add('flex');
        return;
      }
      try {
        window.__pnsRecaptchaWidget = window.grecaptcha.render('recaptchaWidget', {
          sitekey: window.PNS_RECAPTCHA_SITE_KEY.trim(),
          theme: 'dark',
          callback: function () {
            const err = document.getElementById('recaptchaError');
            if (err) err.classList.add('hidden');
          },
          'expired-callback': function () {
            const err = document.getElementById('recaptchaError');
            if (err) err.classList.remove('hidden');
          }
        });
        wrap.classList.remove('hidden');
        wrap.classList.add('flex');
      } catch (e) {
        console.log('reCAPTCHA render note:', e);
      }
    }
    function getRecaptchaToken() {
      if (!recaptchaEnabled()) return '';
      if (!window.grecaptcha || typeof window.grecaptcha.getResponse !== 'function') return '';
      const id = window.__pnsRecaptchaWidget;
      try {
        return (id === undefined || id === null)
          ? (window.grecaptcha.getResponse() || '')
          : (window.grecaptcha.getResponse(id) || '');
      } catch (e) {
        return '';
      }
    }
    function resetRecaptcha() {
      const err = document.getElementById('recaptchaError');
      if (err) err.classList.add('hidden');
      if (!recaptchaEnabled()) return;
      if (!window.grecaptcha || typeof window.grecaptcha.reset !== 'function') return;
      const id = window.__pnsRecaptchaWidget;
      try {
        (id === undefined || id === null) ? window.grecaptcha.reset() : window.grecaptcha.reset(id);
      } catch (e) { /* ignore */ }
    }

    function openModal(forceMailto) {
      useMailto = !!forceMailto;
      document.getElementById('contactModal').classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      const notice = document.getElementById('emailjsNotice');
      if (notice) {
        notice.classList.toggle('hidden', !!window.__PNS_EMAILJS_READY);
      }
      // First real intent: fetch the mail SDK now, so it is ready by submit.
      if (typeof window.__pnsLoadEmailJS === 'function') {
        window.__pnsLoadEmailJS().then(function (ok) {
          if (ok && notice) notice.classList.add('hidden');
        });
      }
      if (recaptchaEnabled()) {
        loadRecaptcha();
        renderRecaptcha();
      }
    }
    function closeModal() {
      useMailto = false;
      document.getElementById('contactModal').classList.add('hidden');
      document.getElementById('formFeedback').classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      clearSelectedFile();
      resetRecaptcha();
    }

    const LEGAL_CONTENT = {
      privacy: `<h4 class="font-display text-base font-bold text-white mb-3">Privacy Notice</h4>` +
        `<p>The site collects only what you voluntarily submit via the contact form (name, email, phone, message, and optionally a file attachment). No tracking cookies, analytics scripts, or third-party profiling are used. Data is transmitted only to <code>info@primenetsolutions.ae</code> and is not stored in any database. We do not share, sell, or distribute your information.</p>`,
      terms: `<h4 class="font-display text-base font-bold text-white mb-3">Website Terms</h4>` +
        `<p>Content is provided for informational purposes only. Product names and logos belong to their respective owners. Contact links point to verified company channels (<a href="mailto:info@primenetsolutions.ae" class="text-accentCyan hover:underline">info@primenetsolutions.ae</a>, WhatsApp, and telephone). No claims are made beyond the company's actual capabilities.</p>`
    };

    function openLegal(key) {
      const modal = document.getElementById('legalModal');
      const body = document.getElementById('legalModalBody');
      const title = document.getElementById('legalModalTitle');
      if (!modal || !body) return;
      const html = LEGAL_CONTENT[key] || '<p>Content not available.</p>';
      body.innerHTML = html;
      title.textContent = key === 'privacy' ? 'Privacy Notice' : 'Website Terms';
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }
    function closeLegal() {
      const modal = document.getElementById('legalModal');
      if (modal) modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
    async function submitForm() {
      const name = document.getElementById('modalName').value.trim();
      const email = document.getElementById('modalEmail').value.trim();
      const phone = document.getElementById('modalPhone').value.trim();
      const message = document.getElementById('modalMessage').value.trim();
      const feedback = document.getElementById('formFeedback');
      const submitBtn = document.getElementById('submitBtn');
      const submitBtnText = document.getElementById('submitBtnText');
      const defaultLabel = submitBtnText ? submitBtnText.textContent : 'Send Message';

      if (!name || !email || !phone || !message) {
        showToast('Please fill in all fields (Name, Email, Phone, Message).');
        return;
      }

      const setBusy = (busy, label) => {
        if (submitBtn) {
          submitBtn.disabled = busy;
          submitBtn.classList.toggle('opacity-70', busy);
          submitBtn.classList.toggle('cursor-not-allowed', busy);
        }
        if (submitBtnText && label) submitBtnText.textContent = label;
      };

      const fileNote = attachedFile
        ? `\n\nAttachment to forward manually: ${attachedFile.name} (${(attachedFile.size / 1024).toFixed(1)} KB)`
        : '';

      const openMailDraft = () => {
        const subject = encodeURIComponent(`New Inquiry/Application from ${name} - PrimeNet Solutions FZC`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}${fileNote}\n\n` +
          `--\nSent from the PrimeNet Solutions website.`
        );
        const mailtoLink = document.createElement('a');
        mailtoLink.href = `mailto:info@primenetsolutions.ae?subject=${subject}&body=${body}`;
        mailtoLink.style.display = 'none';
        document.body.appendChild(mailtoLink);
        mailtoLink.click();
        document.body.removeChild(mailtoLink);

        feedback.classList.remove('hidden');
        feedback.textContent = attachedFile
          ? `Your email draft is ready. Please attach "${attachedFile.name}" before sending.`
          : 'Your email draft is ready in your email app. Just press send.';
        showToast('Email draft opened for info@primenetsolutions.ae');
        setBusy(false, defaultLabel);
        setTimeout(closeModal, 3000);
      };

      const cfg = window.__PNS_EMAILJS_CONFIG || {};

      // The SDK is lazy-loaded; give it a moment if the user submits fast.
      if (cfg.publicKey && cfg.serviceId && cfg.templateId &&
          !window.__PNS_EMAILJS_READY && typeof window.__pnsLoadEmailJS === 'function') {
        setBusy(true, 'Preparing...');
        await window.__pnsLoadEmailJS();
      }

      // EmailJS file attachments are a paid feature, so when a file is
      // attached (or this is a career application that needs a CV) we
      // fall back to the email draft (user attaches it manually).
      const canSendDirect = window.__PNS_EMAILJS_READY === true &&
        cfg.publicKey && cfg.serviceId && cfg.templateId &&
        typeof emailjs !== 'undefined' && typeof emailjs.send === 'function' &&
        !attachedFile && !useMailto;

      if (!canSendDirect) {
        openMailDraft();
        return;
      }

      // reCAPTCHA v2: require a solved token before sending
      const recaptchaErr = document.getElementById('recaptchaError');
      if (recaptchaErr) recaptchaErr.classList.add('hidden');

      let recaptchaToken = '';
      if (recaptchaEnabled() && !window.__pnsRecaptchaFailed) {
        if (!window.__pnsRecaptchaLoaded) {
          loadRecaptcha();
          renderRecaptcha();
          showToast('Verification is still loading. Please try again in a moment.');
          return;
        }
        recaptchaToken = getRecaptchaToken();
        if (!recaptchaToken) {
          if (recaptchaErr) recaptchaErr.classList.remove('hidden');
          showToast('Please tick "I\'m not a robot" before sending.');
          const wrap = document.getElementById('recaptchaWrap');
          if (wrap) wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
      }

      setBusy(true, 'Sending...');
      showToast('Sending inquiry to info@primenetsolutions.ae...');

      // Read the attached file as base64 so EmailJS can embed it as a
      // Variable Attachment (template param name must match the attachment's
      // "Parameter Name" in the EmailJS dashboard, e.g. "attachment").
      let attachmentBase64 = '';
      if (attachedFile) {
        try {
          attachmentBase64 = await new Promise(function (resolve, reject) {
            const reader = new FileReader();
            reader.onload = function () { resolve(reader.result); };
            reader.onerror = function () { reject(reader.error); };
            reader.readAsDataURL(attachedFile);
          });
        } catch (e) {
          console.log('Attachment read note:', e);
        }
      }

      const templateParams = {
        to_email: 'info@primenetsolutions.ae',
        from_name: name,
        from_email: email,
        // Aliases so templates using {{name}} / {{email}} also resolve
        name: name,
        email: email,
        phone: phone,
        message: message + (attachedFile ? `\n[Attached File: ${attachedFile.name} (${(attachedFile.size / 1024).toFixed(1)} KB)]` : ''),
        attachment_name: attachedFile ? attachedFile.name : 'None',
        // Actual file content (base64 data URL) for EmailJS Variable Attachment
        attachment: attachmentBase64,
        file: attachmentBase64,
        my_file: attachmentBase64,
        reply_to: email,
        company: 'PrimeNet Solutions FZC',
        company_name: 'PrimeNet Solutions FZC',
        // Company logo for EmailJS templates (static attachment CID: logo.png)
        logo: 'logo.png',
        logo_url: 'https://primenetsolutions.ae/logo/logo.png',
        company_logo: 'https://primenetsolutions.ae/logo/logo.png',
        website_link: 'https://primenetsolutions.ae/',
        'g-recaptcha-response': recaptchaToken
      };

      emailjs.send(cfg.serviceId, cfg.templateId, templateParams)
        .then(function() {
          feedback.classList.remove('hidden');
          feedback.textContent = attachedFile
            ? `Application with ${attachedFile.name} sent successfully to info@primenetsolutions.ae!`
            : 'Inquiry sent successfully to info@primenetsolutions.ae!';
          showToast('Inquiry sent successfully!');
          setBusy(false, 'Sent');
          setTimeout(closeModal, 2000);
        }, function(error) {
          console.log('EmailJS direct send note:', error);
          setBusy(false, defaultLabel);
          openMailDraft();
        });
    }

    /* Reliable Chat Toggle & Outside Click */
    function setChatLauncherVisible(visible) {
      const launcher = document.getElementById('chatToggleBtn');
      if (!launcher) return;
      if (visible) {
        launcher.classList.remove('opacity-0', 'pointer-events-none', 'scale-0');
        launcher.removeAttribute('aria-hidden');
        launcher.removeAttribute('tabindex');
      } else {
        launcher.classList.add('opacity-0', 'pointer-events-none', 'scale-0');
        launcher.setAttribute('aria-hidden', 'true');
        launcher.setAttribute('tabindex', '-1');
      }
    }

    // On mobile the chat is full screen, so opening it pushes a history
    // entry: pressing Back closes the chat and returns to the page
    // instead of navigating away from the site.
    let chatHistoryPushed = false;
    window.addEventListener('popstate', () => {
      if (!chatHistoryPushed) return;
      chatHistoryPushed = false;
      const w = document.getElementById('chatWindow');
      if (w && !w.classList.contains('hidden')) toggleChat();
    });

    function toggleChat(event) {
      if (event) {
        event.stopPropagation();
      }
      const chatWindow = document.getElementById('chatWindow');
      if (!chatWindow) return;

      const isMobile = window.matchMedia('(max-width: 639px)').matches;
      const isHidden = chatWindow.classList.contains('hidden');
      if (isHidden) {
        chatWindow.classList.remove('hidden');
        setChatLauncherVisible(false);
        requestAnimationFrame(() => {
          chatWindow.classList.remove('scale-95', 'opacity-0');
          chatWindow.classList.add('scale-100', 'opacity-100');
        });
        const input = document.getElementById('chatInput');
        // On mobile the chat opens full screen — don't auto-focus, or the
        // keyboard pops up and shrinks the layout before the user taps.
        if (input && !isMobile) { input.focus({ preventScroll: true }); }
        if (isMobile && !chatHistoryPushed) {
          try { history.pushState({ pnsChat: true }, '', location.href); chatHistoryPushed = true; } catch (e) {}
        }
      } else {
        // Closed via the X/Escape/outside click: consume the entry pushed
        // on open so Back doesn't later reopen or skip a page.
        if (chatHistoryPushed) {
          chatHistoryPushed = false;
          try { history.back(); } catch (e) {}
        }
        chatWindow.classList.remove('scale-100', 'opacity-100');
        chatWindow.classList.add('scale-95', 'opacity-0');
        setChatLauncherVisible(true);
        setTimeout(() => {
          chatWindow.classList.add('hidden');
        }, 300);
        const launcher = document.getElementById('chatToggleBtn');
        if (launcher) setTimeout(() => launcher.focus(), 320);
      }
    }

    // Close the chat on Escape and keep focus tidy.
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      // Close mobile menu if open
      const mobileMenu = document.getElementById('mobileMenu');
      const menuBtn = document.getElementById('menuBtn');
      if (mobileMenu && mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== '0px') {
        toggleMobileMenu();
        if (menuBtn) menuBtn.focus();
        return;
      }
      // Close chat if open
      const chatWindow = document.getElementById('chatWindow');
      if (!chatWindow || chatWindow.classList.contains('hidden')) return;
      toggleChat();
    });

    // Close chat cleanly when clicking anywhere outside
    document.addEventListener('click', (e) => {
      const chatWindow = document.getElementById('chatWindow');
      const launcher = document.getElementById('chatToggleBtn');
      if (!chatWindow || chatWindow.classList.contains('hidden')) return;

      // Only treat clicks on the chat window itself or its toggle as "inside"
      if (chatWindow.contains(e.target)) return;
      if (launcher && launcher.contains(e.target)) return;

      chatWindow.classList.remove('scale-100', 'opacity-100');
      chatWindow.classList.add('scale-95', 'opacity-0');
      setChatLauncherVisible(true);
      setTimeout(() => {
        chatWindow.classList.add('hidden');
      }, 300);
    });

    /* ────────────────────────────────────────────────────────────────
       PrimeNet chat assistant — data-driven, no backend.
       TOPIC  buttons describe a service area.
       ACTION buttons run a dedicated handler (never treated as a product).
       ──────────────────────────────────────────────────────────────── */
    const PNS = {
      email: 'info@primenetsolutions.ae',
      whatsapp: '971526081576',
      brochure: 'brochure/PNS Brochure.pdf',
      quoteMailto: 'mailto:info@primenetsolutions.ae'
        + '?subject=' + encodeURIComponent('Quotation Request - PrimeNet Solutions')
        + '&body=' + encodeURIComponent('Hello PrimeNet Team,\n\nCompany: \nPhone: \nProject Scope / BOQ: ')
    };

    function waLink(message) {
      return 'https://wa.me/' + PNS.whatsapp + '?text=' + encodeURIComponent(message);
    }

    // Strips emoji / pictographs / zero-width joiners so labels can never leak into copy
    function sanitizeText(value) {
      return String(value == null ? '' : value)
        .replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }

    const BOT_KNOWLEDGE = {
      networking: {
        title: 'Enterprise Networking',
        text: 'We design and deploy enterprise networking across the UAE — structured fiber and copper cabling, managed L2/L3 switching, routing, secure Wi-Fi 6/6E and campus backbone integration, engineered for 99.9% uptime.',
        actions: [
          { key: 'quote', label: 'Request Quotation' },
          { key: 'survey', label: 'Book Site Survey' },
          { key: 'boq', label: 'Submit BOQ' }
        ]
      },
      security: {
        title: 'Security & Biometrics',
        text: 'Our SIRA-compliant security division delivers IP CCTV surveillance, biometric access control, turnstiles, time-attendance, intrusion detection and encrypted audit trails for commercial and federal sites across Dubai, Sharjah and the wider UAE.',
        actions: [
          { key: 'quote', label: 'Request Quotation' },
          { key: 'audit', label: 'SIRA Compliance Audit' },
          { key: 'specs', label: 'Technical Specs' }
        ]
      },
      servers: {
        title: 'Servers & Storage',
        text: 'Enterprise compute and storage — rack and tower servers, SAN/NAS arrays, virtualization hosts and certified memory or power supplies, supplied with manufacturer warranty and rapid dispatch across the Emirates.',
        actions: [
          { key: 'quote', label: 'Request Quotation' },
          { key: 'sizing', label: 'Storage Sizing' },
          { key: 'spares', label: 'Hardware Spares' }
        ]
      },
      webdev: {
        title: 'Websites & E-Commerce',
        text: 'We design and build fast, responsive corporate websites, e-commerce stores and customer portals — secure UAE payment gateway integration, SEO-ready structure, domain and hosting management, plus ongoing care plans covering updates, backups and security patches.',
        actions: [
          { key: 'quote', label: 'Request Quotation' },
          { key: 'survey', label: 'Plan a Design Brief' },
          { key: 'support', label: 'Discuss Care Plan' }
        ]
      },
      invoicing: {
        title: 'Invoicing & Accounting Software',
        text: 'Selection, licensing and deployment of invoicing and accounting platforms — FTA-compliant VAT invoicing, Arabic/English templates, inventory and purchase-order control, and multi-branch reporting, delivered with data migration, staff training and ongoing AMC support.',
        actions: [
          { key: 'quote', label: 'Request Quotation' },
          { key: 'survey', label: 'Book a Demo' },
          { key: 'support', label: 'Migration Support' }
        ]
      },
      showcase: {
        title: 'Project Showcase',
        text: 'Our Project Showcase highlights three turnkey deployments: an Active 10G enterprise backbone (Cat6A/SFP+, redundant switching fabrics), Biometric Access Intelligence (facial AI, speed gates, encrypted audit trails) and Enterprise Compute & Storage Arrays (all-flash NVMe, Tier-3 SAN). Each card opens a solution-specification request and a WhatsApp line for that deployment.',
        actions: [
          { key: 'showcaseview', label: 'View Showcase' },
          { key: 'quote', label: 'Request Quotation' },
          { key: 'specs', label: 'Deployment Specs' }
        ]
      },
      amc: {
        title: 'AMC & Managed Support',
        text: '24/7 mission-critical maintenance contracts — preventative site surveys, hardware replacement, firmware and configuration updates, plus UAE regulatory re-certification support with defined response SLAs.',
        actions: [
          { key: 'quote', label: 'Request AMC Quote' },
          { key: 'support', label: 'Urgent Support' },
          { key: 'audit', label: 'Schedule Site Audit' }
        ]
      }
    };

    const BOT_ACTIONS = {
      quote: {
        user: 'I would like to request a formal quotation.',
        reply: 'Please send your project scope or Bill of Quantities (BOQ) directly to our sales desk, or click below to launch a pre-formatted email.',
        links: () => [
          { label: 'Email Sales Desk', href: PNS.quoteMailto, icon: 'fa-envelope', tone: 'cyan' },
          { label: 'WhatsApp Sales', href: waLink('Hello PrimeNet, I would like to request a formal quotation. Project scope: '), icon: 'fa-whatsapp', tone: 'emerald' }
        ]
      },
      quote_topic: {
        user: 'I would like a quotation for this solution.',
        reply: 'Our sales engineers will prepare a formal quotation against your scope. Share your BOQ or requirements using either channel below.',
        links: () => [
          { label: 'Email Sales Desk', href: PNS.quoteMailto, icon: 'fa-envelope', tone: 'cyan' },
          { label: 'WhatsApp Sales', href: waLink('Hello PrimeNet, I would like a quotation. Project scope: '), icon: 'fa-whatsapp', tone: 'emerald' }
        ]
      },
      boq: {
        user: 'I want to submit a BOQ for pricing.',
        reply: 'Send your Bill of Quantities as an attachment or paste the line items into the email below — we revert with itemised pricing and lead times.',
        links: () => [
          { label: 'Email BOQ', href: PNS.quoteMailto, icon: 'fa-file-invoice', tone: 'cyan' },
          { label: 'Send on WhatsApp', href: waLink('Hello PrimeNet, please find my BOQ attached for pricing.'), icon: 'fa-whatsapp', tone: 'emerald' }
        ]
      },
      specs: {
        user: 'I would like to view technical specifications.',
        reply: 'Our brochure and datasheets cover the product families we integrate. Download the PDF below, or ask our engineers for a specific datasheet.',
        links: () => [
          { label: 'Download Specs (PDF)', href: PNS.brochure, icon: 'fa-file-pdf', tone: 'rose', download: true },
          { label: 'Request Datasheet', href: waLink('Hello PrimeNet, please send the datasheet for: '), icon: 'fa-whatsapp', tone: 'emerald' }
        ]
      },
      brochure: {
        user: 'I would like the company brochure.',
        reply: 'The PrimeNet Solutions brochure covers networking, SIRA-compliant security, server and storage, and AMC services — and page 5 adds our Digital Services: Website Creation & E-Commerce plus Invoicing & Accounting Software (PNS Pro).',
        links: () => [
          { label: 'Download Brochure (PDF)', href: PNS.brochure, icon: 'fa-file-pdf', tone: 'rose', download: true },
          { label: 'Open Page 5', href: PNS.brochure + '#page=5', icon: 'fa-file-lines', tone: 'cyan' }
        ]
      },
      showcaseview: {
        user: 'Show me your project showcase.',
        reply: 'The Project Showcase section on the homepage features three turnkey implementations delivered across UAE corporate and public-sector sites — open it below, or jump straight to a quotation.',
        links: () => [
          { label: 'Open Project Showcase', onClick: "scrollToSectionById('showcase')", icon: 'fa-cube', tone: 'cyan' },
          { label: 'Download Brochure (PDF)', href: PNS.brochure, icon: 'fa-file-pdf', tone: 'rose', download: true }
        ]
      },
      whatsapp: {
        user: 'I would like to continue on WhatsApp.',
        reply: 'You can reach our Sharjah sales desk directly on WhatsApp using the button below.',
        links: () => [
          { label: 'Open WhatsApp', href: waLink('Hello PrimeNet, I would like to discuss an IT project.'), icon: 'fa-whatsapp', tone: 'emerald' }
        ]
      },
      survey: {
        user: 'I would like to book a technical site survey.',
        reply: 'We schedule site surveys across the UAE within two working days. Share the site location and preferred slot and our engineer will confirm.',
        links: () => [
          { label: 'Book on WhatsApp', href: waLink('Hello PrimeNet, I would like to book a site survey. Location: '), icon: 'fa-whatsapp', tone: 'emerald' },
          { label: 'Use Contact Form', onClick: 'openModal()', icon: 'fa-calendar-check', tone: 'cyan' }
        ]
      },
      audit: {
        user: 'I would like a SIRA compliance audit.',
        reply: 'Our team reviews camera placement, storage retention, access control zoning and documentation against SIRA requirements, then issues a remediation list.',
        links: () => [
          { label: 'Request Audit', href: waLink('Hello PrimeNet, I would like to request a SIRA compliance audit.'), icon: 'fa-shield-halved', tone: 'violet' },
          { label: 'Use Contact Form', onClick: 'openModal()', icon: 'fa-file-signature', tone: 'cyan' }
        ]
      },
      sizing: {
        user: 'I need help sizing storage and compute.',
        reply: 'Share your workload profile — capacity, IOPS, retention and growth — and we will propose a right-sized server and storage configuration.',
        links: () => [
          { label: 'Discuss on WhatsApp', href: waLink('Hello PrimeNet, I need storage sizing guidance. Workload details: '), icon: 'fa-whatsapp', tone: 'emerald' }
        ]
      },
      spares: {
        user: 'I want to check hardware spares availability.',
        reply: 'We hold and source enterprise spares including drives, PSUs, memory and transceivers. Send the part number for a stock and lead-time check.',
        links: () => [
          { label: 'Check Part Number', href: waLink('Hello PrimeNet, please check availability for part number: '), icon: 'fa-boxes-stacked', tone: 'emerald' }
        ]
      },
      support: {
        user: 'I need urgent technical support.',
        reply: 'For contract customers, raise an urgent ticket on WhatsApp with your site name and a short fault description — our on-call engineer responds as per your SLA.',
        links: () => [
          { label: 'Raise Urgent Ticket', href: waLink('URGENT SUPPORT - Site: , Fault: '), icon: 'fa-triangle-exclamation', tone: 'amber' }
        ]
      }
    };

    const BRAND_ICONS = ['fa-whatsapp', 'fa-linkedin', 'fa-x-twitter', 'fa-instagram', 'fa-facebook'];

    const ACTION_TONE = {
      cyan: 'bg-accentCyan/15 border-accentCyan/40 text-cyan-300 hover:bg-accentCyan hover:text-slateDeep',
      emerald: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500 hover:text-white',
      rose: 'bg-rose-500/15 border-rose-500/40 text-rose-300 hover:bg-rose-500 hover:text-white',
      violet: 'bg-accentViolet/15 border-accentViolet/40 text-violet-300 hover:bg-accentViolet hover:text-white',
      amber: 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-slateDeep'
    };

    // Scrolls to a specific service card (04 // WEB, 05 // BIZ), clearing the fixed header.
    function scrollToServiceCard(id) {
      const el = document.getElementById(id);
      if (!el) {
        const grid = document.getElementById('services');
        if (grid) scrollToSectionById('services');
        return;
      }
      const top = el.getBoundingClientRect().top + (window.pageYOffset || window.scrollY) - 96;
      smoothScrollToY(top, 560);
    }

    // Points visitors to the Additional Services page (page 5) for the two newest services.
    function appendBrochureHint(slug) {
      if (slug !== 'webdev' && slug !== 'invoicing') return;
      const label = slug === 'webdev'
        ? 'Website Creation & E-Commerce'
        : 'Invoicing & Accounting Software';
      const cardId = slug === 'webdev' ? 'service-web' : 'service-biz';
      setTimeout(() => {
        appendBotMessage(`${label} is covered under Additional Services on page 5 of our brochure.`);
        setTimeout(() => appendLinkRow([
          { label: 'Open Brochure — Page 5', href: PNS.brochure + '#page=5', icon: 'fa-file-pdf', tone: 'cyan' },
          { label: 'See the site card', onClick: `scrollToServiceCard('${cardId}')`, icon: 'fa-arrow-down', tone: 'violet' }
        ]), 180);
      }, 420);
    }

    function quickChat(key, type = 'topic', event = null, topic = '') {
      if (event) {
        event.stopPropagation();
        event.preventDefault();
      }

      key = sanitizeText(key);
      if (!key) return;

      const topicMap = {
        'networking': 'networking',
        'networking & infrastructure': 'networking',
        'security': 'security',
        'security & biometrics': 'security',
        'servers': 'servers',
        'server & storage': 'servers',
        'website': 'webdev',
        'websites': 'webdev',
        'website creation': 'webdev',
        'websites & e-commerce': 'webdev',
        'web development': 'webdev',
        'web design': 'webdev',
        'web designing': 'webdev',
        'e-commerce': 'webdev',
        'ecommerce': 'webdev',
        'invoicing': 'invoicing',
        'invoicing & accounting software': 'invoicing',
        'invoicing software': 'invoicing',
        'accounting': 'invoicing',
        'accounting software': 'invoicing',
        'amc': 'amc',
        'project showcase': 'showcase',
        'showcase': 'showcase',
        'case studies': 'showcase',
        'case study': 'showcase',
        'past projects': 'showcase',
        'portfolio': 'showcase'
      };

      if (type === 'topic') {
        const slug = topicMap[key.toLowerCase()] || key.toLowerCase();
        const kb = BOT_KNOWLEDGE[slug];
        if (!kb) {
          appendBotMessage('Please choose a category below, or type your requirement and our team will reply.');
          return;
        }

        appendUserMessage(`Tell me about ${kb.title}.`);
        setTimeout(() => {
          appendBotMessage(kb.text);
          setTimeout(() => appendActionRow(kb.actions, slug), 220);
          appendBrochureHint(slug);
        }, 500);
        return;
      }

      runBotAction(key.toLowerCase());
    }

    // Renders topic follow-up chips. Buttons stay data-driven; labels never feed back into copy.
    function appendActionRow(actions, topicSlug) {
      const container = document.getElementById('chatMessages');
      if (!container) return;
      const row = document.createElement('div');
      row.className = 'flex gap-2 flex-wrap mt-2 pl-8';

      actions.forEach((action) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.type = 'action';
        btn.dataset.key = action.key;
        if (topicSlug) btn.dataset.topic = topicSlug;
        btn.className = 'text-[11px] rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-textSub hover:bg-white/10 hover:text-white transition font-medium cursor-pointer';
        btn.textContent = action.label;
        btn.addEventListener('click', (e) => quickChat(btn.dataset.key, 'action', e, btn.dataset.topic || ''));
        row.appendChild(btn);
      });

      container.appendChild(row);
      scrollChatToBottom(container);
    }

    function appendLinkRow(links) {
      const container = document.getElementById('chatMessages');
      if (!container) return;
      const row = document.createElement('div');
      row.className = 'flex gap-2 flex-wrap mt-2 pl-8';

      links.forEach((link) => {
        const tone = ACTION_TONE[link.tone] || ACTION_TONE.cyan;
        const base = 'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ' + tone;
        const stylePrefix = BRAND_ICONS.includes(link.icon) ? 'fa-brands' : 'fa-solid';
        const iconMarkup = `<i class="${stylePrefix} ${link.icon}"></i>`;

        if (link.href) {
          const a = document.createElement('a');
          a.href = link.href;
          a.className = base;
          a.innerHTML = `${iconMarkup} ${link.label}`;
          if (link.download) {
            a.setAttribute('download', '');
            a.setAttribute('target', '_blank');
            a.setAttribute('rel', 'noopener noreferrer');
            a.addEventListener('click', () => showToast('Downloading brochure…'));
          } else {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          row.appendChild(a);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = base;
          btn.innerHTML = `${iconMarkup} ${link.label}`;
          if (link.onClick) btn.setAttribute('onclick', link.onClick);
          row.appendChild(btn);
        }
      });

      container.appendChild(row);
      scrollChatToBottom(container);
    }

    function runBotAction(actionKey, recordUser = true) {
      const cfg = BOT_ACTIONS[actionKey] || BOT_ACTIONS.quote;

      if (recordUser) appendUserMessage(cfg.user);
      setTimeout(() => {
        appendBotMessage(cfg.reply);
        setTimeout(() => appendLinkRow(cfg.links()), 200);
      }, 550);
    }

    function sendChat() {
      const input = document.getElementById('chatInput');
      if (!input) return;
      const text = sanitizeText(input.value);
      if (!text) return;

      appendUserMessage(text);
      input.value = '';
      showTypingIndicator();

      const lower = text.toLowerCase();
      setTimeout(() => {
        hideTypingIndicator();
        if (/^(hi|hello|hey|hiya|greetings|good (morning|afternoon|evening)|salam|assalam)/i.test(lower.trim()) || /\b(hi|hello|hey|greetings)\b/.test(lower)) {
          const greetings = [
            'Hello! 👋 Welcome to PrimeNet Solutions FZC (Sharjah, UAE). How can I help you today?',
            'Hi there! 😊 Great to hear from you. How can I help you today?',
            'Greetings! I\'m the PrimeNet AI assistant. How can I help you today?'
          ];
          appendBotMessage(greetings[Math.floor(Math.random() * greetings.length)]);
          setTimeout(() => appendLinkRow([
            { label: 'Get a Quote', onClick: 'openModal()', icon: 'fa-paper-plane', tone: 'cyan' },
            { label: 'Download Brochure', href: 'brochure/PNS Brochure.pdf', icon: 'fa-file-pdf', tone: 'rose', download: true }
          ]), 220);
        } else if (/(quote|quotation|price|pricing|cost|budget)/.test(lower)) {
          runBotAction('quote', false);
        } else if (/(brochure|catalog|pdf)/.test(lower)) {
          runBotAction('brochure', false);
        } else if (/(spec|datasheet)/.test(lower)) {
          runBotAction('specs', false);
        } else if (/(whatsapp|call me|phone)/.test(lower)) {
          runBotAction('whatsapp', false);
        } else if (/(showcase|case stud|portfolio|past projects|reference site|deployments?)/.test(lower)) {
          const kb = BOT_KNOWLEDGE.showcase;
          appendBotMessage(kb.text);
          setTimeout(() => appendActionRow(kb.actions, 'showcase'), 220);
        } else if (/(network|cabling|wifi|switch|router|lan|wan)/.test(lower)) {
          runBotAction('survey', false);
        } else if (/(website|web ?site|web ?dev|web ?design|wordpress|e-?commerce|online store|landing page)/.test(lower)) {
          const kb = BOT_KNOWLEDGE.webdev;
          appendBotMessage(kb.text);
          setTimeout(() => appendActionRow(kb.actions, 'webdev'), 220);
          appendBrochureHint('webdev');
        } else if (/(invoice|invoicing|accounting|vat|billing|tally|quickbooks|zoho|bookkeep)/.test(lower)) {
          const kb = BOT_KNOWLEDGE.invoicing;
          appendBotMessage(kb.text);
          setTimeout(() => appendActionRow(kb.actions, 'invoicing'), 220);
          appendBrochureHint('invoicing');
        } else if (/(cctv|security|sira|biometric|access control|alarm)/.test(lower)) {
          runBotAction('audit', false);
        } else if (/(server|storage|nas|san|virtualisation|virtualization|compute)/.test(lower)) {
          runBotAction('sizing', false);
        } else if (/(amc|maintenance|contract|support|breakdown)/.test(lower)) {
          runBotAction('support', false);
        } else {
          appendBotMessage('Thank you — our Sharjah integration team has noted your requirement. To route it to the right engineer, share your site location, timeline and any reference documents.');
          setTimeout(() => appendLinkRow([
            { label: 'Continue on WhatsApp', href: waLink('Hello PrimeNet, my requirement: ' + text), icon: 'fa-whatsapp', tone: 'emerald' },
            { label: 'Open Contact Form', onClick: 'openModal()', icon: 'fa-paper-plane', tone: 'cyan' }
          ]), 200);
        }
      }, 500);
    }

    function scrollChatToBottom(container) {
      const el = container || document.getElementById('chatMessages');
      if (!el) return;
      const prev = el.style.scrollBehavior;
      el.style.scrollBehavior = 'auto';
      el.scrollTop = el.scrollHeight;
      requestAnimationFrame(() => {
        el.scrollTop = el.scrollHeight;
        el.style.scrollBehavior = prev;
      });
    }

    function appendUserMessage(text) {
      const container = document.getElementById('chatMessages');
      const div = document.createElement('div');
      div.className = 'flex items-start gap-2 justify-end';
      div.innerHTML = `
        <div class="bg-gradient-to-r from-accentCyan to-accentViolet text-white rounded-2xl rounded-tr-md px-3.5 py-2.5 max-w-[85%] shadow-md leading-relaxed text-xs sm:text-sm">${escapeHtml(text)}</div>
        <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-700 flex items-center justify-center text-white text-[10px] sm:text-xs shrink-0 shadow"><i class="fa-solid fa-user"></i></div>
      `;
      container.appendChild(div);
      scrollChatToBottom(container);
    }

    function appendBotMessage(text) {
      const container = document.getElementById('chatMessages');
      const div = document.createElement('div');
      div.className = 'flex items-start gap-2';
      div.innerHTML = `
        <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-accentCyan to-accentViolet flex items-center justify-center text-white text-[10px] sm:text-xs shrink-0 shadow"><i class="fa-solid fa-robot"></i></div>
        <div class="bg-slateCard border border-white/5 rounded-2xl rounded-tl-md px-3.5 py-2.5 text-textSub max-w-[85%] shadow-md leading-relaxed text-xs sm:text-sm">${escapeHtml(text)}</div>
      `;
      container.appendChild(div);
      scrollChatToBottom(container);
    }

    function showTypingIndicator() {
      const container = document.getElementById('chatMessages');
      if (!container || document.getElementById('typingIndicator')) return;
      const div = document.createElement('div');
      div.id = 'typingIndicator';
      div.className = 'flex items-start gap-2';
      div.innerHTML = `
        <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-accentCyan to-accentViolet flex items-center justify-center text-white text-[10px] sm:text-xs shrink-0 shadow"><i class="fa-solid fa-robot"></i></div>
        <div class="bg-slateCard border border-white/5 rounded-2xl rounded-tl-md px-3.5 py-2.5 shadow-md flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-textSub/60 animate-bounce" style="animation-delay:0ms"></span>
          <span class="w-1.5 h-1.5 rounded-full bg-textSub/60 animate-bounce" style="animation-delay:150ms"></span>
          <span class="w-1.5 h-1.5 rounded-full bg-textSub/60 animate-bounce" style="animation-delay:300ms"></span>
        </div>
      `;
      container.appendChild(div);
      scrollChatToBottom(container);
    }

    function hideTypingIndicator() {
      const el = document.getElementById('typingIndicator');
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }

    function escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    }

    /* ── Interactive hero: cursor aura + art tilt ──────────────────── */
    (function initHeroInteractive() {
      const hero = document.getElementById('hero');
      const aura = document.getElementById('heroAura');
      if (!hero || !aura) return;
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const glow = aura.firstElementChild;
      const frames = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-tilt]'));

      let tx = 0.5, ty = 0.5;      // pointer target, 0..1 within the hero
      let cx = 0.5, cy = 0.5;      // eased position
      let hw = hero.clientWidth || window.innerWidth;
      let hh = hero.clientHeight || window.innerHeight;
      let raf = 0;

      function render() {
        const rx = ((0.5 - cy) * 9).toFixed(2);
        const ry = ((cx - 0.5) * 11).toFixed(2);
        const t = 'perspective(1100px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';

        for (let i = 0; i < frames.length; i++) {
          // Written to every slide on purpose: when the carousel advances,
          // the incoming slide is already tilted instead of snapping later.
          frames[i].style.transform = t;
        }

        // Compositor-only move: the gradient itself is never repainted.
        if (glow) {
          glow.style.transform = 'translate3d(' +
            (cx * hw).toFixed(0) + 'px,' + (cy * hh).toFixed(0) + 'px,0)';
        }
      }

      function tick() {
        raf = 0;
        cx += (tx - cx) * 0.09;
        cy += (ty - cy) * 0.09;
        render();
        if (Math.abs(tx - cx) > 0.0015 || Math.abs(ty - cy) > 0.0015) {
          raf = requestAnimationFrame(tick);
        }
      }

      function kick() {
        if (!raf) raf = requestAnimationFrame(tick);
      }

      hero.addEventListener('pointermove', function (e) {
        const rect = hero.getBoundingClientRect();
        hw = rect.width || hw;
        hh = rect.height || hh;
        tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / hw));
        ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / hh));
        if (!aura.classList.contains('is-live')) aura.classList.add('is-live');
        kick();
      }, { passive: true });

      hero.addEventListener('pointerleave', function () {
        tx = 0.5;
        ty = 0.5;
        aura.classList.remove('is-live');
        kick();
      }, { passive: true });
    })();

    // Hero particle drift — 2D canvas, a few dozen dots, ~1 KB of work
    // instead of a 600 KB WebGL library. Same visual idea, no dependency.
    window.addEventListener('load', () => {
      const canvas = document.getElementById('heroParticles');
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const count = window.innerWidth < 640 ? 44 : 92;
      let w = 0, h = 0, dots = [];
      let mouseX = 0, mouseY = 0, offsetX = 0, offsetY = 0;
      let pointerX = -9999, pointerY = -9999;
      const REPEL = 150, REPEL2 = REPEL * REPEL;
      let visible = true;
      let frame = 0;

      function size() {
        const rect = canvas.getBoundingClientRect();
        w = Math.round(rect.width) || window.innerWidth;
        h = Math.round(rect.height) || window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function seed() {
        dots = [];
        for (let i = 0; i < count; i++) {
          dots.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.5 + Math.random() * 1.2,
            vx: (Math.random() - 0.5) * 0.12,
            vy: (Math.random() - 0.5) * 0.12,
            a: 0.2 + Math.random() * 0.42,
            ox: 0,
            oy: 0
          });
        }
      }

      function draw() {
        ctx.clearRect(0, 0, w, h);
        offsetX += (mouseX * 14 - offsetX) * 0.06;
        offsetY += (mouseY * 14 - offsetY) * 0.06;

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < -20) d.x = w + 20; else if (d.x > w + 20) d.x = -20;
          if (d.y < -20) d.y = h + 20; else if (d.y > h + 20) d.y = -20;

          // Dots lean away from the cursor, then settle back.
          if (pointerX > -1000) {
            const dx = d.x + d.ox - pointerX;
            const dy = d.y + d.oy - pointerY;
            const dist2 = dx * dx + dy * dy;
            if (dist2 < REPEL2 && dist2 > 1) {
              const dist = Math.sqrt(dist2);
              const push = (1 - dist / REPEL) * 2.6;
              d.ox += (dx / dist) * push;
              d.oy += (dy / dist) * push;
            }
          }
          d.ox *= 0.9;
          d.oy *= 0.9;

          ctx.beginPath();
          ctx.arc(d.x + d.ox + offsetX, d.y + d.oy + offsetY, d.r, 0, 6.2832);
          ctx.fillStyle = 'rgba(6, 182, 212, ' + d.a.toFixed(2) + ')';
          ctx.fill();
        }
      }

      function loop() {
        frame = requestAnimationFrame(loop);
        draw();
      }

      function start() {
        if (reduce) { draw(); return; }
        if (!frame && visible && !document.hidden) loop();
      }

      function stop() {
        if (frame) { cancelAnimationFrame(frame); frame = 0; }
      }

      size();
      seed();
      start();

      let resizeTimer = 0;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => { size(); seed(); draw(); }, 180);
      }, { passive: true });

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth - 0.5;
        mouseY = e.clientY / window.innerHeight - 0.5;
        const r = canvas.getBoundingClientRect();
        pointerX = e.clientX - r.left;
        pointerY = e.clientY - r.top;
        if (pointerX < 0 || pointerY < 0 || pointerX > r.width || pointerY > r.height) {
          pointerX = -9999;
        }
      }, { passive: true });

      document.addEventListener('mouseleave', () => { pointerX = -9999; pointerY = -9999; });

      document.addEventListener('visibilitychange', () => {
        document.hidden ? stop() : start();
      });

      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
          visible ? start() : stop();
        }, { threshold: 0 }).observe(canvas);
      }
    });

    /* Premium Scroll Sound — synthesized mouse-wheel ratchet (no assets) */
    const ScrollSound = (() => {
      let audioCtx = null;
      let masterGain = null;
      let noiseBuffer = null;
      let enabled = false;
      try { localStorage.setItem('pns-scroll-sound', 'off'); } catch (e) {}
      let tickVariant = 1; // light tick only
      let lastPlay = 0;
      let lastY = window.scrollY || window.pageYOffset || 0;
      let accumDy = 0;
      let smoothVelocity = 0;
      let hintShown = false;
      let lockedAt = 0;
      let wasRunningBeforePill = null;
      let suppressRatchet = false;
      let lastSettle = 0;
      let ratchetPlays = 0;

      function ensureContext() {
        if (audioCtx) return audioCtx;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        // Full audibility — soft character lives in the sound design, not the volume
        masterGain.gain.value = 1.0;
        masterGain.connect(audioCtx.destination);

        const length = Math.floor(audioCtx.sampleRate * 0.4);
        noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;

        audioCtx.onstatechange = updateUI;
        return audioCtx;
      }

      function unlock() {
        const ctx = ensureContext();
        if (!ctx) return;
        if (ctx.state === 'suspended') {
          ctx.resume().then(() => {
            updateUI();
            try {
              const silent = ctx.createBufferSource();
              silent.buffer = ctx.createBuffer(1, 1, ctx.rate || ctx.sampleRate);
              silent.connect(ctx.destination);
              silent.start(0);
            } catch (e) {}
          }).catch(() => {});
        } else {
          updateUI();
        }
      }

      function playMouseWheel(strength, dir) {
        if (!enabled) return;
        const ctx = ensureContext();
        if (!ctx) return;
        if (ctx.state !== 'running') { unlock(); return; }
        if (!noiseBuffer) return;

        const d = dir >= 0 ? 1 : -1; // 1 = scrolling down, -1 = up
        const light = tickVariant === 1;

        const t0 = ctx.currentTime;
        ratchetPlays++;
        // Tactile volume (clearly audible, still non-intrusive)
        const volume = (light ? 0.12 : 0.25) + Math.min(1, Math.max(0, strength)) * (light ? 0.12 : 0.20);
        const tickBus = ctx.createGain();
        tickBus.gain.value = volume;
        tickBus.connect(masterGain);

        const gainScale = 0.5 + strength * 0.35;
        const teeth = 1 + (Math.random() < 0.3 ? 1 : 0); // Gentle 1-2 smooth micro-pulses
        let offset = 0;

        for (let i = 0; i < teeth; i++) {
          const t = t0 + offset;
          const falloff = 1 - i * 0.4;
          const pitch = (light ? (d > 0 ? 2100 : 1700) : (d > 0 ? 1400 : 900)) + Math.random() * 400 + i * 50;

          // Soft low-passed brush texture instead of sharp highpass noise
          const noise = ctx.createBufferSource();
          noise.buffer = noiseBuffer;
          const bandpass = ctx.createBiquadFilter();
          bandpass.type = 'bandpass';
          bandpass.frequency.value = (light ? (d > 0 ? 1900 : 1500) : (d > 0 ? 1200 : 700)) + Math.random() * 300;
          bandpass.Q.value = 1.2;

          const noiseGain = ctx.createGain();
          noiseGain.gain.setValueAtTime(0.0001, t);
          noiseGain.gain.exponentialRampToValueAtTime((light ? 0.06 : 0.12) * gainScale * falloff, t + 0.003);
          noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
          noise.connect(bandpass);
          bandpass.connect(noiseGain);
          noiseGain.connect(tickBus);
          noise.start(t);
          noise.stop(t + 0.025);

          // Warm, rounded sine-triangle body
          const tooth = ctx.createOscillator();
          const toothGain = ctx.createGain();
          tooth.type = 'sine';
          tooth.frequency.setValueAtTime(pitch, t);
          tooth.frequency.exponentialRampToValueAtTime(pitch * 0.65, t + 0.025);
          toothGain.gain.setValueAtTime(0.0001, t);
          toothGain.gain.exponentialRampToValueAtTime((light ? 0.05 : 0.10) * gainScale * falloff, t + 0.003);
          toothGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
          tooth.connect(toothGain);
          toothGain.connect(tickBus);
          tooth.start(t);
          tooth.stop(t + 0.035);

          offset += 0.018;
        }

        // Deep, gentle, subtle low haptic bump (pillowy touch)
        const thock = ctx.createOscillator();
        const thockGain = ctx.createGain();
        thock.type = 'sine';
        thock.frequency.setValueAtTime(light ? 90 : (d > 0 ? 130 : 80), t0);
        thock.frequency.exponentialRampToValueAtTime(65, t0 + 0.045);
        thockGain.gain.setValueAtTime(0.0001, t0);
        thockGain.gain.exponentialRampToValueAtTime((light ? 0.05 : 0.15) * gainScale, t0 + 0.004);
        thockGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
        thock.connect(thockGain);
        thockGain.connect(tickBus);
        thock.start(t0);
        thock.stop(t0 + 0.06);
      }

      function chime() {
        const ctx = ensureContext();
        if (!ctx) return;
        if (ctx.state !== 'running') { unlock(); return; }
        const base = ctx.currentTime;
        [520, 780].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = base + i * 0.08;
          osc.type = 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.12, start + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(start);
          osc.stop(start + 0.3);
        });
      }

      /* Navigation swoosh — plays while the page glides to a clicked section */
      function playNav(strength, dir) {
        if (!enabled) return;
        const ctx = ensureContext();
        if (!ctx) return;
        if (ctx.state !== 'running') { unlock(); return; }
        if (!noiseBuffer) return;

        suppressRatchet = true;
        lastSettle = performance.now();
        setTimeout(() => { suppressRatchet = false; }, 600);

        const s = Math.min(1, Math.max(0.2, strength || 0.4));
        const t0 = ctx.currentTime;
        const dur = 0.28 + s * 0.32; // longer glide for farther sections
        const bus = ctx.createGain();
        bus.gain.value = 0.5;
        bus.connect(masterGain);

        // Sweeping noise body — the "air" as the page glides
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        const bandpass = ctx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.Q.value = 0.9;
        const f0 = dir > 0 ? 380 : 1150;
        const f1 = dir > 0 ? 1150 : 380;
        bandpass.frequency.setValueAtTime(f0, t0);
        bandpass.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.0001, t0);
        noiseGain.gain.exponentialRampToValueAtTime(0.22 * (0.6 + s * 0.4), t0 + dur * 0.35);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        noise.connect(bandpass); bandpass.connect(noiseGain); noiseGain.connect(bus);
        noise.start(t0); noise.stop(t0 + dur + 0.02);

        // Gentle pitch glide — rises scrolling down, falls scrolling up
        const glide = ctx.createOscillator();
        const glideGain = ctx.createGain();
        glide.type = 'sine';
        const g0 = dir > 0 ? 260 : 620;
        const g1 = dir > 0 ? 620 : 260;
        glide.frequency.setValueAtTime(g0, t0);
        glide.frequency.exponentialRampToValueAtTime(g1, t0 + dur);
        glideGain.gain.setValueAtTime(0.0001, t0);
        glideGain.gain.exponentialRampToValueAtTime(0.09, t0 + dur * 0.3);
        glideGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        glide.connect(glideGain); glideGain.connect(bus);
        glide.start(t0); glide.stop(t0 + dur + 0.02);

        // Soft landing thock as the section settles
        const land = ctx.createOscillator();
        const landGain = ctx.createGain();
        land.type = 'sine';
        land.frequency.setValueAtTime(150, t0 + dur);
        land.frequency.exponentialRampToValueAtTime(70, t0 + dur + 0.06);
        landGain.gain.setValueAtTime(0.0001, t0 + dur);
        landGain.gain.exponentialRampToValueAtTime(0.13, t0 + dur + 0.006);
        landGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.08);
        land.connect(landGain); landGain.connect(bus);
        land.start(t0 + dur); land.stop(t0 + dur + 0.09);
      }

      function onScroll() {
        const now = performance.now();
        const y = window.scrollY || window.pageYOffset || 0;

        // Release ratchet suppression once the nav glide settles
        if (Math.abs(y - lastY) > 0) {
          lastSettle = now;
        } else if (suppressRatchet && now - lastSettle > 250) {
          suppressRatchet = false;
        }

        const dy = y - lastY;
        const dir = dy >= 0 ? 1 : -1;
        accumDy += Math.abs(dy);
        lastY = y;

        if (!enabled) {
          accumDy = 0;
          lastPlay = now;
          return;
        }

        if (!audioCtx || audioCtx.state !== 'running') {
          unlock();
          if (!hintShown) {
            if (!lockedAt) {
              lockedAt = now;
            } else if (now - lockedAt > 0) {
              hintShown = true;
              if (typeof showToast === 'function') {
                showToast('Click the Sound button (bottom-left) to enable scroll sound');
              }
            }
          }
        } else if (!hintShown) {
          hintShown = true;
        }

        // Throttle slightly more (120ms) to ensure gentle pacing
        if (now - lastPlay < 60) return;

        const dt = Math.max(1, now - lastPlay);
        if (!suppressRatchet && accumDy >= 4) {
          const speed = accumDy / dt;
          const strength = Math.min(1, speed / 2.0);
          smoothVelocity = smoothVelocity * 0.6 + strength * 0.4;
          playMouseWheel(Math.min(1, 0.25 + smoothVelocity * 0.5), dir);
        }
        accumDy = 0;
        lastPlay = now;
      }

      function updateUI() {
        const btns = document.querySelectorAll('[data-sound-toggle]');
        if (!btns.length) return;

        const live = !!audioCtx && audioCtx.state === 'running';
        const stateText = !enabled ? 'Muted' : (live ? 'Sound On' : 'Tap for sound');

        btns.forEach((btn) => {
          btn.setAttribute('aria-pressed', String(enabled));
          btn.setAttribute('aria-label', enabled ? 'Mute scroll sound' : 'Enable scroll sound');
          btn.title = enabled ? 'Mute scroll sound' : 'Enable scroll sound';
          btn.classList.toggle('border-accentCyan/30', enabled);
          btn.classList.toggle('border-amber-400/40', enabled && !live);

          const icon = btn.querySelector('[data-sound-icon]');
          if (icon) icon.className = enabled
            ? (live ? 'fa-solid fa-volume-high text-[11px] text-accentCyan' : 'fa-solid fa-volume-low text-[11px] text-amber-300')
            : 'fa-solid fa-volume-xmark text-[11px] text-slate-500';

          const label = btn.querySelector('[data-sound-label]');
          if (label) label.textContent = stateText;

          const dot = btn.querySelector('[data-sound-dot]');
          if (dot) dot.className = enabled
            ? `relative inline-flex h-2 w-2 rounded-full ${live ? 'bg-accentMint' : 'bg-amber-400'}`
            : 'relative inline-flex h-2 w-2 rounded-full bg-slate-600';

          const pulse = btn.querySelector('[data-sound-pulse]');
          if (pulse) pulse.style.display = enabled && live ? '' : 'none';
        });
      }

      function setEnabled(value) {
        enabled = value;
        try { localStorage.setItem('pns-scroll-sound', value ? 'on' : 'off'); } catch (e) {}
        updateUI();
        if (value) {
          unlock();
          setTimeout(chime, 60);
        }
      }

      function toggle() {
        setEnabled(!enabled);
        if (enabled) {
          unlock();
          setTimeout(chime, 150);
        }
      }

      function init() {
        ['pointerdown', 'click', 'keydown', 'touchstart', 'wheel'].forEach((evt) => {
          window.addEventListener(evt, unlock, { passive: true });
        });
        window.addEventListener('scroll', onScroll, { passive: true });

        const btn = document.getElementById('soundToggle');
        if (btn) {
          updateUI();
        }

        lastY = window.scrollY || window.pageYOffset || 0;
        updateUI();
        updateTickVariantUI();
      }

      function setTickVariant(v) {
        tickVariant = (v === 1) ? 1 : 0;
        try { localStorage.setItem('pns-tick-variant', String(tickVariant)); } catch (e) {}
        updateTickVariantUI();
      }
      function getTickVariant() { return tickVariant; }
      function updateTickVariantUI() {
        const label = document.getElementById('tickVariantLabel');
        const icon = document.getElementById('tickVariantIcon');
        if (label) label.textContent = tickVariant === 1 ? 'Light Tick' : 'Standard Tick';
        if (icon) icon.className = tickVariant === 1
          ? 'fa-solid fa-feather text-accentCyan text-xs sm:text-sm transition-transform duration-300 group-hover:scale-110'
          : 'fa-solid fa-sliders text-accentCyan text-xs sm:text-sm transition-transform duration-300 group-hover:scale-110';
      }

      return {
        init, toggle, setEnabled, playNav, setTickVariant, getTickVariant,
        debug: () => ({
          enabled,
          ctxState: audioCtx ? audioCtx.state : 'no-context',
          created: !!audioCtx,
          lastPlayAge: lastPlay ? Math.round(performance.now() - lastPlay) : -1,
          lastY, accumDy, suppressRatchet, hintShown, ratchetPlays, tickVariant
        })
      };
    })();

    function toggleScrollSound() { ScrollSound.toggle(); }

    /* ── Animated section scrolling ───────────────────────────────────
       Native smooth scrolling differs per browser, so this runs its own
       fixed-duration glide with easing, and aborts instantly if the
       visitor takes over (wheel, touch or key press). */
    let scrollAnimId = null;
    function cancelScrollAnim() {
      if (scrollAnimId !== null) {
        cancelAnimationFrame(scrollAnimId);
        scrollAnimId = null;
      }
    }
    function smoothScrollToY(top, duration = 620) {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const maxTop = Math.max(0, (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight);
      const target = Math.min(Math.max(0, top), maxTop);
      const start = window.pageYOffset || window.scrollY || 0;
      const delta = target - start;

      if (reduce || Math.abs(delta) < 2) {
        window.scrollTo(0, target);
        return;
      }

      cancelScrollAnim();
      const easeInOutQuint = (t) => t < 0.5
        ? 16 * t * t * t * t * t
        : 1 - Math.pow(-2 * t + 2, 5) / 2;
      const t0 = performance.now();

      const step = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        window.scrollTo(0, start + delta * easeInOutQuint(p));
        if (p < 1) {
          scrollAnimId = requestAnimationFrame(step);
        } else {
          scrollAnimId = null;
        }
      };
      scrollAnimId = requestAnimationFrame(step);
    }
    function scrollToSectionById(id, offset = 80) {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + (window.pageYOffset || window.scrollY) - offset;
      smoothScrollToY(top);
    }
    ['wheel', 'touchstart', 'keydown'].forEach((evt) => {
      window.addEventListener(evt, cancelScrollAnim, { passive: true });
    });

    /* Play the navigation swoosh whenever an internal section link is clicked */
    document.addEventListener('click', (e) => {
      const link = e.target && e.target.closest && e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash.length < 2) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      // Animated glide to the section, clearing the fixed header
      e.preventDefault();
      const offset = 80;
      const top = Math.max(0, target.getBoundingClientRect().top + (window.pageYOffset || window.scrollY) - offset);
      smoothScrollToY(top, 700);
      try { history.replaceState(null, '', hash); } catch (err) {}
      // Navigation swoosh
      const rel = target.getBoundingClientRect().top;
      const dir = rel >= 0 ? 1 : -1; // down or up the page
      const strength = Math.min(1, Math.abs(rel) / (window.innerHeight * 6));
      ScrollSound.playNav(strength, dir);
    }, { capture: true });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', ScrollSound.init);
    } else {
      ScrollSound.init();
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.premium-nav-item');
    window.addEventListener('scroll', () => {
      let currentSectionId = '';
      const scrollPos = window.pageYOffset + 140;
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSectionId = section.getAttribute('id');
        }
      });
      if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 8) {
        currentSectionId = 'site-footer';
      }
      navLinks.forEach(link => {
        link.classList.remove('active-nav');
        const href = link.getAttribute('href');
        const pageForId = { hero: 'index.html', about: 'about.html', services: 'services.html', 'product-categories': 'product-categories.html', careers: 'careers.html', contact: 'contact.html', 'site-footer': 'contact.html' };
        const currentPage = (window.location.pathname.split('/').pop() || 'index.html');
        if (href && (href === `#${currentSectionId}` || href === pageForId[currentSectionId] && (currentPage === pageForId[currentSectionId] || currentSectionId === 'site-footer'))) {
          link.classList.add('active-nav');
        }
      });
    });

    /* ── Magnetic cursor ring + context label ───────────────────────── */
    (function initCursorRing() {
      const ring = document.getElementById('cursorRing');
      const label = document.getElementById('cursorLabel');
      if (!ring || !label) return;
      if (window.matchMedia('(pointer: coarse)').matches) return;

      let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
      let cx = tx, cy = ty, lx = tx, ly = ty, raf = null, visible = false;

      function loop() {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        lx += (tx - lx) * 0.32;
        ly += (ty - ly) * 0.32;
        ring.style.left = cx + 'px';
        ring.style.top = cy + 'px';
        label.style.left = (lx + 20) + 'px';
        label.style.top = (ly + 18) + 'px';
        raf = requestAnimationFrame(loop);
      }

      const LABELS = [
        ['a[href$=".pdf"]', 'm-link', 'Download'],
        ['#heroCarousel img, .hero-slide img', 'm-media', 'View'],
        ['#heroCarousel, .drag-hint', 'm-media', 'Drag'],
        ['button[onclick*="toggleChat"], a[href*="wa.me"]', 'm-active', 'Chat'],
        ['a, button, [role="button"]', 'm-active', 'Click'],
        ['input, textarea, select', 'm-active', 'Type']
      ];

      function resolve(el) {
        if (!el || !el.closest) return null;
        for (const [sel, cls, text] of LABELS) {
          const hit = el.closest(sel);
          if (hit) return { cls, text };
        }
        return null;
      }

      document.addEventListener('mousemove', (e) => {
        tx = e.clientX; ty = e.clientY;
        if (!visible) {
          visible = true;
          ring.style.opacity = '1';
          label.style.opacity = '0';
          cx = tx; cy = ty; lx = tx; ly = ty;
          if (!raf) loop();
        }
        const m = resolve(e.target);
        ring.className = 'magnetic-cursor' + (m ? ' ' + m.cls : '');
        if (m) {
          label.textContent = m.text;
          label.classList.add('visible');
        } else {
          label.classList.remove('visible');
        }
      }, { passive: true });

      document.addEventListener('mouseleave', () => {
        visible = false;
        ring.style.opacity = '0';
        label.classList.remove('visible');
      });

      document.addEventListener('mousedown', () => ring.style.transform = 'translate(-50%, -50%) scale(0.82)');
      document.addEventListener('mouseup', () => ring.style.transform = 'translate(-50%, -50%) scale(1)');
    })();

    /* ── Scroll progress indicator ──────────────────────────────────── */
    (function initScrollProgress() {
      const fill = document.getElementById('scrollFill');
      if (!fill) return;
      let ticking = false;
      function update() {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        fill.style.width = pct + '%';
        ticking = false;
      }
      window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }, { passive: true });
      window.addEventListener('resize', update, { passive: true });
      update();
    })();

    /* ── Kinetic headline reveal (IntersectionObserver) ─────────────── */
    (function initKineticReveal() {
      const words = document.querySelectorAll('.kinetic-word:not(.revealed)');
      if (!words.length) return;
      if (!('IntersectionObserver' in window)) {
        words.forEach(w => w.classList.add('revealed'));
        return;
      }
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      words.forEach(w => io.observe(w));
    })();
  

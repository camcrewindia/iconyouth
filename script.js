/**
 * Centralized Motion Configuration
 * Adjust speed, stagger, parallax intensity, and counter duration in one place.
 */
const MOTION_CONFIG = {
  staggerMs: 65,             // Delay between staggered reveal elements
  heroStaggerMs: 85,         // Delay between hero entrance elements
  navbarScrollThreshold: 24, // Scroll Y (px) before navbar switches to blurred/elevated state
  parallaxFactor: 0.08,      // Subtle hero arch parallax multiplier (0 = off, 0.08 = subtle)
  parallaxMaxPx: 36,         // Maximum vertical parallax shift in pixels
  mobileBreakpoint: 960,     // Disable heavy effects (parallax) below this width
  counterDurationMs: 900,    // Duration of hero stat number count-up
  speakerSlideMs: 3600,      // Auto-advance interval for hero speaker showcase
};

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -----------------------------------------
     1. Navbar Scroll State & Mobile Drawer
     ----------------------------------------- */
  const navbarWrapper = document.querySelector('.navbar-wrapper');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (navbarWrapper) {
    const updateNavbarScroll = () => {
      navbarWrapper.classList.toggle('is-scrolled', window.scrollY > MOTION_CONFIG.navbarScrollThreshold);
    };
    updateNavbarScroll();
    window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  }

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && navbarWrapper && !navbarWrapper.contains(e.target)) {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active nav link highlight on scroll
  const sectionIds = ['about', 'tracks', 'ideathon', 'schedule', 'guidelines', 'contact'];
  const navItems = document.querySelectorAll('.nav-links a');
  if (navItems.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navItems.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
    });
  }

  /* -----------------------------------------
     2. Tab Switchers (Tracks, Schedule, Guidelines)
     ----------------------------------------- */
  function initTabs(tabSelector, panelSelector, dataAttr) {
    const tabs = document.querySelectorAll(tabSelector);
    const panels = document.querySelectorAll(panelSelector);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute(dataAttr);

        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        panels.forEach((p) => p.classList.remove('active'));

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) {
          targetPanel.classList.add('active');
          targetPanel.querySelectorAll('.reveal').forEach((el) => {
            el.classList.add('is-visible');
          });
        }
      });
    });
  }

  initTabs('.track-tab', '.track-panel', 'data-track');
  initTabs('.sched-tab', '.schedule-day', 'data-day');
  initTabs('.guide-tab', '.guide-panel', 'data-guide');

  /* -----------------------------------------
     3. Button Ripple Micro-interaction
     ----------------------------------------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        btn.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });
  }

  /* -----------------------------------------
     4. Hero Staggered Page-Load & Scroll Reveals
     ----------------------------------------- */
  function registerRevealGroup(selector, extraClass = '', staggerMs = MOTION_CONFIG.staggerMs) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el, index) => {
      el.classList.add('reveal');
      if (extraClass) el.classList.add(extraClass);
      const cappedIndex = index % 8;
      el.style.setProperty('--reveal-delay', `${cappedIndex * staggerMs}ms`);
    });
  }

  // Hero page-load stagger
  registerRevealGroup('.hero-left > *', '', MOTION_CONFIG.heroStaggerMs);
  registerRevealGroup('.hero-arch', 'reveal-scale', 120);
  registerRevealGroup('.hero-right', 'reveal-right', 180);

  // Sections & major containers
  registerRevealGroup('.section-head, .section-header-inline', '', 0);
  registerRevealGroup('.about-card-dark', 'reveal-left', 40);
  registerRevealGroup('.objectives-panel', 'reveal-right', 100);
  registerRevealGroup('.tracks-showcase', 'reveal-scale', 60);
  registerRevealGroup('.ideathon-wrapper', 'reveal-scale', 60);
  registerRevealGroup('.schedule-card', '', 60);
  registerRevealGroup('.guide-panels', '', 60);
  registerRevealGroup('.eligibility-box', 'reveal-left', 40);
  registerRevealGroup('.reg-card-dark', 'reveal-right', 100);
  registerRevealGroup('.footer-left', 'reveal-left', 40);
  registerRevealGroup('.footer-contact-card', 'reveal-right', 100);

  // Individual objects, cards, pills, and rows with stagger
  registerRevealGroup('.collab-pill', '', 80);
  registerRevealGroup('.objective-item', '', 60);
  registerRevealGroup('.workshop-card', 'reveal-scale', 70);
  registerRevealGroup('.focus-chip', '', 55);
  registerRevealGroup('.sched-row', '', 45);
  registerRevealGroup('.spec-pill', 'reveal-scale', 50);
  registerRevealGroup('.inst-pill', 'reveal-scale', 40);
  registerRevealGroup('.nomination-note', '', 80);
  registerRevealGroup('.sp-card', 'reveal-scale', 45);
  registerRevealGroup('.feedback-info', 'reveal-left', 40);
  registerRevealGroup('.feedback-card', 'reveal-right', 100);
  registerRevealGroup('.reg-form-card', '', 60);

  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* -----------------------------------------
     5. Animated Stat Counters (Hero Stats)
     ----------------------------------------- */
  const statValues = document.querySelectorAll('.stat-value');
  if (!prefersReducedMotion && statValues.length) {
    const animateCounter = (el) => {
      const original = el.textContent.trim();
      const match = original.match(/^([^\d]*)(\d+)(.*)$/);
      if (!match) return;

      const [, prefix, numStr, suffix] = match;
      const target = parseInt(numStr, 10);
      const padLen = numStr.length > 1 && numStr.startsWith('0') ? numStr.length : 0;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / MOTION_CONFIG.counterDurationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        const formatted = padLen ? String(current).padStart(padLen, '0') : String(current);
        el.textContent = `${prefix}${formatted}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = original;
        }
      };

      requestAnimationFrame(tick);
    };

    const statsContainer = document.querySelector('.hero-stats');
    if (statsContainer && 'IntersectionObserver' in window) {
      const statsObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            statValues.forEach(animateCounter);
            statsObserver.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      statsObserver.observe(statsContainer);
    }
  }

  /* -----------------------------------------
     6. Subtle Hero Parallax (Desktop Only)
     ----------------------------------------- */
  const heroSection = document.querySelector('.hero');
  const heroArch = document.querySelector('.hero-arch');

  if (!prefersReducedMotion && heroSection && heroArch) {
    let ticking = false;

    const applyParallax = () => {
      ticking = false;
      if (window.innerWidth <= MOTION_CONFIG.mobileBreakpoint) {
        heroArch.style.transform = '';
        return;
      }
      const scrollY = window.scrollY;
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      if (scrollY <= heroBottom) {
        const shift = Math.min(scrollY * MOTION_CONFIG.parallaxFactor, MOTION_CONFIG.parallaxMaxPx);
        heroArch.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(applyParallax);
        }
      },
      { passive: true }
    );
  }

  /* -----------------------------------------
     7. Hero Speaker Arch Slideshow (20 Speakers)
     ----------------------------------------- */
  const archSlides = document.querySelectorAll('.arch-slide');
  const speakerNameEl = document.getElementById('speakerName');
  const speakerCounterEl = document.getElementById('speakerCounter');
  const prevSpeakerBtn = document.getElementById('prevSpeaker');
  const nextSpeakerBtn = document.getElementById('nextSpeaker');

  if (archSlides.length > 1) {
    let currentSlide = 0;
    let slideTimer = null;

    const showSlide = (idx) => {
      const normalized = (idx + archSlides.length) % archSlides.length;
      archSlides.forEach((s, i) => s.classList.toggle('active', i === normalized));
      if (speakerNameEl) {
        speakerNameEl.textContent = archSlides[normalized].getAttribute('data-name') || '';
      }
      if (speakerCounterEl) {
        speakerCounterEl.textContent = `${normalized + 1} / ${archSlides.length}`;
      }
      currentSlide = normalized;
    };

    const startAutoSlide = () => {
      if (prefersReducedMotion) return;
      clearInterval(slideTimer);
      slideTimer = setInterval(() => {
        showSlide(currentSlide + 1);
      }, MOTION_CONFIG.speakerSlideMs);
    };

    if (prevSpeakerBtn) {
      prevSpeakerBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        startAutoSlide();
      });
    }

    if (nextSpeakerBtn) {
      nextSpeakerBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        startAutoSlide();
      });
    }

    startAutoSlide();
  }

  /* -----------------------------------------
     8. Speakers Page: Filter, Search & Modal
     ----------------------------------------- */
  const speakerCards = document.querySelectorAll('.sp-card');
  const speakerGroups = document.querySelectorAll('.speaker-group');
  const filterBtns = document.querySelectorAll('.sp-filter');
  const searchInput = document.getElementById('speakerSearch');
  const emptyState = document.getElementById('speakersEmpty');
  const modal = document.getElementById('speakerModal');
  const closeModalBtn = document.getElementById('closeSpeakerModal');

  if (speakerCards.length) {
    let activeFilter = 'all';

    const applySpeakerFilters = () => {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let visibleCount = 0;

      speakerCards.forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        const name = (card.getAttribute('data-name') || '').toLowerCase();
        const role = (card.getAttribute('data-role') || '').toLowerCase();
        const track = (card.getAttribute('data-track') || '').toLowerCase();

        const matchesCat = activeFilter === 'all' || cat === activeFilter;
        const matchesQuery = !query || name.includes(query) || role.includes(query) || track.includes(query);
        const show = matchesCat && matchesQuery;

        card.hidden = !show;
        if (show) {
          card.classList.add('is-visible');
          visibleCount++;
        }
      });

      speakerGroups.forEach((group) => {
        const visibleInGroup = group.querySelectorAll('.sp-card:not([hidden])').length;
        group.hidden = visibleInGroup === 0;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter') || 'all';
        applySpeakerFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applySpeakerFilters);
    }

    // Modal handlers
    const modalImg = document.getElementById('modalSpeakerImg');
    const modalName = document.getElementById('modalSpeakerName');
    const modalRole = document.getElementById('modalSpeakerRole');
    const modalTrack = document.getElementById('modalSpeakerTrack');
    const modalBio = document.getElementById('modalSpeakerBio');
    const modalSession = document.getElementById('modalSpeakerSession');

    const openSpeakerModal = (card) => {
      if (!modal) return;
      const img = card.querySelector('.sp-card-media img');
      if (modalImg && img) {
        modalImg.src = img.src;
        modalImg.alt = img.alt;
      }
      if (modalName) modalName.textContent = card.getAttribute('data-name') || '';
      if (modalRole) modalRole.textContent = card.getAttribute('data-role') || '';
      if (modalTrack) modalTrack.textContent = card.getAttribute('data-track') || '';
      if (modalBio) modalBio.textContent = card.getAttribute('data-bio') || '';
      if (modalSession) modalSession.textContent = card.getAttribute('data-session') || 'Feb 02–04, 2027';

      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeSpeakerModal = () => {
      if (!modal) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    speakerCards.forEach((card) => {
      const btn = card.querySelector('.sp-action-btn');
      if (btn) {
        btn.addEventListener('click', () => openSpeakerModal(card));
      }
    });

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', closeSpeakerModal);
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSpeakerModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closeSpeakerModal();
      }
    });
  }

  /* -----------------------------------------
     9. Speakers Page: Feedback Form & Stars
     ----------------------------------------- */
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackStars = document.querySelectorAll('.fb-star');
  const feedbackStatus = document.getElementById('feedbackStatus');

  if (feedbackForm) {
    let selectedRating = 5;

    feedbackStars.forEach((star) => {
      star.addEventListener('click', () => {
        selectedRating = parseInt(star.getAttribute('data-rating'), 10) || 5;
        feedbackStars.forEach((s) => {
          const val = parseInt(s.getAttribute('data-rating'), 10);
          s.classList.toggle('active', val <= selectedRating);
        });
      });
    });

    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('fbName')?.value || '').trim();
      const email = (document.getElementById('fbEmail')?.value || '').trim();
      const message = (document.getElementById('fbMessage')?.value || '').trim();

      if (!name || !email || !message) {
        if (feedbackStatus) {
          feedbackStatus.textContent = 'Please fill in your name, email, and feedback message.';
          feedbackStatus.classList.add('is-error');
          feedbackStatus.hidden = false;
        }
        return;
      }

      if (feedbackStatus) {
        feedbackStatus.textContent = `Thank you, ${name}! Your ${selectedRating}-star feedback has been recorded for ICON YOUTH 2027.`;
        feedbackStatus.classList.remove('is-error');
        feedbackStatus.hidden = false;
      }
      feedbackForm.reset();
      selectedRating = 5;
      feedbackStars.forEach((s) => s.classList.add('active'));
    });
  }

  /* -----------------------------------------
     10. Registration Page: Type Switch, Files & Submit
     ----------------------------------------- */
  const delegateRegForm = document.getElementById('delegateRegForm');
  const typeIndianBtn = document.getElementById('typeIndianBtn');
  const typeIntlBtn = document.getElementById('typeIntlBtn');
  const letterFieldLabel = document.getElementById('letterFieldLabel');
  const officialGoogleFormLink = document.getElementById('officialGoogleFormLink');
  const regCountryInput = document.getElementById('regCountry');
  const regFormStatus = document.getElementById('regFormStatus');

  if (delegateRegForm) {
    let delegateType = 'indian';

    const setDelegateType = (type) => {
      delegateType = type === 'international' ? 'international' : 'indian';
      if (typeIndianBtn) {
        const isIndian = delegateType === 'indian';
        typeIndianBtn.classList.toggle('active', isIndian);
        typeIndianBtn.setAttribute('aria-selected', String(isIndian));
      }
      if (typeIntlBtn) {
        const isIntl = delegateType === 'international';
        typeIntlBtn.classList.toggle('active', isIntl);
        typeIntlBtn.setAttribute('aria-selected', String(isIntl));
      }
      if (letterFieldLabel) {
        letterFieldLabel.innerHTML =
          delegateType === 'international'
            ? 'Upload Nomination Letter (if applicable) <span class="req">*</span>'
            : 'Upload Deputation Letter (if applicable) <span class="req">*</span>';
      }
      if (officialGoogleFormLink) {
        officialGoogleFormLink.href =
          delegateType === 'international'
            ? 'https://forms.gle/7nDGgMMvH1UVkJLPA'
            : 'https://forms.gle/XtkQBwirVg2gfbth9';
      }
      if (regCountryInput) {
        if (delegateType === 'indian' && !regCountryInput.value) {
          regCountryInput.value = 'India';
        } else if (delegateType === 'international' && regCountryInput.value === 'India') {
          regCountryInput.value = '';
        }
      }
    };

    const urlParams = new URLSearchParams(window.location.search);
    const paramType = urlParams.get('type');
    if (paramType === 'international' || paramType === 'indian') {
      setDelegateType(paramType);
    }

    if (typeIndianBtn) typeIndianBtn.addEventListener('click', () => setDelegateType('indian'));
    if (typeIntlBtn) typeIntlBtn.addEventListener('click', () => setDelegateType('international'));

    const bindFilePreview = (inputId, labelId) => {
      const input = document.getElementById(inputId);
      const label = document.getElementById(labelId);
      if (!input || !label) return;
      input.addEventListener('change', () => {
        const file = input.files && input.files[0];
        if (file) {
          const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
          label.textContent = `${file.name} (${sizeMb} MB)`;
        } else {
          label.textContent = 'No file selected (PDF, DOC, Image • Max 100 MB)';
        }
      });
    };

    bindFilePreview('regIdCard', 'regIdCardName');
    bindFilePreview('regLetter', 'regLetterName');

    delegateRegForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = (document.getElementById('regFullName')?.value || '').trim();
      const email = (document.getElementById('regEmail')?.value || '').trim();
      const requiredChecks = delegateRegForm.querySelectorAll('input[name="declarations"]');
      const allDeclared = Array.from(requiredChecks).every((cb) => cb.checked);

      if (!delegateRegForm.checkValidity() || !allDeclared) {
        if (regFormStatus) {
          regFormStatus.textContent =
            'Please complete all required fields, upload the required documents, and confirm all 4 declarations.';
          regFormStatus.classList.add('is-error');
          regFormStatus.hidden = false;
        }
        delegateRegForm.reportValidity();
        return;
      }

      if (regFormStatus) {
        const categoryLabel = delegateType === 'international' ? 'International Delegate' : 'Indian Delegate';
        regFormStatus.textContent = `Registration submitted for ${fullName} (${categoryLabel}). Confirmation details will be sent to ${email} by the ICON YOUTH 2027 Organising Committee.`;
        regFormStatus.classList.remove('is-error');
        regFormStatus.hidden = false;
      }
      delegateRegForm.reset();
      const idName = document.getElementById('regIdCardName');
      const letterName = document.getElementById('regLetterName');
      if (idName) idName.textContent = 'No file selected (PDF, DOC, Image • Max 100 MB)';
      if (letterName) letterName.textContent = 'No file selected (PDF, DOC, Image • Max 100 MB)';
    });
  }
});

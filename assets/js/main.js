/* ==========================================================================
   Smart Point Tourism — GSAP 3 Hero Slider + Quick-Search + ScrollTrigger
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  // 1. Scroll Progress & Scroll-to-Top
  const scrollBtn = document.getElementById('scrollTopBtn');
  const progressBar = document.querySelector('.q-scroll-progress');

  function onScroll() {
    const y = window.scrollY;
    if (scrollBtn) scrollBtn.classList.toggle('show', y > 320);
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollBtn) {
    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 1B. Homepage trust highlights carousel (compact 1.5 cards on mobile)
  const trustEl = document.querySelector('.trust-swiper');
  if (trustEl && typeof Swiper !== 'undefined') {
    new Swiper(trustEl, {
      slidesPerView: 1.5,
      spaceBetween: 10,
      speed: 550,
      loop: true,
      watchOverflow: true,
      autoplay: { delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: {
        nextEl: '.trust-next',
        prevEl: '.trust-prev'
      },
      pagination: {
        el: '.trust-pagination',
        clickable: true
      },
      breakpoints: {
        576: { slidesPerView: 2.5, spaceBetween: 12 },
        992: { slidesPerView: 4, spaceBetween: 14 }
      }
    });
  }

  // 2. Full GSAP Kinetic Hero Banner (Word Mask Reveal + Curtain Wipe + Mouse Parallax + Progress)
  const heroEl = document.querySelector('.sp-hero-swiper');
  const heroFrame = document.querySelector('.tr-hero-frame');
  if (heroEl && typeof Swiper !== 'undefined') {
    // Inject live GSAP slide progress bar inside hero frame
    let heroProg = null;
    if (heroFrame) {
      heroProg = document.createElement('div');
      heroProg.className = 'tr-hero-progress';
      heroFrame.appendChild(heroProg);
    }

    // Split slide titles into masked words once for crisp GSAP kinetic text reveal
    function prepareWordMask(titleEl) {
      if (!titleEl || titleEl.dataset.masked === '1') return;
      const nodes = Array.from(titleEl.childNodes);
      titleEl.innerHTML = '';
      nodes.forEach(function (node) {
        if (node.nodeType === 3) {
          node.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              titleEl.appendChild(document.createTextNode(part));
            } else {
              const wrap = document.createElement('span');
              wrap.className = 'gs-word-wrap';
              const inner = document.createElement('span');
              inner.className = 'gs-word-inner';
              inner.textContent = part;
              wrap.appendChild(inner);
              titleEl.appendChild(wrap);
            }
          });
        } else if (node.nodeType === 1) {
          const wrap = document.createElement('span');
          wrap.className = 'gs-word-wrap';
          const inner = document.createElement('span');
          inner.className = 'gs-word-inner';
          inner.appendChild(node.cloneNode(true));
          wrap.appendChild(inner);
          titleEl.appendChild(wrap);
        }
      });
      titleEl.dataset.masked = '1';
    }

    heroEl.querySelectorAll('.sp-slide-title').forEach(prepareWordMask);

    function animateSlide(swiper) {
      if (typeof gsap === 'undefined') return;
      const slide = swiper.slides[swiper.activeIndex];
      if (!slide) return;
      const bg = slide.querySelector('.sp-hero-slide-bg');
      const badge = slide.querySelector('.sp-slide-badge');
      const words = slide.querySelectorAll('.gs-word-inner');
      const desc = slide.querySelector('.sp-slide-desc');
      const btns = slide.querySelectorAll('.sp-slide-btns > *');

      gsap.killTweensOf([bg, badge, words, desc, btns, heroProg]);

      if (bg) {
        gsap.fromTo(
          bg,
          { scale: 1.18, clipPath: 'inset(0% 100% 0% 0%)' },
          { scale: 1.03, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut' }
        );
        gsap.to(bg, { scale: 1.0, duration: 4.5, delay: 1.15, ease: 'none' });
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (badge) {
        tl.fromTo(badge, { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5 }, 0.25);
      }
      if (words.length) {
        tl.fromTo(words, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.055 }, 0.35);
      }
      if (desc) {
        tl.fromTo(desc, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.65);
      }
      if (btns.length) {
        tl.fromTo(btns, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, clearProps: 'transform' }, 0.8);
      }
      if (heroProg) {
        gsap.fromTo(heroProg, { width: '0%' }, { width: '100%', duration: 5.5, ease: 'none' });
      }
    }

    const heroSwiper = new Swiper('.sp-hero-swiper', {
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      speed: 900,
      autoplay: { delay: 5500, disableOnInteraction: false },
      navigation: { nextEl: '#heroNextBtn', prevEl: '#heroPrevBtn' },
      on: {
        init: function () { animateSlide(this); },
        slideChangeTransitionStart: function () { animateSlide(this); }
      }
    });

    // Subtle GSAP Mouse Parallax on Hero Banner
    if (heroFrame && typeof gsap !== 'undefined') {
      heroFrame.addEventListener('mousemove', function (e) {
        const rect = heroFrame.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
        const activeBg = heroEl.querySelector('.swiper-slide-active .sp-hero-slide-bg');
        if (activeBg) {
          gsap.to(activeBg, { x: -x, y: -y, duration: 0.6, ease: 'power2.out', overwrite: 'auto' });
        }
      });
      heroFrame.addEventListener('mouseleave', function () {
        const activeBg = heroEl.querySelector('.swiper-slide-active .sp-hero-slide-bg');
        if (activeBg) gsap.to(activeBg, { x: 0, y: 0, duration: 0.8, ease: 'power3.out' });
      });

      // Entrance animation for Quick-Search Dock
      const searchDock = document.querySelector('.tr-search-card');
      if (searchDock) {
        gsap.from(searchDock, { y: 40, opacity: 0, duration: 0.85, delay: 0.6, ease: 'power3.out', clearProps: 'transform' });
      }
    }
  }

  // 3. GSAP ScrollTrigger Reveals & Counters
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.gs-reveal').forEach(function (el) {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 87%', once: true }
      });
    });

    if (document.querySelectorAll('.gs-card').length) {
      ScrollTrigger.batch('.gs-card', {
        start: 'top 88%',
        once: true,
        onEnter: function (batch) {
          gsap.from(batch, {
            y: 36,
            opacity: 0,
            duration: 0.68,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        }
      });
    }

    document.querySelectorAll('.gs-counter').forEach(function (el) {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: function () {
          gsap.to(obj, {
            val: target,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: function () {
              const t = target >= 1000
                ? Math.round(obj.val).toLocaleString()
                : (Number.isInteger(target) ? Math.round(obj.val) : obj.val.toFixed(1));
              el.textContent = t + suffix;
            }
          });
        }
      });
    });
  }

  // 4. Category Filter Tabs + Quick-Search Bar Sync
  const filterBtns = document.querySelectorAll('.sp-filter-btn');
  const filterItems = document.querySelectorAll('.tour-filter-item');

  function applyCategoryFilter(cat) {
    filterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-filter') === cat));
    const shown = [];
    filterItems.forEach(function (item) {
      if (cat === 'all' || item.getAttribute('data-category') === cat) {
        item.classList.remove('d-none');
        shown.push(item);
      } else {
        item.classList.add('d-none');
      }
    });
    if (typeof gsap !== 'undefined' && shown.length) {
      gsap.fromTo(shown, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.04, ease: 'power2.out', clearProps: 'transform' });
    }
  }

  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyCategoryFilter(btn.getAttribute('data-filter'));
      });
    });
  }

  const quickSearchForm = document.getElementById('quickSearchForm');
  if (quickSearchForm) {
    quickSearchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const cat = document.getElementById('quickCat')?.value || 'all';
      applyCategoryFilter(cat);
      const toursSec = document.getElementById('tours');
      if (toursSec) toursSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 5. Booking & Contact Form Handlers
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const fname = (document.getElementById('firstName')?.value || '').trim();
      const lname = (document.getElementById('lastName')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const phone = (document.getElementById('phone')?.value || '').trim();
      const pickup = (document.getElementById('pickup')?.value || '').trim();
      const datePerson = (document.getElementById('datePerson')?.value || '').trim();
      const tour = (document.getElementById('tourSelect')?.value || '').trim();
      const notes = (document.getElementById('tourNotes')?.value || '').trim();

      const msgBox = document.getElementById('formSuccessMsg');
      if (msgBox) msgBox.classList.remove('d-none');

      const waText = encodeURIComponent(
        `Hello Smart Point Tourism! I would like to book:\nName: ${fname} ${lname}\nEmail: ${email}\nPhone: ${phone}\nTour: ${tour}\nPick-Up: ${pickup}\nDate & Persons: ${datePerson}\nNotes: ${notes}`
      );
      const waLink = document.getElementById('waConfirmLink');
      if (waLink) waLink.href = `https://wa.me/971504647655?text=${waText}`;
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const msgBox = document.getElementById('contactSuccessMsg');
      if (msgBox) msgBox.classList.remove('d-none');
      contactForm.reset();
    });
  }

  // 6. GSAP Cursor-Tracking Liquid Flair + Magnetic Pull + Elastic Click (All Buttons)
  if (typeof gsap !== 'undefined') {
    const flairButtons = document.querySelectorAll('.tr-btn, .tr-card-book, .sp-filter-btn');
    flairButtons.forEach(function (btn) {
      // Wrap existing children in label span so z-index stays above liquid flair
      const label = document.createElement('span');
      label.className = 'gs-btn-label';
      while (btn.firstChild) {
        label.appendChild(btn.firstChild);
      }
      const flair = document.createElement('span');
      flair.className = 'gs-btn-flair';
      btn.appendChild(flair);
      btn.appendChild(label);

      const xSet = gsap.quickSetter(flair, 'xPercent');
      const ySet = gsap.quickSetter(flair, 'yPercent');

      function getXY(e) {
        const rect = btn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        return {
          x: gsap.utils.clamp(0, 100, x),
          y: gsap.utils.clamp(0, 100, y)
        };
      }

      btn.addEventListener('mouseenter', function (e) {
        const { x, y } = getXY(e);
        gsap.set(flair, { left: x + '%', top: y + '%' });
        gsap.to(flair, { scale: 1, duration: 0.48, ease: 'power2.out', overwrite: 'auto' });
        const icon = label.querySelector('i');
        if (icon) gsap.to(icon, { x: 4, duration: 0.3, ease: 'power2.out' });
      });

      btn.addEventListener('mousemove', function (e) {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        gsap.to(flair, {
          left: relX + 'px',
          top: relY + 'px',
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto'
        });

        // Subtle magnetic pull on main buttons
        if (btn.classList.contains('tr-btn')) {
          const mx = ((relX / rect.width) - 0.5) * 10;
          const my = ((relY / rect.height) - 0.5) * 8;
          gsap.to(btn, { x: mx, y: my, duration: 0.3, ease: 'power2.out' });
        }
      });

      btn.addEventListener('mouseleave', function (e) {
        const rect = btn.getBoundingClientRect();
        gsap.to(flair, {
          left: (e.clientX - rect.left) + 'px',
          top: (e.clientY - rect.top) + 'px',
          scale: 0,
          duration: 0.38,
          ease: 'power2.in',
          overwrite: 'auto'
        });
        gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)' });
        const icon = label.querySelector('i');
        if (icon) gsap.to(icon, { x: 0, duration: 0.3, ease: 'power2.out' });
      });

      btn.addEventListener('mousedown', function () {
        gsap.to(btn, { scale: 0.94, duration: 0.12, ease: 'power2.out' });
      });
      btn.addEventListener('mouseup', function () {
        gsap.to(btn, { scale: 1, duration: 0.35, ease: 'elastic.out(1, 0.4)' });
      });
    });

    // Magnetic + Elastic Pop for Icon Buttons & Floating WhatsApp Pill
    const magButtons = document.querySelectorAll('.tr-card-wa, .tr-arrow-btn, .sp-wa-widget, .sp-scroll-top');
    magButtons.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        const r = el.getBoundingClientRect();
        const mx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        const my = ((e.clientY - r.top) / r.height - 0.5) * 10;
        gsap.to(el, { x: mx, y: my, scale: 1.05, duration: 0.25, ease: 'power2.out' });
      });
      el.addEventListener('mouseleave', function () {
        gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.4)' });
      });
      el.addEventListener('mousedown', function () {
        gsap.to(el, { scale: 0.92, duration: 0.1 });
      });
      el.addEventListener('mouseup', function () {
        gsap.to(el, { scale: 1.05, duration: 0.3, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }
});

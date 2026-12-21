/* ==========================================================================
   Smart Point Tourism — Full GSAP 3 + ScrollTrigger Engine (/js/main.js)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof gsap !== 'undefined' && !document.querySelector('.pds-activity-redesign');

  // 1. Sticky Header Shadow & Scroll Progress Bar
  const header = document.querySelector('.site-h');
  const progress = document.querySelector('.scroll-progress');
  window.addEventListener('scroll', function () {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 30);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }, { passive: true });

  // Back to Top
  document.querySelectorAll('.totop').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 2. 2-Level Mobile Slide-In Drawer (Main Menu + Visual Tours Sub-Drawer)
  const burger = document.getElementById('burgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  const scrim = document.getElementById('drawerScrim');
  const openToursBtn = document.getElementById('drawerOpenTours');
  const backMainBtn = document.getElementById('drawerBackMain');

  function setDrawer(open) {
    if (!drawer || !scrim) return;
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.classList.toggle('on', open);
    scrim.classList.toggle('on', open);
    if (!open) drawer.classList.remove('sub-open');
    document.body.style.overflow = open ? 'hidden' : '';
    if (hasGSAP && !prefersReduced && open) {
      const panel = drawer.querySelector('.dpanel-main');
      const links = drawer.querySelectorAll('.dpanel-main .mlink, .dpanel-main .mlink-btn');
      gsap.killTweensOf([panel, links]);
      gsap.fromTo(panel,{x:30,opacity:.75},{x:0,opacity:1,duration:.46,ease:'power3.out'});
      gsap.fromTo(links,{y:15,opacity:0},{y:0,opacity:1,duration:.36,stagger:.045,delay:.08,ease:'power3.out',clearProps:'transform'});
    }
  }
  if (burger) burger.addEventListener('click', () => setDrawer(true));
  if (scrim) scrim.addEventListener('click', () => setDrawer(false));
  document.querySelectorAll('.dclose').forEach((btn) => btn.addEventListener('click', () => setDrawer(false)));
  if (openToursBtn && drawer) openToursBtn.addEventListener('click', () => {
    drawer.classList.add('sub-open');
    if (hasGSAP && !prefersReduced) {
      gsap.fromTo(drawer.querySelectorAll('.dpanel-sub .dtour-card'),{x:20,opacity:0},{x:0,opacity:1,duration:.32,stagger:.035,ease:'power3.out',clearProps:'transform'});
    }
  });
  if (backMainBtn && drawer) backMainBtn.addEventListener('click', () => drawer.classList.remove('sub-open'));
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('on')) {
      setDrawer(false);
      if (burger) burger.focus();
    }
  });

  // 3. Full-GSAP Cinematic Hero Slider + Ken Burns + Masked Line Reveal + Autoplay Dock
  const heroCine = document.getElementById('heroCine');
  if (heroCine) {
    const slides = Array.from(heroCine.querySelectorAll('.hc-slide'));
    const tabs = Array.from(heroCine.querySelectorAll('.hc-tab'));
    const filters = Array.from(heroCine.querySelectorAll('.hc-filter'));
    const numEl = document.getElementById('hcNum');
    const tagEl = document.getElementById('hcTag');
    const line1El = document.getElementById('hcLine1');
    const line2El = document.getElementById('hcLine2');
    const leadEl = document.getElementById('hcLead');
    const priceEl = document.getElementById('hcPrice');
    const counterEl = document.getElementById('hcCounter');
    const metaEl = document.getElementById('hcMeta');
    const detailLink = document.getElementById('hcDetailLink');
    const prevBtn = document.getElementById('hcPrev');
    const nextBtn = document.getElementById('hcNext');

    let current = 0;
    let progressTween = null;
    let sliderPaused = false;
    const pauseBtn = document.getElementById('hcPause');
    const SLIDE_DURATION = 6;

    function runProgressBar(idx) {
      if (progressTween) progressTween.kill();
      tabs.forEach(function (t) {
        const bar = t.querySelector('.hc-tab-bar');
        if (bar && hasGSAP) gsap.set(bar, { scaleX: 0 });
      });
      const activeBar = tabs[idx] ? tabs[idx].querySelector('.hc-tab-bar') : null;
      if (activeBar && hasGSAP && !prefersReduced && !sliderPaused) {
        progressTween = gsap.fromTo(
          activeBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: SLIDE_DURATION,
            ease: 'none',
            onComplete: function () {
              goToSlide((current + 1) % slides.length);
            }
          }
        );
      }
    }

    function goToSlide(nextIdx) {
      if (nextIdx === current || !slides[nextIdx]) return;
      const prevIdx = current;
      current = nextIdx;
      const tab = tabs[nextIdx];

      tabs.forEach((t, i) => { t.classList.toggle('active', i === nextIdx); t.setAttribute('aria-selected', i === nextIdx ? 'true' : 'false'); });
      filters.forEach((filter, i) => filter.classList.toggle('active', i === nextIdx));

      // Crossfade & Ken Burns background image
      const prevSlide = slides[prevIdx];
      const nextSlide = slides[nextIdx];
      const nextImg = nextSlide.querySelector('img');

      if (hasGSAP && !prefersReduced) {
        gsap.set(nextSlide, { autoAlpha: 0, zIndex: 2 });
        gsap.set(prevSlide, { zIndex: 1 });
        gsap.to(nextSlide, { autoAlpha: 1, duration: 0.9, ease: 'power2.out', onComplete: function () {
          prevSlide.classList.remove('active');
          nextSlide.classList.add('active');
          gsap.set(prevSlide, { autoAlpha: 0 });
        }});
        if (nextImg) {
          gsap.fromTo(nextImg, { scale: 1.12 }, { scale: 1.0, duration: SLIDE_DURATION + 1.2, ease: 'power1.out' });
        }

        // Masked editorial headline swap
        const tlSwap = gsap.timeline();
        tlSwap
          .to([line1El, line2El], { yPercent: -105, duration: 0.3, ease: 'power2.in', stagger: 0.04 })
          .to([leadEl, '.hc-sp-price-row', '.hc-sp-meta'], { opacity: 0, y: -8, duration: 0.22 }, '<')
          .add(function () {
            if (numEl) numEl.textContent = tab.dataset.num;
            if (tagEl) tagEl.textContent = tab.dataset.tag;
            if (line1El) line1El.textContent = tab.dataset.line1;
            if (line2El) line2El.textContent = tab.dataset.line2;
            if (leadEl) leadEl.textContent = tab.dataset.lead;
            if (priceEl) priceEl.textContent = tab.dataset.price;
            if (counterEl) counterEl.textContent = tab.dataset.num + ' / 0' + slides.length;
            if (detailLink) detailLink.href = tab.dataset.link;
            if (metaEl) {
              metaEl.innerHTML = '<span><i class="far fa-clock"></i> ' + tab.dataset.duration + '</span><span><i class="fas fa-car-side"></i> ' + tab.dataset.pickup + '</span>';
            }
          })
          .fromTo([line1El, line2El], { yPercent: 110 }, { yPercent: 0, duration: 0.65, ease: 'power4.out', stagger: 0.08 })
          .fromTo([leadEl, '.hc-sp-price-row', '.hc-sp-meta'], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, '-=0.45');
      } else {
        prevSlide.classList.remove('active');
        nextSlide.classList.add('active');
        if (numEl) numEl.textContent = tab.dataset.num;
        if (tagEl) tagEl.textContent = tab.dataset.tag;
        if (line1El) line1El.textContent = tab.dataset.line1;
        if (line2El) line2El.textContent = tab.dataset.line2;
        if (leadEl) leadEl.textContent = tab.dataset.lead;
        if (priceEl) priceEl.textContent = tab.dataset.price;
        if (counterEl) counterEl.textContent = tab.dataset.num + ' / 0' + slides.length;
        if (detailLink) detailLink.href = tab.dataset.link;
      }

      runProgressBar(nextIdx);
    }

    // Initial Cinematic Entrance Timeline
    if (hasGSAP && !prefersReduced) {
      const firstImg = slides[0] ? slides[0].querySelector('img') : null;
      if (firstImg) {
        gsap.fromTo(firstImg, { scale: 1.14 }, { scale: 1.0, duration: SLIDE_DURATION + 1.2, ease: 'power1.out' });
      }
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro
        .from('.gs-hc-in', { y: 24, opacity: 0, duration: 0.7, stagger: 0.09, clearProps: 'transform' })
        .from([line1El, line2El], { yPercent: 112, duration: 0.85, stagger: 0.1 }, '-=0.65')
        .from('.gs-hc-card', { x: 36, opacity: 0, duration: 0.8, clearProps: 'transform' }, '-=0.65');

      // Subtle ScrollTrigger Parallax on Hero Backdrop
      // Keep the background fixed on phones so the hero image never drifts out of frame.
      if (typeof ScrollTrigger !== 'undefined' && window.matchMedia('(min-width: 768px)').matches) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.to('.hc-bg-wrap', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroCine,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
      runProgressBar(0);
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () { goToSlide(idx); });
      tab.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const next = (idx + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
          tabs[next].focus();
          goToSlide(next);
        }
      });
    });
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      sliderPaused = !sliderPaused;
      if (progressTween) progressTween.paused(sliderPaused);
      pauseBtn.setAttribute('aria-pressed', sliderPaused ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', sliderPaused ? 'Resume featured tour slider' : 'Pause featured tour slider');
      pauseBtn.innerHTML = sliderPaused ? '<i class="fa-solid fa-play"></i>' : '<i class="fa-solid fa-pause"></i>';
      if (!sliderPaused) runProgressBar(current);
    });
    filters.forEach(function (filter) {
      filter.addEventListener('click', function () {
        const targetIndex = Number(filter.dataset.filterIndex);
        if (Number.isInteger(targetIndex)) goToSlide(targetIndex);
      });
    });
    if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide((current - 1 + slides.length) % slides.length); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide((current + 1) % slides.length); });
  }

  // 4. GSAP 3 + ScrollTrigger Animations Across Every Section
  if (!prefersReduced && hasGSAP && typeof ScrollTrigger !== 'undefined' && window.matchMedia('(min-width: 768px)').matches) {
    gsap.registerPlugin(ScrollTrigger);

    // Floating Trust Bar Pop-In
    if (document.querySelector('.tbar')) {
      gsap.from('.tbar .ti', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.35
      });
    }

    // Section Headings Reveal
    gsap.utils.toArray('.shead, .gs-reveal').forEach(function (el) {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });

    // Staggered Tour Cards (.tc)
    if (document.querySelectorAll('.tc').length) {
      ScrollTrigger.batch('.tc', {
        start: 'top 87%',
        once: true,
        onEnter: function (batch) {
          gsap.from(batch, {
            y: 44,
            opacity: 0,
            scale: 0.96,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        }
      });
    }

    // Timeline Items Stagger
    if (document.querySelectorAll('.tl li').length) {
      gsap.from('.tl li', {
        x: -28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tl', start: 'top 84%', once: true }
      });
    }

    // Why Cards & 4-Step Flow Stagger
    if (document.querySelectorAll('.why').length) {
      gsap.from('.why', {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.why', start: 'top 85%', once: true }
      });
    }

    if (document.querySelectorAll('.flow li').length) {
      gsap.from('.flow li', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.flow', start: 'top 85%', once: true }
      });
    }

    // Reviews Stagger
    if (document.querySelectorAll('.rvc').length) {
      gsap.from('.rvc', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rvc', start: 'top 85%', once: true }
      });
    }

    // Magnetic Hover on Gold Buttons & Floating WhatsApp
    document.querySelectorAll('.btn-gold, .wafab-pill').forEach(function (btn) {
      btn.addEventListener('mouseenter', () => gsap.to(btn, { scale: 1.04, duration: 0.25, ease: 'power2.out' }));
      btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.45)' }));
      btn.addEventListener('mousedown', () => gsap.to(btn, { scale: 0.96, duration: 0.1 }));
      btn.addEventListener('mouseup', () => gsap.to(btn, { scale: 1.04, duration: 0.25 }));
    });
  }

  // 5. GSAP Height-Animated FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item, idx) {
    const btn = item.querySelector('.faq-btn');
    const body = item.querySelector('.faq-body');
    if (!btn || !body) return;
    if (idx === 0) {
      item.classList.add('open');
      if (hasGSAP) gsap.set(body, { height: 'auto' });
      else body.style.height = 'auto';
    }
    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(function (o) {
        if (o !== item && o.classList.contains('open')) {
          o.classList.remove('open');
          if (hasGSAP) gsap.to(o.querySelector('.faq-body'), { height: 0, duration: 0.3, ease: 'power2.inOut' });
          else o.querySelector('.faq-body').style.height = '0';
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        if (hasGSAP) gsap.to(body, { height: 0, duration: 0.3, ease: 'power2.inOut' });
        else body.style.height = '0';
      } else {
        item.classList.add('open');
        if (hasGSAP) gsap.to(body, { height: 'auto', duration: 0.38, ease: 'power2.out' });
        else body.style.height = 'auto';
      }
    });
  });

  // 6. Forms Handler
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const fname = (document.getElementById('firstName')?.value || '').trim();
      const phone = (document.getElementById('phone')?.value || '').trim();
      const tour = (document.getElementById('tourSelect')?.value || '').trim();
      const msgBox = document.getElementById('formSuccessMsg');
      if (msgBox) msgBox.classList.remove('d-none');
      const wa = document.getElementById('waConfirmLink');
      if (wa) {
        wa.href = `https://wa.me/971504647655?text=${encodeURIComponent(`Hello Smart Point Tourism! Booking:\nName: ${fname}\nPhone: ${phone}\nTour: ${tour}`)}`;
      }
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
});


// 6. Dedicated Tickets Page GSAP Category Filter
document.addEventListener('DOMContentLoaded', function () {
  const tkFilters = document.querySelectorAll('.tk-filter');
  const tkCols = document.querySelectorAll('.tk-col');
  const tkCountBadge = document.getElementById('tkCountBadge');
  const hasGSAP = typeof gsap !== 'undefined' && !document.querySelector('.pds-activity-redesign');

  if (tkFilters.length && tkCols.length) {
    tkFilters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tkFilters.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        let visibleCount = 0;

        tkCols.forEach(function (col) {
          const match = filter === 'all' || col.getAttribute('data-cat') === filter;
          if (match) {
            visibleCount++;
            col.style.display = '';
            if (hasGSAP) {
              gsap.fromTo(col, { opacity: 0, y: 24, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform' });
            }
          } else {
            col.style.display = 'none';
          }
        });

        if (tkCountBadge) {
          tkCountBadge.textContent = 'Showing ' + visibleCount + (visibleCount === 1 ? ' Pass' : ' Passes');
        }
      });
    });
  }
});


// 7. Homepage Tour Cards — GSAP Interactive Horizontal Slider (with Swipe/Drag + Progress Bar)
document.addEventListener('DOMContentLoaded', function () {
  if (!document.getElementById('heroCine')) return; // Homepage only
  const hasGSAP = typeof gsap !== 'undefined' && !document.querySelector('.pds-activity-redesign');

  document.querySelectorAll('section.sec').forEach(function (sec) {
    const row = sec.querySelector(':scope > .container > .row');
    if (!row) return;
    const cols = Array.from(row.children).filter((el) => el.querySelector('.tc'));
    if (cols.length < 3) return;

    // Wrap row into slider viewport
    const view = document.createElement('div');
    view.className = 'tc-slider-view';
    row.parentNode.insertBefore(view, row);
    view.appendChild(row);

    row.className = 'tc-slider-track';
    cols.forEach((col) => {
      col.className = 'tc-slide-item';
    });

    // Build architectural controls + progress bar
    const controls = document.createElement('div');
    controls.className = 'tc-slider-controls';
    controls.innerHTML =
      '<div class="tc-slider-prog-wrap"><div class="tc-slider-prog"></div></div>' +
      '<div class="tc-slider-nav">' +
      '<span class="tc-slider-count">01 / 01</span>' +
      '<button type="button" class="tc-slider-btn tc-prev" aria-label="Previous tours"><i class="fa-solid fa-arrow-left-long"></i></button>' +
      '<button type="button" class="tc-slider-btn tc-next" aria-label="Next tours"><i class="fa-solid fa-arrow-right-long"></i></button>' +
      '</div>';
    view.parentNode.insertBefore(controls, view.nextSibling);

    const prevBtn = controls.querySelector('.tc-prev');
    const nextBtn = controls.querySelector('.tc-next');
    const progBar = controls.querySelector('.tc-slider-prog');
    const countEl = controls.querySelector('.tc-slider-count');

    let index = 0;

    function getPerView() {
      if (window.innerWidth < 576) return 1;
      if (window.innerWidth < 992) return 2;
      return 3;
    }

    function updateSlider(animate) {
      const perView = getPerView();
      const maxIndex = Math.max(0, cols.length - perView);
      if (index > maxIndex) index = maxIndex;
      if (index < 0) index = 0;

      const gap = window.innerWidth < 576 ? 16 : 24;
      const itemW = cols[0].getBoundingClientRect().width;
      const targetX = index * (itemW + gap);

      if (hasGSAP && animate) {
        gsap.to(row, { x: -targetX, duration: 0.72, ease: 'power3.out' });
      } else if (hasGSAP) {
        gsap.set(row, { x: -targetX });
      } else {
        row.style.transform = 'translateX(' + (-targetX) + 'px)';
      }

      const ratio = maxIndex === 0 ? 1 : (index + 1) / (maxIndex + 1);
      if (hasGSAP && animate) {
        gsap.to(progBar, { scaleX: ratio, duration: 0.5, ease: 'power2.out' });
      } else if (hasGSAP) {
        gsap.set(progBar, { scaleX: ratio });
      }

      const totalSteps = maxIndex + 1;
      countEl.textContent = '0' + (index + 1) + ' / 0' + totalSteps;
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index >= maxIndex;
    }

    prevBtn.addEventListener('click', function () {
      index--;
      updateSlider(true);
    });

    nextBtn.addEventListener('click', function () {
      index++;
      updateSlider(true);
    });

    // Touch & Mouse Drag Swipe
    let startX = 0;
    let dragging = false;
    view.addEventListener('pointerdown', function (e) {
      if (e.target.closest('a, button')) return;
      dragging = true;
      startX = e.clientX;
    });
    window.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      const diff = e.clientX - startX;
      if (Math.abs(diff) > 45) {
        index += diff < 0 ? 1 : -1;
        updateSlider(true);
      }
    });

    window.addEventListener('resize', function () { updateSlider(false); });
    updateSlider(false);
  });
});


// Mobile footer navigation accordions (delegated for injected legacy pages)
document.addEventListener('click', function (event) {
  const heading = event.target.closest('.site-f .fmain > div:nth-child(2) h5, .site-f .fmain > div:nth-child(3) h5');
  if (!heading || window.innerWidth > 767) return;
  const column = heading.parentElement;
  const willOpen = !column.classList.contains('footer-menu-open');
  document.querySelectorAll('.site-f .fmain > div.footer-menu-open').forEach(function (openColumn) {
    openColumn.classList.remove('footer-menu-open');
    const openHeading = openColumn.querySelector('h5');
    if (openHeading) openHeading.setAttribute('aria-expanded', 'false');
  });
  if (willOpen) column.classList.add('footer-menu-open');
  heading.setAttribute('role', 'button');
  heading.setAttribute('tabindex', '0');
  heading.setAttribute('aria-expanded', String(willOpen));
});

document.addEventListener('keydown', function (event) {
  const heading = event.target.closest('.site-f .fmain > div:nth-child(2) h5, .site-f .fmain > div:nth-child(3) h5');
  if (heading && window.innerWidth <= 767 && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    heading.click();
  }
});


// Prepare accessible footer accordion controls after legacy HTML is injected.
function setupMobileFooterAccordions() {
  document.querySelectorAll('.site-f .fmain > div:nth-child(2) h5, .site-f .fmain > div:nth-child(3) h5').forEach(function (heading) {
    heading.setAttribute('role', 'button');
    heading.setAttribute('tabindex', '0');
    heading.setAttribute('aria-expanded', heading.parentElement.classList.contains('footer-menu-open') ? 'true' : 'false');
  });
}
document.addEventListener('DOMContentLoaded', setupMobileFooterAccordions);

document.addEventListener('keydown',function(event){const d=document.getElementById('mobileDrawer');if(event.key==='Escape'&&d&&d.classList.contains('on')){const c=d.querySelector('.dclose');if(c)c.click();}});

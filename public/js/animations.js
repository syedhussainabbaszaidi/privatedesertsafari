/* ==========================================================================
   Smart Point Tourism — GSAP 3 + ScrollTrigger Animations (/js/animations.js)
   Includes: Preloader, Smart Hide/Show Navbar, Split-Text Hero, Floating Shapes,
             Magnetic Buttons, 3D Tilt Cards, Clip-Path About, Counters,
             GSAP Height FAQ Accordion, Custom Cursor & Reduced Motion Support
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  // Activity landing pages use native CSS/JS motion; keep GSAP completely off these routes.
  if (document.querySelector('.pds-activity-redesign')) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const preloader = document.getElementById('sitePreloader');

  if (prefersReduced || typeof gsap === 'undefined') {
    if (preloader) preloader.style.display = 'none';
    return;
  }

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Preloader Percentage Counter + Smooth Curtain Reveal
  if (preloader) {
    const pctEl = preloader.querySelector('.preloader-percent');
    const barEl = preloader.querySelector('.preloader-bar');
    const count = { val: 0 };
    const preTl = gsap.timeline({
      onComplete: function () {
        preloader.style.display = 'none';
        runHeroEntrance();
      }
    });

    preTl
      .to(count, {
        val: 100,
        duration: 0.75,
        ease: 'power2.inOut',
        onUpdate: function () {
          const v = Math.round(count.val);
          if (pctEl) pctEl.textContent = v + '%';
          if (barEl) barEl.style.width = v + '%';
        }
      })
      .to(preloader, { yPercent: -100, duration: 0.65, ease: 'power4.inOut' });
  } else {
    runHeroEntrance();
  }

  // 2. Smart Navbar: Slide-Down on Load, Shrink/Blur, Hide Down / Show Up
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress-bar');
  const backBtn = document.getElementById('backToTop');

  if (header) {
    gsap.from(header, { yPercent: -100, duration: 0.65, ease: 'power3.out', delay: 0.1 });
  }

  let lastScroll = 0;
  window.addEventListener('scroll', function () {
    const y = window.scrollY;
    if (progressBar) {
      const maxH = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (maxH > 0 ? (y / maxH) * 100 : 0) + '%';
    }
    if (backBtn) {
      backBtn.classList.toggle('is-visible', y > 360);
    }
    if (header) {
      header.classList.toggle('is-scrolled', y > 40);
      if (y > 160 && y > lastScroll + 6) {
        gsap.to(header, { yPercent: -100, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
      } else if (y < lastScroll - 6 || y <= 80) {
        gsap.to(header, { yPercent: 0, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
      }
    }
    lastScroll = y;
  }, { passive: true });

  // 3. Hero Split-Text Reveal + Floating Shapes + Parallax
  function splitWords(el) {
    if (!el || el.dataset.split === '1') return;
    const nodes = Array.from(el.childNodes);
    el.innerHTML = '';
    nodes.forEach((node) => {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            el.appendChild(document.createTextNode(part));
          } else {
            const w = document.createElement('span');
            w.className = 'word-mask';
            const i = document.createElement('span');
            i.className = 'word-inner';
            i.textContent = part;
            w.appendChild(i);
            el.appendChild(w);
          }
        });
      } else if (node.nodeType === 1) {
        const w = document.createElement('span');
        w.className = 'word-mask';
        const i = document.createElement('span');
        i.className = 'word-inner';
        i.appendChild(node.cloneNode(true));
        w.appendChild(i);
        el.appendChild(w);
      }
    });
    el.dataset.split = '1';
  }

  function runHeroEntrance() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) splitWords(heroTitle);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (document.querySelector('.hero-badge')) {
      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.5 });
    }
    if (document.querySelectorAll('.hero-title .word-inner').length) {
      tl.from('.hero-title .word-inner', { yPercent: 115, opacity: 0, duration: 0.72, stagger: 0.05 }, '-=0.25');
    }
    if (document.querySelector('.hero-sub')) {
      tl.from('.hero-sub', { y: 24, opacity: 0, duration: 0.6 }, '-=0.35');
    }
    if (document.querySelectorAll('.hero-cta > *').length) {
      tl.from('.hero-cta > *', { y: 20, opacity: 0, duration: 0.5, stagger: 0.1, clearProps: 'transform' }, '-=0.3');
    }
    if (document.querySelector('.hero-glass-card')) {
      tl.from('.hero-glass-card', { x: 40, opacity: 0, duration: 0.8, clearProps: 'transform' }, '-=0.55');
    }
  }

  // Infinite Floating Hero Shapes
  gsap.to('.hero-shape-1', { y: -28, x: 18, duration: 4.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.hero-shape-2', { y: 24, x: -16, duration: 5.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  // Hero Background Parallax
  if (document.querySelector('.hero-bg-media img') && typeof ScrollTrigger !== 'undefined') {
    gsap.to('.hero-bg-media img', {
      yPercent: 16,
      ease: 'none',
      scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  // 4. Magnetic + Scale + Elastic Press + Icon Slide for ALL Custom Buttons
  const customBtns = document.querySelectorAll('.btn-primary-custom, .btn-outline-custom, .btn-ghost, .wa-floating-pill');
  customBtns.forEach(function (btn) {
    btn.addEventListener('mouseenter', function () {
      gsap.to(btn, { scale: 1.06, duration: 0.35, ease: 'power3.out' });
      const icon = btn.querySelector('i.fa-arrow-right, i.fa-paper-plane');
      if (icon) gsap.to(icon, { x: 5, duration: 0.3, ease: 'power3.out' });
    });

    btn.addEventListener('mousemove', function (e) {
      const r = btn.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 10;
      gsap.to(btn, { x: x, y: y, duration: 0.25, ease: 'power2.out' });
    });

    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, { x: 0, y: 0, scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const icon = btn.querySelector('i.fa-arrow-right, i.fa-paper-plane');
      if (icon) gsap.to(icon, { x: 0, duration: 0.3, ease: 'power3.out' });
    });

    btn.addEventListener('mousedown', function () {
      gsap.to(btn, { scale: 0.95, duration: 0.1 });
    });

    btn.addEventListener('mouseup', function () {
      gsap.to(btn, { scale: 1.04, duration: 0.3, ease: 'elastic.out(1, 0.4)' });
    });
  });

  // 5. ScrollTrigger Section Animations (start: "top 80%", toggleActions: "play none none reverse")
  if (typeof ScrollTrigger !== 'undefined') {
    // Heading Underline Draw
    gsap.utils.toArray('.heading-line').forEach(function (line) {
      gsap.from(line, {
        scaleX: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: { trigger: line, start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });

    // General Reveal Blocks
    gsap.utils.toArray('.gs-reveal').forEach(function (el) {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' }
      });
    });

    // About Image Clip-Path Reveal
    gsap.utils.toArray('.about-img-mask').forEach(function (el) {
      gsap.from(el, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 1.0,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' }
      });
    });

    // Tour Grid Scale-In Stagger
    if (document.querySelectorAll('.gs-scale-card').length) {
      ScrollTrigger.batch('.gs-scale-card', {
        start: 'top 85%',
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            scale: 0.92,
            y: 32,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        }
      });
    }

    // Contact Form Field Stagger
    if (document.querySelectorAll('.gs-field').length) {
      gsap.from('.gs-field', {
        x: -24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.gs-field', start: 'top 85%', once: true }
      });
    }

    // Footer Columns Stagger
    if (document.querySelectorAll('.gs-footer-col').length) {
      gsap.from('.gs-footer-col', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.site-footer', start: 'top 85%', once: true }
      });
    }

    // Animated Counters
    document.querySelectorAll('.gs-counter').forEach(function (el) {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: function () {
          gsap.to(obj, {
            val: target,
            duration: 1.6,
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

  // 6. 3D Tilt on Hover for Feature Cards
  document.querySelectorAll('.feature-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
      gsap.to(card, { rotateX: rx, rotateY: ry, transformPerspective: 800, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', function () {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' });
    });
  });

  // 7. GSAP Height-Animated FAQ Accordion
  const faqItems = document.querySelectorAll('.gsap-faq-item');
  faqItems.forEach(function (item, idx) {
    const trigger = item.querySelector('.gsap-faq-trigger');
    const panel = item.querySelector('.gsap-faq-panel');
    if (!trigger || !panel) return;

    if (idx === 0) {
      item.classList.add('is-open');
      gsap.set(panel, { height: 'auto' });
    }

    trigger.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach(function (other) {
        if (other !== item && other.classList.contains('is-open')) {
          other.classList.remove('is-open');
          gsap.to(other.querySelector('.gsap-faq-panel'), { height: 0, duration: 0.35, ease: 'power2.inOut' });
        }
      });
      if (isOpen) {
        item.classList.remove('is-open');
        gsap.to(panel, { height: 0, duration: 0.35, ease: 'power2.inOut' });
      } else {
        item.classList.add('is-open');
        gsap.to(panel, { height: 'auto', duration: 0.42, ease: 'power2.out' });
      }
    });
  });

  // 8. Custom Cursor (Dot + Follower Circle on Desktop)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const dot = document.createElement('div');
    const follower = document.createElement('div');
    dot.className = 'cursor-dot';
    follower.className = 'cursor-follower';
    document.body.appendChild(dot);
    document.body.appendChild(follower);

    const moveDotX = gsap.quickTo(dot, 'left', { duration: 0.08, ease: 'power2.out' });
    const moveDotY = gsap.quickTo(dot, 'top', { duration: 0.08, ease: 'power2.out' });
    const moveFolX = gsap.quickTo(follower, 'left', { duration: 0.28, ease: 'power3.out' });
    const moveFolY = gsap.quickTo(follower, 'top', { duration: 0.28, ease: 'power3.out' });

    window.addEventListener('mousemove', function (e) {
      dot.style.opacity = '1';
      follower.style.opacity = '1';
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveFolX(e.clientX);
      moveFolY(e.clientY);
    });

    document.querySelectorAll('a, button, .tour-card, .feature-card').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        follower.classList.add('is-hovering');
        gsap.to(follower, { scale: 1.5, duration: 0.25 });
      });
      el.addEventListener('mouseleave', function () {
        follower.classList.remove('is-hovering');
        gsap.to(follower, { scale: 1, duration: 0.25 });
      });
    });
  }
});

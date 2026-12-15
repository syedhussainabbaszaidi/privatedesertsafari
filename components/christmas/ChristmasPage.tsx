"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ChristmasLegacyPage from "@/components/christmas/ChristmasLegacyPage";
import styles from "./christmas.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScriptItem = { src?: string; code?: string };

function SantaIllustration() {
  return (
    <svg className={styles.santaArt} viewBox="0 0 360 420" role="img" aria-label="Illustration of Santa Claus with a gift sack">
      <defs>
        <radialGradient id="santaHalo"><stop offset="0" stopColor="#f5e3a1" stopOpacity=".55"/><stop offset="1" stopColor="#d4af37" stopOpacity="0"/></radialGradient>
        <linearGradient id="santaCoat" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#b52a3c"/><stop offset="1" stopColor="#641321"/></linearGradient>
        <linearGradient id="santaGold" x1="0" x2="1"><stop stopColor="#fff0b8"/><stop offset="1" stopColor="#c18a24"/></linearGradient>
      </defs>
      <circle cx="184" cy="205" r="178" fill="url(#santaHalo)"/>
      <circle cx="184" cy="205" r="135" fill="none" stroke="#d4af37" strokeOpacity=".38" strokeWidth="1.5"/>
      <path d="M93 367c9-79 43-118 96-118s89 39 98 118" fill="url(#santaCoat)" stroke="#f5e3a1" strokeWidth="5"/>
      <path d="M110 348h159" stroke="#fff8e7" strokeWidth="18" strokeLinecap="round"/>
      <path d="M162 249v99m57-99v99" stroke="#fff8e7" strokeWidth="7"/>
      <path d="M133 151c0-57 31-91 76-91 47 0 78 36 78 91v49c0 53-35 88-78 88s-76-35-76-88z" fill="#f2c49a"/>
      <path d="M125 154c-2-69 34-112 91-112 38 0 65 21 75 56-17-12-37-16-58-12-31 7-45 27-58 43-13 15-27 24-50 25z" fill="#8b1e2d"/>
      <path d="M131 83c-12-21-4-42 18-47 7-25 38-29 52-8 17-18 47-9 48 15 26 2 36 28 19 45-33-12-62-8-86 8-20 13-36 10-51-13z" fill="#fff8e7"/>
      <circle cx="150" cy="42" r="14" fill="#fff8e7"/>
      <path d="M139 170c10-8 23-8 33 0m44 0c10-8 23-8 33 0" fill="none" stroke="#5a3024" strokeWidth="6" strokeLinecap="round"/>
      <ellipse cx="158" cy="188" rx="5" ry="7" fill="#24170f"/><ellipse cx="231" cy="188" rx="5" ry="7" fill="#24170f"/>
      <path d="M180 210q14 11 28 0" fill="none" stroke="#a44b3f" strokeWidth="4" strokeLinecap="round"/>
      <path d="M135 215c8 52 31 79 59 79s53-27 60-79c-18 24-39 34-60 34s-42-10-59-34z" fill="#fff8e7"/>
      <path d="M155 234c10 10 24 15 39 15s29-5 40-15" fill="none" stroke="#e5d5bd" strokeWidth="4"/>
      <path d="M270 257c30-15 49 3 50 28-1 34-30 52-55 42-16-7-17-29-7-48z" fill="#8b1e2d" stroke="#f5e3a1" strokeWidth="4"/>
      <path d="M270 257l28-15 23 24-28 17z" fill="url(#santaGold)"/>
      <path d="M286 284l19 17m-28 1 15-18" stroke="#fff8e7" strokeWidth="4"/>
      <path d="M92 362h196" stroke="#d4af37" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="115" cy="112" r="4" fill="#fff8e7"/><circle cx="291" cy="142" r="4" fill="#d4af37"/><path d="M72 205l6 12 12 6-12 6-6 12-6-12-12-6 12-6z" fill="#f5e3a1"/>
    </svg>
  );
}

export default function ChristmasPage({ html, scripts }: { html: string; scripts: ScriptItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const page = root.current;
    if (!page) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const canvas = page.querySelector<HTMLCanvasElement>("[data-snow-canvas]");
    const ctx = canvas?.getContext("2d");
    let frame = 0;
    let snow: { x: number; y: number; r: number; speed: number; drift: number; alpha: number; blur: number; phase: number }[] = [];
    let resizeHandler: (() => void) | undefined;

    if (canvas && ctx && !reducedMotion) {
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = window.innerWidth < 700 ? 40 : 120;
        snow = Array.from({ length: count }, () => ({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: Math.random() * 2.4 + .5,
          speed: Math.random() * .8 + .25,
          drift: Math.random() * .65 - .32,
          alpha: Math.random() * .5 + .25,
          blur: Math.random() > .82 ? 2.2 : 0,
          phase: Math.random() * Math.PI * 2
        }));
      };
      const draw = () => {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        snow.forEach(p => {
          p.phase += .008;
          p.y += p.speed;
          p.x += p.drift + Math.sin(p.phase) * .25;
          if (p.y > window.innerHeight + 8) { p.y = -8; p.x = Math.random() * window.innerWidth; }
          if (p.x < -8) p.x = window.innerWidth + 8;
          if (p.x > window.innerWidth + 8) p.x = -8;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#fff8e7";
          ctx.shadowBlur = p.blur;
          ctx.shadowColor = "#fff8e7";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        frame = window.requestAnimationFrame(draw);
      };
      resize();
      resizeHandler = resize;
      window.addEventListener("resize", resize);
      frame = window.requestAnimationFrame(draw);
    }

    const progress = page.querySelector<HTMLElement>("[data-scroll-progress]");
    if (progress && !reducedMotion) {
      gsap.to(progress, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: .25 }
      });
    }

    const preloader = page.querySelector<HTMLElement>("[data-christmas-preloader]");
    if (preloader && !reducedMotion) {
      gsap.timeline({ delay: .15, onComplete: () => preloader.remove() })
        .to(preloader, { delay: 1.15, yPercent: -105, duration: .7, ease: "power4.inOut" });
    } else {
      preloader?.remove();
    }

    const announcement = page.querySelector<HTMLElement>("[data-announcement-track]");
    const marqueeTween = announcement && !reducedMotion
      ? gsap.to(announcement, { xPercent: -50, duration: 28, ease: "none", repeat: -1 })
      : undefined;
    const pauseMarquee = () => marqueeTween?.pause();
    const resumeMarquee = () => marqueeTween?.play();
    announcement?.addEventListener("mouseenter", pauseMarquee);
    announcement?.addEventListener("mouseleave", resumeMarquee);

    const hero = page.querySelector<HTMLElement>(".hero");
    const heroTitle = hero?.querySelector("h1");
    if (hero && heroTitle && !reducedMotion) {
      gsap.fromTo(heroTitle, { y: 58, opacity: 0, rotateX: -12, transformPerspective: 700 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.1, ease: "power3.out", delay: .18 });
      gsap.fromTo(hero.querySelectorAll("p, .eyebrow, .actions, .proof"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .75, stagger: .12, delay: .42, ease: "power2.out" });
    }

    const navbar = page.querySelector<HTMLElement>(".site-h");
    if (navbar && !reducedMotion) {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top -45px",
        onEnter: () => navbar.classList.add("christmas-scrolled"),
        onLeaveBack: () => navbar.classList.remove("christmas-scrolled")
      });
    }

    const revealTargets = page.querySelectorAll<HTMLElement>(".strip, .christmas-countdown, #offers .section-head, #offers .card, .callout, .faq, .site-f .fcta, .site-f .fmain");
    if (!reducedMotion && revealTargets.length) {
      ScrollTrigger.batch(revealTargets, {
        start: "top 88%",
        once: true,
        onEnter: batch => gsap.fromTo(batch, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .12, ease: "power3.out", overwrite: true })
      });
    }

    const countdown = page.querySelector<HTMLElement>(".christmas-countdown");
    let countdownTimer = 0;
    if (countdown) {
      const units = {
        days: countdown.querySelector<HTMLElement>("[data-countdown-days]"),
        hours: countdown.querySelector<HTMLElement>("[data-countdown-hours]"),
        minutes: countdown.querySelector<HTMLElement>("[data-countdown-minutes]"),
        seconds: countdown.querySelector<HTMLElement>("[data-countdown-seconds]")
      };
      const updateCountdown = () => {
        const target = new Date(2026, 11, 25, 23, 59, 0, 0).getTime();
        const distance = Math.max(0, target - Date.now());
        const values = {
          days: Math.floor(distance / 86400000),
          hours: Math.floor((distance % 86400000) / 3600000),
          minutes: Math.floor((distance % 3600000) / 60000),
          seconds: Math.floor((distance % 60000) / 1000)
        };
        Object.entries(values).forEach(([key, value]) => {
          const el = units[key as keyof typeof units];
          if (!el) return;
          const next = String(value).padStart(2, "0");
          if (el.textContent !== next) {
            el.textContent = next;
            if (!reducedMotion) gsap.fromTo(el, { y: 13, opacity: .35 }, { y: 0, opacity: 1, duration: .28, ease: "power2.out" });
          }
        });
      };
      updateCountdown();
      countdownTimer = window.setInterval(updateCountdown, 1000);
    }

    const cards = page.querySelectorAll<HTMLElement>("#offers .card");
    if (finePointer && !reducedMotion) {
      cards.forEach(card => {
        const move = (event: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          gsap.to(card, { rotateY: (px - .5) * 5, rotateX: (.5 - py) * 4, y: -8, duration: .35, ease: "power2.out", transformPerspective: 900 });
        };
        const leave = () => gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: .55, ease: "power3.out" });
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        gsap.set(card, { transformStyle: "preserve-3d" });
      });
    }

    const cursor = page.querySelector<HTMLElement>("[data-christmas-cursor]");
    let cursorMove: ((event: PointerEvent) => void) | undefined;
    if (cursor && finePointer && !reducedMotion) {
      cursorMove = event => {
        gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: .12, ease: "power2.out" });
        const sparkle = document.createElement("i");
        sparkle.className = "christmas-cursor-sparkle";
        sparkle.style.left = event.clientX + "px";
        sparkle.style.top = event.clientY + "px";
        page.appendChild(sparkle);
        gsap.fromTo(sparkle, { scale: .2, opacity: .9 }, { scale: 1.7, opacity: 0, duration: .55, onComplete: () => sparkle.remove() });
      };
      window.addEventListener("pointermove", cursorMove, { passive: true });
    }

    const santa = page.querySelector<HTMLElement>("[data-santa-art]");
    if (santa && !reducedMotion) {
      gsap.to(santa, { y: -16, rotation: 2, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
    }

    const cleanup = () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      if (countdownTimer) window.clearInterval(countdownTimer);
      if (cursorMove) window.removeEventListener("pointermove", cursorMove);
      announcement?.removeEventListener("mouseenter", pauseMarquee);
      announcement?.removeEventListener("mouseleave", resumeMarquee);
      marqueeTween?.kill();
      if (navbar) navbar.classList.remove("christmas-scrolled");
    };
    return cleanup;
  }, { scope: root, dependencies: [html, scripts], revertOnUpdate: true });

  return (
    <div ref={root} className={styles.christmasPage}>
      <div className={styles.announcement} aria-label="Christmas special announcements">
        <div className={styles.announcementTrack} data-announcement-track>
          <span>🎄 Christmas Mega Sale</span><i>✦</i><span>🎅 Up to 40% OFF</span><i>✦</i><span>🎁 Free Gifts on Booking</span><i>✦</i><span>❄️ Limited Seats</span><i>✦</i><span>⭐ Book Now</span><i>✦</i>
          <span>🎄 Christmas Mega Sale</span><i>✦</i><span>🎅 Up to 40% OFF</span><i>✦</i><span>🎁 Free Gifts on Booking</span><i>✦</i><span>❄️ Limited Seats</span><i>✦</i><span>⭐ Book Now</span><i>✦</i>
        </div>
      </div>
      <div className={styles.progress} data-scroll-progress />
      <canvas className={styles.snowCanvas} data-snow-canvas aria-hidden="true" />
      <span className={styles.cursor} data-christmas-cursor aria-hidden="true">✦</span>
      <div className={styles.preloader} data-christmas-preloader aria-hidden="true">
        <div className={styles.gift}>🎁</div>
        <strong>Loading Christmas Magic...</strong>
        <span className={styles.loaderLine}><i /></span>
      </div>
      <div className={styles.santa} data-santa-art aria-hidden="true"><SantaIllustration /></div>
      <div className={styles.content}>
        <ChristmasLegacyPage html={html} scripts={scripts} />
      </div>
      <button className={styles.backToTop} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </div>
  );
}

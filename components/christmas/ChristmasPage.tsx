"use client";

import { useEffect, useRef } from "react";
import ChristmasLegacyPage from "@/components/christmas/ChristmasLegacyPage";
import styles from "./christmas.module.css";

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

  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const canvas = page.querySelector<HTMLCanvasElement>("[data-snow-canvas]");
    const ctx = canvas?.getContext("2d");
    let frame = 0;
    let snow: {x:number;y:number;r:number;speed:number;drift:number;alpha:number;phase:number}[] = [];
    let countdownTimer = 0;
    let preloaderTimer = 0;
    let resizeHandler: (() => void) | undefined;
    let scrollHandler: (() => void) | undefined;
    let pointerHandler: ((event: PointerEvent) => void) | undefined;
    const cleanups: Array<() => void> = [];

    if (!reduced && canvas && ctx) {
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";
        ctx.setTransform(dpr,0,0,dpr,0,0);
        const count = window.innerWidth < 700 ? 28 : 75;
        snow = Array.from({length:count},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:Math.random()*2+.5,speed:Math.random()*.65+.2,drift:Math.random()*.5-.25,alpha:Math.random()*.45+.2,phase:Math.random()*6.28}));
      };
      const draw = () => {
        ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
        snow.forEach(p=>{
          p.phase += .008; p.y += p.speed; p.x += p.drift + Math.sin(p.phase)*.2;
          if(p.y>window.innerHeight+8){p.y=-8;p.x=Math.random()*window.innerWidth;}
          if(p.x < -8) p.x=window.innerWidth+8;
          if(p.x > window.innerWidth+8) p.x=-8;
          ctx.globalAlpha=p.alpha;ctx.fillStyle="#fff8e7";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
        });
        ctx.globalAlpha=1;frame=window.requestAnimationFrame(draw);
      };
      resize();resizeHandler=resize;window.addEventListener("resize",resize,{passive:true});frame=window.requestAnimationFrame(draw);
    }

    const progress=page.querySelector<HTMLElement>("[data-scroll-progress]");
    const updateProgress=()=>{
      const max=document.documentElement.scrollHeight-window.innerHeight;
      if(progress) progress.style.transform="scaleX("+(max>0?window.scrollY/max:0)+")";
      page.querySelector<HTMLElement>(".site-h")?.classList.toggle("christmas-scrolled",window.scrollY>45);
    };
    scrollHandler=updateProgress;window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();

    const preloader=page.querySelector<HTMLElement>("[data-christmas-preloader]");
    if(preloader){preloaderTimer=window.setTimeout(()=>{preloader.classList.add(styles.preloaderHidden);window.setTimeout(()=>preloader.remove(),650);},reduced?0:850);}

    const announcement=page.querySelector<HTMLElement>("[data-announcement-track]");
    if(announcement && !reduced) announcement.classList.add(styles.marqueeAnimated);

    const hero=page.querySelector<HTMLElement>(".hero");
    if(hero && !reduced){
      hero.classList.add(styles.heroAnimated);
      hero.querySelectorAll("h1,p,.eyebrow,.actions,.proof").forEach((el,i)=>{
        (el as HTMLElement).style.setProperty("--christmas-stagger",String(i));
        el.classList.add(styles.heroItem);
      });
    }

    const revealTargets=page.querySelectorAll<HTMLElement>(".strip,.christmas-countdown,#offers .section-head,#offers .card,.callout,.faq,.site-f .fcta,.site-f .fmain");
    let observer: IntersectionObserver | undefined;
    if(!reduced && "IntersectionObserver" in window){
      observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add(styles.revealed);observer?.unobserve(entry.target);}
      }),{threshold:.08,rootMargin:"0px 0px -30px 0px"});
      revealTargets.forEach(el=>{el.classList.add(styles.revealItem);observer?.observe(el);});
    }

    const countdown=page.querySelector<HTMLElement>(".christmas-countdown");
    if(countdown){
      const units={days:countdown.querySelector<HTMLElement>("[data-countdown-days]"),hours:countdown.querySelector<HTMLElement>("[data-countdown-hours]"),minutes:countdown.querySelector<HTMLElement>("[data-countdown-minutes]"),seconds:countdown.querySelector<HTMLElement>("[data-countdown-seconds]")};
      const update=()=>{
        const target=new Date(2026,11,25,23,59,0,0).getTime(),distance=Math.max(0,target-Date.now());
        const values={days:Math.floor(distance/86400000),hours:Math.floor(distance%86400000/3600000),minutes:Math.floor(distance%3600000/60000),seconds:Math.floor(distance%60000/1000)};
        Object.entries(values).forEach(([key,value])=>{const el=units[key as keyof typeof units];if(el)el.textContent=String(value).padStart(2,"0");});
      };
      update();countdownTimer=window.setInterval(update,1000);
    }

    const cards=page.querySelectorAll<HTMLElement>("#offers .card");
    const cardHandlers:Array<[HTMLElement,(e:PointerEvent)=>void,()=>void]>=[];
    if(finePointer&&!reduced) cards.forEach(card=>{
      const move=(e:PointerEvent)=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty("--christmas-tilt-x",(-y*4)+"deg");card.style.setProperty("--christmas-tilt-y",(x*5)+"deg");};
      const leave=()=>{card.style.setProperty("--christmas-tilt-x","0deg");card.style.setProperty("--christmas-tilt-y","0deg");};
      card.addEventListener("pointermove",move);card.addEventListener("pointerleave",leave);cardHandlers.push([card,move,leave]);
    });

    const cursor=page.querySelector<HTMLElement>("[data-christmas-cursor]");
    if(cursor&&finePointer&&!reduced){
      pointerHandler=e=>{cursor.style.transform="translate3d("+e.clientX+"px,"+e.clientY+"px,0)";};
      window.addEventListener("pointermove",pointerHandler,{passive:true});
    }
    const santa=page.querySelector<HTMLElement>("[data-santa-art]");
    if(santa&&!reduced)santa.classList.add(styles.santaAnimated);

    return ()=>{
      if(frame)window.cancelAnimationFrame(frame);
      if(countdownTimer)window.clearInterval(countdownTimer);
      if(preloaderTimer)window.clearTimeout(preloaderTimer);
      if(resizeHandler)window.removeEventListener("resize",resizeHandler);
      if(scrollHandler)window.removeEventListener("scroll",scrollHandler);
      if(pointerHandler)window.removeEventListener("pointermove",pointerHandler);
      observer?.disconnect();
      cardHandlers.forEach(([card,move,leave])=>{card.removeEventListener("pointermove",move);card.removeEventListener("pointerleave",leave);card.style.removeProperty("--christmas-tilt-x");card.style.removeProperty("--christmas-tilt-y");});
      page.querySelector<HTMLElement>(".site-h")?.classList.remove("christmas-scrolled");
    };
  },[html,scripts]);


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

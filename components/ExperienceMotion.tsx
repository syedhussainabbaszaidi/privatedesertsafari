"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
let registered=false;
export default function ExperienceMotion(){
 const pathname=usePathname();
 useEffect(()=>{
  if(typeof window==="undefined") return;
  if(!registered){gsap.registerPlugin(ScrollTrigger);registered=true;}
  const root=document.querySelector(".pds-page-root");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx=gsap.context(()=>{
   document.documentElement.classList.add("pds-motion-ready");
   if(!root||reduced){ScrollTrigger.refresh();return;}
   gsap.fromTo(root,{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.7,ease:"power2.out",clearProps:"transform"});
   const hero=root.querySelector(".redesign-hero,.ex-hero,.phero,.lux-hero");
   if(hero){
    const copy=hero.querySelectorAll("h1,.lux-lead,.eyebrow,.ex-actions,.crumbs,.trust");
    if(copy.length) gsap.fromTo(copy,{y:26,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,stagger:.11,ease:"power3.out",delay:.12,clearProps:"transform"});
   }
   gsap.utils.toArray<HTMLElement>(".pds-page-root .pds-journey-dark,.pds-page-root .pds-journey-gallery,.pds-page-root .pds-journey-plan,.pds-page-root .pds-journey-related,.pds-page-root .lux-home > section,.pds-page-root .experience-page > section,.pds-page-root .ex-content > section,.pds-page-root .sec,.pds-page-root .cta-band,.pds-page-root .site-f").forEach((el)=>{
    if(el===hero)return;
    gsap.fromTo(el,{y:34,autoAlpha:.78},{y:0,autoAlpha:1,duration:.8,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
   });
   gsap.utils.toArray<HTMLElement>(".pds-page-root .pds-journey-photo,.pds-page-root .pds-journey-card,.pds-page-root .pds-journey-plan li,.pds-page-root .lux-feature,.pds-page-root .ex-related-card,.pds-page-root .tc,.pds-page-root .redesign-event-card,.pds-page-root .ex-detail,.pds-page-root .dtour-card,.pds-page-root .faq-item").forEach((el,i)=>{
    gsap.fromTo(el,{y:24,autoAlpha:0,scale:.985},{y:0,autoAlpha:1,scale:1,duration:.62,delay:(i%4)*.055,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 94%",once:true}});
   });
   gsap.utils.toArray<HTMLElement>(".pds-page-root .pds-journey-photos img,.pds-page-root .pds-journey-card img,.pds-page-root .redesign-editorial-image img,.pds-page-root .redesign-gallery-grid img,.pds-page-root .tc-img img,.pds-page-root .pds-photo-gallery img").forEach((img)=>{
    gsap.fromTo(img,{scale:1.08},{scale:1,ease:"none",scrollTrigger:{trigger:img,start:"top bottom",end:"bottom top",scrub:.7}});
   });
   ScrollTrigger.refresh();
  },root||document.body);
  const refresh=()=>ScrollTrigger.refresh();
  window.addEventListener("load",refresh,{once:true});
  const fonts=document.fonts?.ready;if(fonts) void fonts.then(refresh);
  const imageLoad=()=>ScrollTrigger.refresh();
  root?.querySelectorAll("img").forEach(img=>{if(!img.complete)img.addEventListener("load",imageLoad,{once:true});});
  return ()=>{window.removeEventListener("load",refresh);root?.querySelectorAll("img").forEach(img=>img.removeEventListener("load",imageLoad));ctx.revert();document.documentElement.classList.remove("pds-motion-ready");};
 },[pathname]);
 return null;
}
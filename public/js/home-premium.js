/* Homepage-only editorial motion and responsive carousels. */
(function(){
 function init(){
  if(!document.querySelector('.redesign-home')||window.__redesignHomeInit)return;
  window.__redesignHomeInit=true;
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile=window.matchMedia('(max-width: 767px)').matches;
  if(typeof Swiper!=='undefined'){
   var dinnerHero=document.querySelector('.dinner-hero-swiper');
   if(dinnerHero)new Swiper(dinnerHero,{loop:true,speed:1000,autoplay:{delay:5600,disableOnInteraction:false,pauseOnMouseEnter:true},effect:'fade',fadeEffect:{crossFade:true},keyboard:{enabled:true},pagination:{el:'.dinner-hero-pagination',clickable:true},navigation:{nextEl:'.dinner-hero-next',prevEl:'.dinner-hero-prev'}});
   var feature=document.querySelector('.lux-feature-swiper');
   if(feature)new Swiper(feature,{slidesPerView:1.08,spaceBetween:14,speed:850,grabCursor:true,watchOverflow:true,keyboard:{enabled:true},pagination:{el:'.lux-feature-pagination',clickable:true},navigation:{nextEl:'.lux-feature-swiper .lux-swiper-next',prevEl:'.lux-feature-swiper .lux-swiper-prev'},breakpoints:{576:{slidesPerView:2,spaceBetween:18},992:{slidesPerView:3,spaceBetween:22}}});
  }
  if(reduced||typeof gsap==='undefined')return;
  if(typeof ScrollTrigger!=='undefined')gsap.registerPlugin(ScrollTrigger);
  var hero=document.querySelector('.redesign-hero');
  var heroBg=document.querySelector('.redesign-hero .lux-hero-bg');
  var tl=gsap.timeline({defaults:{ease:'power3.out'}});
  var eyebrow=document.querySelector('.dinner-hero .swiper-slide-active .lux-eyebrow');
  var title=document.querySelector('.dinner-hero .swiper-slide-active h1, .dinner-hero .swiper-slide-active h2');
  var lead=document.querySelector('.dinner-hero .swiper-slide-active p');
  var actions=document.querySelectorAll('.dinner-hero .swiper-slide-active .lux-actions a');
  if(eyebrow)tl.from(eyebrow,{y:18,autoAlpha:0,duration:.7});
  if(title)tl.from(title,{y:58,rotateX:-8,transformOrigin:'50% 100%',autoAlpha:0,duration:1.1},'-.35');
  if(lead)tl.from(lead,{y:22,autoAlpha:0,duration:.75},'-.55');
  if(actions.length)tl.from(actions,{y:18,autoAlpha:0,stagger:.12,duration:.65},'-.4');
  if(typeof ScrollTrigger!=='undefined'){
   if(heroBg&&!mobile)gsap.to(heroBg,{yPercent:12,scale:1.12,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:1}});
   gsap.utils.toArray('.redesign-heading-row,.redesign-events-head,.redesign-gallery-head').forEach(function(el){
    gsap.from(el.children,{y:34,autoAlpha:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 84%',once:true}});
   });
   gsap.utils.toArray('.redesign-editorial-image,.redesign-romance-visual,.redesign-event-card,.redesign-gallery-grid figure').forEach(function(el,i){
    gsap.from(el,{y:35,autoAlpha:0,clipPath:'inset(8% 0 0 0)',duration:.9,delay:(i%3)*.06,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
   });
   gsap.utils.toArray('.redesign-benefits article,.redesign-steps article').forEach(function(el,i){
    gsap.from(el,{y:24,autoAlpha:0,duration:.7,delay:(i%4)*.07,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
   });
   gsap.utils.toArray('.redesign-faq details').forEach(function(el,i){
    gsap.from(el,{x:18,autoAlpha:0,duration:.6,delay:(i%2)*.06,scrollTrigger:{trigger:el,start:'top 92%',once:true}});
   });
   var final=document.querySelector('.redesign-final .container');
   if(final)gsap.from(final,{y:35,autoAlpha:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:final,start:'top 85%',once:true}});
   ScrollTrigger.refresh();
  }
  if(!mobile){
   document.querySelectorAll('.redesign-event-card,.redesign-home .lux-feature').forEach(function(card){
    card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(card,{rotateY:x*2.4,rotateX:-y*2.4,transformPerspective:1000,duration:.35,ease:'power2.out'});});
    card.addEventListener('pointerleave',function(){gsap.to(card,{rotateX:0,rotateY:0,duration:.55,ease:'power2.out'});});
   });
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

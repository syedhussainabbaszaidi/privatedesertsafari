/* Homepage-only premium motion system: GSAP timelines, scroll-linked parallax and Swiper. */
(function(){
  function initHomePremium(){
    if(!document.querySelector('.lux-home')||window.__luxHomePremiumInit)return;
    window.__luxHomePremiumInit=true;
    var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isMobile=window.matchMedia('(max-width: 767px)').matches;
    if(typeof Swiper!=='undefined'){
      var feature=document.querySelector('.lux-feature-swiper');
      if(feature)new Swiper(feature,{slidesPerView:1.12,spaceBetween:16,speed:850,grabCursor:true,watchOverflow:true,keyboard:{enabled:true},pagination:{el:'.lux-feature-pagination',clickable:true},navigation:{nextEl:'.lux-feature-swiper .lux-swiper-next',prevEl:'.lux-feature-swiper .lux-swiper-prev'},breakpoints:{576:{slidesPerView:2,spaceBetween:18},992:{slidesPerView:3,spaceBetween:20}}});
      var occasions=document.querySelector('.lux-occasion-swiper');
      if(occasions)new Swiper(occasions,{slidesPerView:1.08,spaceBetween:12,speed:850,grabCursor:true,watchOverflow:true,keyboard:{enabled:true},pagination:{el:'.lux-occasion-pagination',clickable:true},navigation:{nextEl:'.lux-occasion-next',prevEl:'.lux-occasion-prev'},breakpoints:{576:{slidesPerView:2,spaceBetween:16},992:{slidesPerView:3,spaceBetween:18}}});
    }
    if(reduced||typeof gsap==='undefined')return;
    if(typeof ScrollTrigger!=='undefined')gsap.registerPlugin(ScrollTrigger);
    var hero=document.querySelector('.lux-hero');
    var heroBg=document.querySelector('.lux-hero-bg');
    var h1=document.querySelector('.lux-hero h1');
    var eyebrow=document.querySelector('.lux-eyebrow');
    var lead=document.querySelector('.lux-lead');
    var actions=document.querySelectorAll('.lux-hero .lux-actions a');
    var note=document.querySelector('.lux-hero-note');
    var bottom=document.querySelector('.lux-hero-bottom');
    var intro=gsap.timeline({defaults:{ease:'power3.out'}});
    if(eyebrow)intro.from(eyebrow,{y:22,autoAlpha:0,duration:.8});
    if(h1)intro.from(h1,{y:65,rotateX:-12,transformOrigin:'50% 100%',autoAlpha:0,duration:1.15},'-=.48');
    if(lead)intro.from(lead,{y:28,autoAlpha:0,duration:.8},'-=.62');
    if(actions.length)intro.from(actions,{y:22,scale:.94,autoAlpha:0,duration:.7,stagger:.12},'-=.5');
    if(note)intro.from(note,{x:55,rotateY:-8,autoAlpha:0,duration:1},'-=.7');
    if(bottom)intro.from(bottom,{y:15,autoAlpha:0,duration:.65},'-=.45');
    if(heroBg&&typeof ScrollTrigger!=='undefined'&&!isMobile){
      gsap.to(heroBg,{yPercent:18,scale:1.16,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:1}});
    }
    if(typeof ScrollTrigger!=='undefined'){
      gsap.utils.toArray('.lux-section-head').forEach(function(el){
        var title=el.querySelector('h2'),copy=el.querySelector('p'),kicker=el.querySelector('.lux-overline');
        var tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 82%',once:true}});
        if(kicker)tl.from(kicker,{x:-28,autoAlpha:0,duration:.55});
        if(title)tl.from(title,{y:55,rotateX:-8,transformOrigin:'50% 100%',autoAlpha:0,duration:.95},'-=.2');
        if(copy)tl.from(copy,{y:24,autoAlpha:0,duration:.7},'-=.55');
      });
      gsap.utils.toArray('.lux-feature').forEach(function(card,i){
        gsap.from(card,{y:70,rotateY:i%2?7:-7,scale:.94,autoAlpha:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%',once:true}});
      });
      gsap.utils.toArray('.lux-occasion-swiper .swiper-slide>a').forEach(function(card,i){
        gsap.from(card,{y:65,rotateX:10,scale:.94,autoAlpha:0,duration:.8,delay:(i%3)*.08,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%',once:true}});
      });
      gsap.utils.toArray('.lux-steps article').forEach(function(step,i){
        gsap.from(step,{y:45,rotateZ:i%2?1.5:-1.5,autoAlpha:0,duration:.8,delay:i*.1,ease:'back.out(1.25)',scrollTrigger:{trigger:step,start:'top 88%',once:true}});
      });
      var eventList=document.querySelector('.lux-event-list');
      if(eventList)gsap.from(eventList.children,{x:45,autoAlpha:0,duration:.75,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:eventList,start:'top 82%',once:true}});
      var adventureImage=document.querySelector('.lux-adventure-image img');
      if(adventureImage&&!isMobile)gsap.to(adventureImage,{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.lux-adventure',start:'top bottom',end:'bottom top',scrub:1}});
      var cta=document.querySelector('.lux-final-cta');
      if(cta)gsap.from(cta.querySelector('.container'),{y:65,scale:.96,autoAlpha:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:cta,start:'top 80%',once:true}});
    }
    document.querySelectorAll('.lux-feature,.lux-occasion-swiper .swiper-slide>a').forEach(function(card){
      if(isMobile)return;
      card.addEventListener('pointermove',function(e){
        var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        gsap.to(card,{rotateY:x*4,rotateX:-y*4,transformPerspective:900,duration:.35,ease:'power2.out'});
      });
      card.addEventListener('pointerleave',function(){gsap.to(card,{rotateX:0,rotateY:0,duration:.65,ease:'elastic.out(1,.5)'})});
    });
    if(typeof ScrollTrigger!=='undefined')ScrollTrigger.refresh();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initHomePremium,{once:true});
  else initHomePremium();
})();

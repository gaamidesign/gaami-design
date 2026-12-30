'use client';
import {useEffect} from 'react';

export default function MotionSystem(){
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||!('MutationObserver' in window))return; 
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse=window.matchMedia('(pointer: coarse)');
  const seen=new WeakSet<Element>();
  const pending=new Set<Element>();
  const reveal=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.add('motionIn');
     entry.target.classList.remove('motionPending');
     pending.delete(entry.target);
     reveal.unobserve(entry.target);
    }
   });
  },{threshold:0.04,rootMargin:'0px 0px -5% 0px'});
  const selector='.reveal, .subpage .stepPanel, .subpage .inspirationCard, .subpage .referenceCard, .referenceImage, .inspirationThumb';
  const scan=()=>{ 
   pending.forEach(el=>{if(!el.isConnected){reveal.unobserve(el);pending.delete(el)}});
   document.querySelectorAll(selector).forEach(el=>{
    if(seen.has(el))return;
    seen.add(el);
    if(!reduced.matches&&el.getBoundingClientRect().top>window.innerHeight*.95){
     el.classList.add('motionPending');
     pending.add(el);
     reveal.observe(el);
    }
   });
  };
  const changes=new MutationObserver(records=>{
   if(records.some(record=>record.addedNodes.length>0))scan();
  });
  scan();
  changes.observe(document.body,{childList:true,subtree:true});
  const resetMotion=()=>{
   if(reduced.matches){
    pending.forEach(el=>{el.classList.remove('motionPending');reveal.unobserve(el)});
    pending.clear();
   }else scan();
  };
  reduced.addEventListener('change',resetMotion);
  let frame=0;
  const update=()=>{
   frame=0;
   const hero=document.querySelector<HTMLElement>('.cinematicHero');
   if(!hero)return;
   const progress=reduced.matches||coarse.matches?0:Math.min(1,Math.max(0,window.scrollY/hero.offsetHeight));
   hero.style.setProperty('--scroll-zoom',String(progress*.12));
  };
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',scroll,{passive:true});
  window.addEventListener('resize',scroll);
  update();
  return ()=>{
   changes.disconnect();reveal.disconnect();reduced.removeEventListener('change',resetMotion);
   window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);
   if(frame)cancelAnimationFrame(frame);
   pending.forEach(el=>el.classList.remove('motionPending'));
  };
 },[]);
 return null;
}



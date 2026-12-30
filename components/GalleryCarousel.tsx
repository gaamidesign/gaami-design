'use client';
import {useEffect,useRef,useState} from 'react';

const photos=[
 ['Living rooms',11],['Bedrooms',10],['Kitchens',9],['Commercial spaces',4],
 ['Open-plan interiors',2],['Contemporary architecture',7],['Interior details',13]
] as const;

export default function GalleryCarousel(){
 const [slide,setSlide]=useState(0);
 const [playing,setPlaying]=useState(true);
 const [inView,setInView]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [tabVisible,setTabVisible]=useState(true);
 const section=useRef<HTMLElement>(null);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>setReduced(media.matches);
  const visibility=()=>setTabVisible(!document.hidden);
  update();visibility();
  media.addEventListener('change',update);
  document.addEventListener('visibilitychange',visibility);
  const observer='IntersectionObserver' in window?new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.2}):null;
  if(observer&&section.current)observer.observe(section.current);else setInView(true);
  return()=>{observer?.disconnect();media.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)};
 },[]);
 useEffect(()=>{
  if(!playing||!inView||reduced||!tabVisible)return;
  const timer=window.setTimeout(()=>setSlide(i=>(i+1)%photos.length),5000);
  return()=>clearTimeout(timer);
 },[slide,playing,inView,reduced,tabVisible]);
 const go=(offset:number)=>setSlide(i=>(i+offset+photos.length)%photos.length);
 return <section ref={section} id="inspiration" className="section pale reveal" aria-label="Explore the gallery" aria-roledescription="carousel">
  <div className="sectionHead"><div><div className="eyebrow"><i/> DESIGN INSPIRATION</div><h2>Explore the <em>gallery.</em></h2></div>
   <div className="arrows"><button aria-label="Previous inspiration" onClick={()=>go(-1)}>←</button><button aria-label="Next inspiration" onClick={()=>go(1)}>→</button>
    {!reduced&&<button aria-label={playing?'Pause gallery slideshow':'Play gallery slideshow'} onClick={()=>setPlaying(v=>!v)}>{playing?'Ⅱ':'▶'}</button>}
   </div>
  </div>
  <div key={slide} className="galleryHero photo" style={{backgroundImage:'url(/photos/interior-'+photos[slide][1]+'.jpg)'}}>
   <div aria-live={playing&&!reduced?'off':'polite'}><small>INSPIRATION · 0{slide+1} / 0{photos.length}</small><h3>{photos[slide][0]}</h3></div>
  </div>
  <div className="galleryProgress" aria-hidden="true"><span key={slide+'-'+(playing&&inView&&!reduced&&tabVisible)} className={playing&&inView&&!reduced&&tabVisible?'running':''}/></div>
  <div className="thumbs">{photos.map(([name,id],i)=><button key={id} className={slide===i?'selected':''} aria-label={'Show '+name} aria-current={slide===i?'true':undefined} onClick={()=>setSlide(i)} style={{backgroundImage:'url(/photos/interior-'+id+'.jpg)'}}/>)}</div>
  <p className="note">Temporary design inspiration photography. These images do not represent completed Gaami projects.</p>
 </section>;
}

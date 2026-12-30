'use client';
import {useEffect,useState,useRef} from 'react';
import Image from 'next/image';
import Link from 'next/link';
const slides=[
 {image:11,title:'Contemporary living',alt:'Open-plan contemporary living room with warm timber finishes'},
 {image:14,title:'Indoor–outdoor living',alt:'Warm modern living room with floor-to-ceiling windows'},
 {image:1,title:'Layered interiors',alt:'Sunlit living room with neutral furnishings and natural textures'},
 {image:2,title:'Architectural spaces',alt:'Contemporary open interior with a sculptural staircase'}
];
export default function HeroCarousel(){const [index,setIndex]=useState(0);const [paused,setPaused]=useState(false);const elapsed=useRef(0);
useEffect(()=>{elapsed.current=0},[index]);
useEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const started=performance.now();const timer=window.setTimeout(()=>setIndex(i=>(i+1)%slides.length),Math.max(0,5000-elapsed.current));return()=>{clearTimeout(timer);elapsed.current=Math.min(5000,elapsed.current+performance.now()-started)}},[index,paused]);
const go=(n:number)=>setIndex((n+slides.length)%slides.length);
return <section className={'cinematicHero '+(paused?'isPaused':'')} aria-label="Studio design inspiration" aria-roledescription="carousel">
 <div className="heroSlides">{slides.map((s,i)=><div key={s.image} className={'heroSlide '+(index===i?'current':'')} aria-hidden={index!==i}><Image src={'/photos/interior-'+s.image+'.jpg'} alt={s.alt} fill sizes="100vw" priority={i===0} style={{objectFit:'cover',objectPosition:'center'}}/></div>)}</div>
 <div className="heroVeil"/>
 <div className="heroInner"><div className="heroKicker"><span/> INTERIOR DESIGN &amp; ARCHITECTURE</div>
 <h1>Spaces designed<br/><em>around you.</em></h1>
 <p>Thoughtful residential and commercial interiors by Gaami Design Studio, Hyderabad.</p>
 <div className="actions"><Link className="heroPrimary" href="/projects">Explore Projects <span>↗</span></Link></div></div>
 <div className="heroControls"><a href="#about" className="scrollCue"><span>↓</span> Scroll to explore</a>
 <div className="slideControls"><span className="slideCount">0{index+1} <small>/ 0{slides.length}</small></span><div className="slideTracks">{slides.map((s,i)=><button key={s.image} aria-label={'Show '+s.title} aria-current={i===index?'true':undefined} className={i===index?'current':''} onClick={()=>go(i)}>{i===index&&<span key={index} className={paused?'paused':''}/>}</button>)}</div>
 <button className="slideArrow" aria-label="Previous image" onClick={()=>go(index-1)}>←</button><button className="slideArrow" aria-label="Next image" onClick={()=>go(index+1)}>→</button><button className="slideArrow pause" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button></div></div>
 <span className="heroCredit">DESIGN INSPIRATION</span>
 </section>
}

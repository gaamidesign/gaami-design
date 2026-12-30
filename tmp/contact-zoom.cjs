const fs=require('fs');
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')))}
edit('app/[...slug]/page.tsx',s=>s
.replace("import ContactForm from '../../components/ContactForm';","import ContactForm from '../../components/ContactForm';\nimport StudioMap from '../../components/StudioMap';")
.replace('<h1 style={{fontSize:\'clamp(48px,6vw,90px)\'}}>Start your project.</h1><p>Share your requirements to prepare a project enquiry. Contact delivery will be enabled when the studio’s submission details are confirmed.</p><ContactForm/>','<h1 style={{fontSize:\'clamp(48px,6vw,90px)\'}}>Get in touch.</h1><p>Share your requirements to prepare a project enquiry. Contact delivery will be enabled when the studio’s submission details are confirmed.</p><div className="contactLayout"><ContactForm/><StudioMap/></div>'));
edit('components/HeroCarousel.tsx',s=>s
.replace("import {useEffect,useState} from 'react';","import {useEffect,useState,useRef} from 'react';")
.replace("const [paused,setPaused]=useState(false);","const [paused,setPaused]=useState(false);const elapsed=useRef(0);")
.replace("useEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=window.setTimeout(()=>{if(!document.hidden)setIndex(i=>(i+1)%slides.length)},7000);return()=>clearTimeout(timer)},[index,paused]);","useEffect(()=>{elapsed.current=0},[index]);\nuseEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const started=performance.now();const timer=window.setTimeout(()=>setIndex(i=>(i+1)%slides.length),Math.max(0,5000-elapsed.current));return()=>{clearTimeout(timer);elapsed.current=Math.min(5000,elapsed.current+performance.now()-started)}},[index,paused]);")
.replace('<section className="cinematicHero"','<section className={\'cinematicHero \'+(paused?\'isPaused\':\'\')}'));

'use client';
import {useEffect,useState} from 'react';
export default function BackToTop(){const [show,setShow]=useState(false);useEffect(()=>{const update=()=>setShow(window.scrollY>700);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[]);return show?<button className="backTop" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>↑</button>:null}

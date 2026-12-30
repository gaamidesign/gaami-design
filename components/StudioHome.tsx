'use client';
import {useEffect,useState} from 'react';
import {services,steps,faqs} from '../lib/content';
import Link from 'next/link';
import Portfolio from './Portfolio';
import HeroCarousel from './HeroCarousel';
import SocialLinks from './SocialLinks';
import GalleryCarousel from './GalleryCarousel';
import Testimonials from './Testimonials';
import {studio} from '../lib/studio';
export function Brand(){return <Link className="brand" href="/" aria-label="Gaami Design Studio home"><span className="brandLockup" aria-hidden="true"><img className="brandSymbol" src="/brand/gaami-symbol.png" alt=""/><img className="brandWordmark" src="/brand/gaami-wordmark.png" alt=""/></span></Link>}
export function Header({home=false}:{home?:boolean}){const [menu,setMenu]=useState(false); const [drop,setDrop]=useState(false);const [scrolled,setScrolled]=useState(false);
useEffect(()=>{const update=()=>setScrolled(window.scrollY>32);const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setDrop(false);setMenu(false)}};const outside=(e:MouseEvent)=>{if(!(e.target as Element).closest('.dropdown'))setDrop(false)};update();window.addEventListener('scroll',update,{passive:true});document.addEventListener('keydown',key);document.addEventListener('click',outside);return()=>{window.removeEventListener('scroll',update);document.removeEventListener('keydown',key);document.removeEventListener('click',outside)}},[]);
return <header className={"header "+(home?"homeHeader ":"")+(scrolled?"scrolled":"")}><div className="navwrap"><Brand/><button className="mobileToggle" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button><nav className={menu?'nav open':'nav'} aria-label="Main navigation">
<a href="/#home" onClick={()=>setMenu(false)}>Home</a><a href="/#about" onClick={()=>setMenu(false)}>About Us</a>
<div className="dropdown"><button aria-expanded={drop} onClick={()=>setDrop(!drop)}>Services <span>⌄</span></button>{drop&&<div className="dropmenu">{services.map(s=><Link key={s.slug} href={'/services/'+s.slug} onClick={()=>{setDrop(false);setMenu(false)}}>{s.title}</Link>)}</div>}</div>
<a href="/#projects" onClick={()=>setMenu(false)}>Projects</a><a href="/#process" onClick={()=>setMenu(false)}>Our Process</a><a href="/founder" onClick={()=>setMenu(false)}>Founder</a></nav><a className="navPhone" href={studio.phoneHref} aria-label={"Call "+studio.phone}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 3h4l2 5-3 2c1.5 3 3 4.5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z"/></svg><span>{studio.phone}</span></a><Link className="navcta" href="/get-in-touch">Get in Touch <span>↗</span></Link></div></header>}
export function Footer(){return <footer><div className="footgrid"><div><Brand/><p>Thoughtful interior design and architecture<br/>in Hyderabad, Telangana.</p></div><div><h4>Explore</h4><a href="/#about">About Us</a><a href="/founder">Founder</a><a href="/projects">Projects</a><a href="/#process">Our Process</a></div><div><h4>Services</h4>{services.slice(0,4).map(s=><Link key={s.slug} href={'/services/'+s.slug}>{s.title}</Link>)}</div><div><h4>Connect</h4><Link href="/get-in-touch">Project enquiry</Link><a href={studio.phoneHref}>{studio.phone}</a><a href={"mailto:"+studio.email}>{studio.email}</a><SocialLinks/><span>Hyderabad, India</span></div></div><div className="footbottom">© {new Date().getFullYear()} Gaami Design Studio <Link href="/privacy">Privacy policy</Link></div></footer>}
export default function StudioHome(){const [step,setStep]=useState(0);const [filter,setFilter]=useState('All');const [faq,setFaq]=useState<number|null>(null);
return <><Header home/><main id="home">
<HeroCarousel/>
<section id="about" className="section about reveal"><div className="aboutPhoto photo" style={{backgroundImage:'url(/photos/interior-2.jpg)'}}><span>DESIGN INSPIRATION</span></div><div className="aboutCopy"><div className="eyebrow"><i/> ABOUT THE STUDIO</div><h2>Design that <em>understands you.</em></h2><p>Gaami Design Studio is a Hyderabad-based interior design and architecture studio. Our approach brings together creativity, practical planning and attention to detail.</p><p>From residential settings to commercial environments, we consider how each space feels and functions for the people who use it.</p><Link className="textlink" href="/about">Discover the studio ↗</Link></div></section>
<section id="services" className="section pale reveal"><div className="sectionHead"><div><div className="eyebrow"><i/> OUR SERVICES</div><h2>Our design <em>expertise.</em></h2></div><p>From the overall plan to the finishing detail, explore our design services.</p></div><div className="serviceGrid">{services.map((s,i)=><Link className="serviceCard" key={s.slug} href={'/services/'+s.slug}><div className="cardImage" style={{backgroundImage:'url(/photos/interior-'+s.image+'.jpg)'}}><span>0{i+1}</span></div><div className="cardBody"><h3>{s.title}</h3><p>{s.description}</p><span className="textlink">Explore More ↗</span></div></Link>)}</div></section>
<section className="section why reveal"><div className="eyebrow"><i/> WHY GAAMI</div><h2>Considered from <em>every angle.</em></h2><div className="whyGrid">{['Personalised approach','Functional design','Material selection','Design precision','Clear communication','Project coordination'].map((v,i)=><div key={v}><span>0{i+1}</span><h3>{v}</h3></div>)}</div></section>
<section id="projects" className="section dark reveal"><div className="sectionHead"><div><div className="eyebrow light"><i/> PORTFOLIO</div><h2>Selected <em>projects.</em></h2></div><Link className="textlink" href="/projects">View portfolio ↗</Link></div><Portfolio/></section>
<section id="process" className="section reveal"><div className="eyebrow"><i/> OUR DESIGN PROCESS</div><h2>Our Spatial <em>Design Method.</em></h2><p className="methodTagline">THOUGHTFUL PLANNING. MEANINGFUL DESIGN. LASTING SPACES.</p><div className="stepNav">{steps.map((s,i)=><button key={s.title} className={step===i?'active':''} onClick={()=>setStep(i)}><span>0{i+1}</span>{s.title}</button>)}</div><div className="stepPanel"><div className="stepNumber">0{step+1}</div><div className="stepCopy" key={step}><h3>{steps[step].title}</h3><p>{steps[step].text}</p></div></div></section>
<GalleryCarousel/>
<section className="section materials reveal"><div className="photo materialPhoto" style={{backgroundImage:'url(/photos/interior-13.jpg)'}}/><div><div className="eyebrow"><i/> MATERIALS & DETAILS</div><h2>The beauty of <em>detail.</em></h2><p>Material selection, lighting, textures and finishes shape the experience of a space. Furniture and design details are considered together with practical space use.</p></div></section>
<Testimonials/>
<section className="section reveal"><div className="eyebrow"><i/> THE STUDIO</div><h2>Based in <em>Hyderabad.</em></h2><p>Gaami Design Studio · Hyderabad, Telangana, India</p><SocialLinks/></section>
<section className="section pale reveal"><div className="eyebrow"><i/> QUESTIONS</div><h2>Frequently <em>asked.</em></h2><div className="faq">{faqs.map(([q,a],i)=><div key={q}><button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?null:i)}>{q}<span>{faq===i?'−':'+'}</span></button>{faq===i&&<p>{a}</p>}</div>)}</div></section>
<section className="section closing"><div className="eyebrow light"><i/> GAAMI DESIGN STUDIO</div><h2>Your vision. Our design.<br/><em>Spaces that inspire.</em></h2><Link className="btn cream" href="/get-in-touch">Contact Us ↗</Link></section>
</main><Footer/></>}






const fs=require('fs');
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')))}
edit('components/FounderProfile.tsx',s=>s.replace("const Heading=full?'h1':'h2';","const Heading='h1';"));
edit('components/StudioHome.tsx',s=>{
 s=s.replace("import HeroCarousel from './HeroCarousel';","import HeroCarousel from './HeroCarousel';\nimport {studio} from '../lib/studio';");
 const a=s.indexOf('export function Brand()'),b=s.indexOf('export function Header(',a);
 s=s.slice(0,a)+`export function Brand(){return <Link className="brand" href="/" aria-label="Gaami Design Studio home"><span className="brandLockup" aria-hidden="true"><img className="brandSymbol" src="/brand/gaami-symbol.png" alt=""/><img className="brandWordmark" src="/brand/gaami-wordmark.png" alt=""/></span></Link>}
`+s.slice(b);
 s=s.replace('<Link className="navcta" href="/contact">','<a className="navPhone" href={studio.phoneHref} aria-label={"Call "+studio.phone}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 3h4l2 5-3 2c1.5 3 3 4.5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z"/></svg><span>{studio.phone}</span></a><Link className="navcta" href="/contact">');
 s=s.replace('<a href="/#about">About Us</a><a href="/projects">','<a href="/#about">About Us</a><a href="/founder">Founder</a><a href="/projects">');
 s=s.replace('<Link href="/contact">Project enquiry</Link>','<Link href="/contact">Project enquiry</Link><a href={studio.phoneHref}>{studio.phone}</a><a href={"mailto:"+studio.email}>{studio.email}</a>');
 s=s.replace('<div className="eyebrow"><i/> OUR DESIGN PROCESS</div><h2>The <em>G5 journey.</em></h2>','<div className="eyebrow"><i/> OUR DESIGN PROCESS</div><h2>Our Spatial <em>Design Method.</em></h2><p className="methodTagline">THOUGHTFUL PLANNING. MEANINGFUL DESIGN. LASTING SPACES.</p>');
 return s;
});
edit('lib/content.ts',s=>{
 const a=s.indexOf('export const steps ='),b=s.indexOf('export const faqs =',a);
 s=s.slice(0,a)+`export const steps = [
 {title:'ANALYSE',text:'Evaluating the site, client requirements and spatial potential.'},
 {title:'STRATEGISE',text:'Establishing design direction, planning and functional priorities.'},
 {title:'CONCEPTUALISE',text:'Translating ideas into creative concepts and spatial experiences.'},
 {title:'DETAIL',text:'Developing technical drawings, material palettes and design specifications.'},
 {title:'EXECUTE',text:'Bringing the approved design to life through coordinated implementation.'}
];
`+s.slice(b);
 return s.replace('We begin with your requirements, develop a concept and design, then coordinate the agreed scope through review and handover.','Our spatial design method follows five stages — Analyse, Strategise, Conceptualise, Detail and Execute.').replace('Use the enquiry form or visit our Instagram profile. Additional contact options will appear once confirmed.','Call +91 8019902623, email sravani@gaamidesign.in, or visit our Instagram profile.');
});
edit('app/[...slug]/page.tsx',s=>{
 s=s.replace("import StudioMap from '../../components/StudioMap';","import StudioMap from '../../components/StudioMap';\nimport FounderProfile from '../../components/FounderProfile';\nimport StudioContact from '../../components/StudioContact';");
 s=s.replace("const known=['about'","const known=['founder','about'");
 const a=s.indexOf("path==='contact'?"),b=s.indexOf(' service?<>',a);
 if(a<0||b<0)throw Error('Contact route not found');
 s=s.slice(0,a)+`path==='contact'?<><FounderProfile/><section className="contactSection"><div className="eyebrow"><i/> CONTACT THE STUDIO</div><h2>Get in <em>touch.</em></h2><StudioContact/><p>Share your project requirements with the studio.</p><div className="contactLayout"><ContactForm/><StudioMap/></div></section></>:
 path==='founder'?<><FounderProfile full/><section className="contactSection"><h2>Contact the <em>studio.</em></h2><StudioContact/></section></>:
`+s.slice(b);
 s=s.replace('<h1 style={{fontSize:\'clamp(48px,6vw,90px)\'}}>The G5 journey.</h1>','<h1 style={{fontSize:\'clamp(48px,6vw,90px)\'}}>Our Spatial Design Method.</h1><p className="methodTagline">THOUGHTFUL PLANNING. MEANINGFUL DESIGN. LASTING SPACES.</p>');
 s=s.replace('<p>The studio’s approved privacy policy will be published before enquiry submission is enabled. The current enquiry form keeps drafts in your browser session.</p>','<p>Enquiry drafts are prepared in your browser. If you choose to open your email app, you can review and send the enquiry to the studio. For privacy questions, contact <a className="textlink" href="mailto:sravani@gaamidesign.in">sravani@gaamidesign.in</a>.</p>');
 return s;
});
edit('app/layout.tsx',s=>s.replace("import './motion.css';","import './motion.css';\nimport './studio-update.css';"));

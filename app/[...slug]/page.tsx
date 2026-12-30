import {notFound} from 'next/navigation';
import Link from 'next/link';
import {Header,Footer} from '../../components/StudioHome';
import FounderProfile from '../../components/FounderProfile';
import {services,steps} from '../../lib/content';
import {projects} from '../../lib/projects';
import Portfolio from '../../components/Portfolio';
import ProjectGallery from '../../components/ProjectGallery';
import InspirationGallery from '../../components/InspirationGallery';
import type { Metadata } from 'next';
import { getSiteUrl } from '../../lib/site';
export async function generateMetadata({params}:{params:Promise<{slug:string[]}>}): Promise<Metadata> {
 const {slug}=await params;
 const path='/'+slug.join('/');
 const service=slug[0]==='services'&&slug.length===2?services.find(s=>s.slug===slug[1]):undefined;
 const project=slug[0]==='projects'&&slug.length===2?projects.find(p=>p.slug===slug[1]):undefined;
 const titles:Record<string,string>={founder:'Meet the Founder',about:'About the Studio',services:'Services',projects:'Projects',process:'Our Spatial Design Method',inspiration:'Design Inspiration',privacy:'Privacy Policy'};
 const title=service?.title??project?.title??titles[slug.join('/')];
 return {...(title?{title}:{}),...(getSiteUrl()?{alternates:{canonical:path}}:{})};
}
export function generateStaticParams(){
 return [
  ...['founder','about','services','projects','process','inspiration','privacy'].map(slug=>({slug:[slug]})),
  ...services.map(service=>({slug:['services',service.slug]})),
  ...projects.map(project=>({slug:['projects',project.slug]}))
 ];
}
export default async function Page({params}:{params:Promise<{slug:string[]}>}) {
 const {slug}=await params; const path=slug.join('/'); const service=slug[0]==='services'&&slug.length===2?services.find(s=>s.slug===slug[1]):undefined;
 const project=slug[0]==='projects'&&slug.length===2?projects.find(p=>p.slug===slug[1]):undefined;
 const known=['founder','about','services','projects','process','inspiration','privacy'];
 if(!service&&!project&&!known.includes(path))notFound();
 return <><Header/><main className="subpage">
 <div className="eyebrow"><i/> GAAMI DESIGN STUDIO</div>
 {project?<><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>{project.title}</h1><p>{project.category} · {project.status} {project.location&&'· '+project.location}</p><p>{project.description}</p><ProjectGallery project={project}/><h2>Scope</h2><p>{project.scope}</p><h2>Design concept</h2><p>{project.concept}</p></>:path==='founder'?<FounderProfile/>:
 service?<><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>{service.title}</h1><p>{service.description}</p><div className="photo" style={{height:'45vh',backgroundImage:'url(/photos/interior-'+service.image+'.jpg)'}}/><Link className="btn navcta" href="/get-in-touch">Discuss this service ↗</Link></>:
 path==='projects'?<><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>Project portfolio.</h1><p>Explore residential and commercial work.</p><Portfolio/></>:
 path==='about'?<><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>About Gaami.</h1><p>Gaami Design Studio is based in Hyderabad. Our approach combines creativity, practical planning and attention to detail across residential and commercial interiors and architecture.</p><p>Our philosophy centres on purposeful design, personal requirements and considered materials.</p></>:
 path==='services'?<><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>Our services.</h1>{services.map(s=><p key={s.slug}><Link className="textlink" href={'/services/'+s.slug}>{s.title} ↗</Link></p>)}</>:
 path==='process'?<><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>Our Spatial Design Method.</h1><p className="methodTagline">THOUGHTFUL PLANNING. MEANINGFUL DESIGN. LASTING SPACES.</p>{steps.map((s,i)=><div className="stepPanel" key={s.title}><span className="stepNumber">0{i+1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></div>)}</>:
 path==='inspiration'?<><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>Design inspiration.</h1><p>Temporary interior photography for visual inspiration. These images do not represent Gaami projects.</p><InspirationGallery/></>:
 <><h1 style={{fontSize:'clamp(48px,6vw,90px)'}}>Privacy policy.</h1><p>Enquiry drafts are prepared in your browser. If you choose to open your email app, you can review and send the enquiry to the studio. For privacy questions, contact <a className="textlink" href="mailto:sravani@gaamidesign.in">sravani@gaamidesign.in</a>.</p></>}
 </main><Footer/></>
}



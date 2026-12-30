import Image from 'next/image';
import {studio} from '../lib/studio';
import {LinkedInLink} from './SocialLinks';

export default function FounderProfile(){
 return <section className="founderFeature" aria-labelledby="founder-name">
  <div className="founderCopy">
   <div className="eyebrow"><i/> MEET THE FOUNDER</div>
   <h1 id="founder-name">{studio.founder}</h1>
   <div className="founderRole">{studio.role} – GAAMI DESIGN STUDIO</div>
   <p>Driven by a passion for design and a vision to create meaningful spaces, Sravani Pandiri leads GAAMI DESIGN STUDIO with a thoughtful approach to interior design and architecture.</p>
   <p>With a focus on blending aesthetics, functionality and individuality, she believes that great design goes beyond visual appeal. Every space should reflect the people who experience it, their lifestyle and the way they live and work.</p>
   <p>Her design philosophy revolves around thoughtful space planning, harmonious colour palettes, carefully selected materials, layered lighting and attention to detail. From contemporary residential interiors to distinctive commercial spaces, she strives to bring creativity and practicality together in every design.</p>
   <p>Through GAAMI DESIGN STUDIO, Sravani aims to transform ideas into inspiring environments, creating spaces that are personal, purposeful and timeless.</p>
   <blockquote className="founderQuote">“Design is not just about creating beautiful spaces; it's about creating spaces that feel right, function beautifully and reflect the people who inhabit them.”</blockquote>
   <div className="founderSocial"><LinkedInLink/><span>Connect on LinkedIn</span></div>
  </div>
  <figure className="founderPortrait">
   <div className="portraitRing"><div className="portraitCrop"><Image src="/brand/sravani-founder.webp" alt="Sravani Pandiri, Founder and Principal Designer" fill priority sizes="(max-width: 850px) 75vw, 38vw" style={{objectFit:'cover',objectPosition:'50% 38%'}}/></div></div>
   <figcaption>{studio.founder} <span>·</span> {studio.role}</figcaption>
  </figure>
 </section>
}

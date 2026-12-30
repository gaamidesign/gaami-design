import InstagramLink from './InstagramLink';
import {studio} from '../lib/studio';

export function LinkedInLink(){return <a className="socialIconLink" href={studio.linkedin} target="_blank" rel="noreferrer" aria-label="Sravani Pandiri on LinkedIn" title="LinkedIn">
 <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 8.4h3.2V19H5.2zM6.8 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM10.5 8.4h3.1v1.5c.5-1 1.6-1.8 3.3-1.8 3.3 0 3.9 2.1 3.9 4.9v6h-3.2v-5.3c0-1.3 0-2.9-1.9-2.9s-2.1 1.4-2.1 2.8V19h-3.1z"/></svg>
 </a>}
export default function SocialLinks(){return <div className="socialLinks" aria-label="Gaami Design Studio social media">
 <InstagramLink/>
 <a className="socialIconLink" href={studio.youtube} target="_blank" rel="noreferrer" aria-label="Gaami Design Studio on YouTube" title="YouTube"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 7.1a2.8 2.8 0 0 0-2-2C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5a2.8 2.8 0 0 0-2 2C2 8.9 2 12 2 12s0 3.1.5 4.9a2.8 2.8 0 0 0 2 2c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a2.8 2.8 0 0 0 2-2c.5-1.8.5-4.9.5-4.9s0-3.1-.5-4.9ZM10 15.5v-7l6 3.5z"/></svg></a>
 <a className="socialIconLink" href={studio.facebook} target="_blank" rel="noreferrer" aria-label="Gaami Design Studio on Facebook" title="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.2 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8V13h2.8v8z"/></svg></a>
 </div>}

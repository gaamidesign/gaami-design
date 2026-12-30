import {studio} from '../lib/studio';
export default function StudioContact(){return <div className="studioContact">
 <a href={studio.phoneHref}><span>Phone</span><strong>{studio.phone} ↗</strong></a>
 <a href={'mailto:'+studio.email}><span>Email</span><strong>{studio.email} ↗</strong></a>
 </div>}

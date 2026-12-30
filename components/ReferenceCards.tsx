import Image from 'next/image';
import Link from 'next/link';
import {inspirations,photoPath} from '../lib/inspiration';
export default function ReferenceCards({filter='All'}:{filter?:string}){const cards=inspirations.filter(p=>filter==='All'||p.category===filter).slice(0,3);return <><p className="referenceNote">Visual references for inspiration. These photographs do not represent completed Gaami projects.</p><div className="referenceGrid">{cards.map(p=><Link className="referenceCard" href={'/inspiration?image='+p.id} key={p.id}><div className="referenceImage"><Image src={photoPath(p.id)} alt={p.alt} fill sizes="(max-width: 600px) 100vw, 33vw"/></div><div><small>{p.category} · Inspiration</small><h3>{p.title}</h3><span>View inspiration ↗</span></div></Link>)}</div></>}

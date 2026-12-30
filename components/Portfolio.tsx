'use client';
import {useState} from 'react';
import Link from 'next/link';
import {projects} from '../lib/projects';
import ReferenceCards from './ReferenceCards';
export default function Portfolio(){const [filter,setFilter]=useState('All');const visible=projects.filter(p=>filter==='All'||p.category===filter);return <><div className="filters">{['All','Residential','Commercial'].map(f=><button key={f} aria-pressed={filter===f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div>{visible.length?<div className="serviceGrid" style={{marginTop:24}}>{visible.map(p=><Link className="serviceCard" key={p.slug} href={'/projects/'+p.slug}>{p.images[0]&&<div className="cardImage" style={{backgroundImage:'url('+p.images[0].src+')'}}/>}<div className="cardBody"><small>{p.category} · {p.status}</small><h3>{p.title}</h3><p>{p.description}</p><span className="textlink">View project ↗</span></div></Link>)}</div>:<ReferenceCards filter={filter}/>}</>}

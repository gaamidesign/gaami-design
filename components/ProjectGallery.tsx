'use client';
import {useState} from 'react';
import type {Project} from '../lib/projects';
export default function ProjectGallery({project}:{project:Project}){const [index,setIndex]=useState(0);const imgs=project.images;if(!imgs.length)return null;return <><div className="projectPhotoFrame" key={index}><img className="projectPhoto" src={imgs[index].src} alt={imgs[index].alt}/></div><div className="arrows"><button onClick={()=>setIndex((index+imgs.length-1)%imgs.length)}>← Previous</button><button onClick={()=>setIndex((index+1)%imgs.length)}>Next →</button></div></>}

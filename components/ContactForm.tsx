'use client';
import {useState,useEffect} from 'react';
import {studio} from '../lib/studio';
export default function ContactForm(){
 const [draft,setDraft]=useState('');const [message,setMessage]=useState('');const [type,setType]=useState('');
 useEffect(()=>{if(new URLSearchParams(window.location.search).get('type')==='consultation')setType('Consultation')},[]);
 const mailto='mailto:'+studio.email+'?subject='+encodeURIComponent('Gaami Design Studio project enquiry')+'&body='+encodeURIComponent(draft);
 return <form className="formgrid" onChange={()=>{if(draft){setDraft('');setMessage('')}}} onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);setDraft(Array.from(data.entries()).map(([k,v])=>k+': '+v).join('\n'));setMessage('Your enquiry is ready. Open your email app to send it to the studio.')}}>
  <label>Full name *<input name="Name" required autoComplete="name"/></label><label>Phone number *<input name="Phone" type="tel" required minLength={7} autoComplete="tel"/></label>
  <label>Email address *<input name="Email" type="email" required autoComplete="email"/></label>
  <label>Project type *<select name="Project type" required value={type} onChange={e=>setType(e.target.value)}><option value="" disabled>Select project type</option><option>Interior design</option><option>Architecture</option><option>Space planning</option><option>Styling</option><option>Consultation</option></select></label>
  <label>Sector *<select name="Sector" required defaultValue=""><option value="" disabled>Select sector</option><option>Residential</option><option>Commercial</option></select></label>
  <label>Project location *<input name="Location" required/></label>
  <label>Approximate budget<input name="Budget" placeholder="Optional"/></label>
  <label className="wide">Requirements *<textarea name="Requirements" required rows={5}/></label>
  <button className="btn" type="submit">Prepare enquiry ↗</button>
  {draft&&<div className="wide enquiryDraft" role="status"><p>{message}</p><textarea readOnly value={draft} rows={8} style={{width:'100%'}}/>
   <div className="actions"><a className="btn navcta" href={mailto}>Open email app ↗</a><button type="button" className="btn" onClick={async()=>{try{await navigator.clipboard.writeText(draft);setMessage('Enquiry copied to clipboard.')}catch{setMessage('Select the text above to copy your enquiry.')}}}>Copy enquiry</button></div>
  </div>}
 </form>
}

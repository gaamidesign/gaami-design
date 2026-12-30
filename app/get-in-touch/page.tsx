import {Header,Footer} from '../../components/StudioHome';
import ContactForm from '../../components/ContactForm';
import StudioMap from '../../components/StudioMap';
import type { Metadata } from 'next';
import { getSiteUrl } from '../../lib/site';

export const metadata: Metadata = { title: 'Get in Touch', ...(getSiteUrl() ? { alternates: { canonical: '/get-in-touch' } } : {}) };

export default function GetInTouchPage(){
 return <><Header/><main className="subpage enquiryPage">
  <div className="eyebrow"><i/> PROJECT ENQUIRIES</div>
  <h1>Get in <em>touch.</em></h1>
  <p>Tell us about your project, location and design requirements.</p>
  <ContactForm/>
  <section className="contactPageMap" aria-label="Studio location"><StudioMap/></section>
 </main><Footer/></>
}

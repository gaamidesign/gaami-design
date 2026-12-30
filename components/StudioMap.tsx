import {studio} from '../lib/studio';
export default function StudioMap(){
 return <aside className="studioMap" aria-labelledby="map-heading">
  <div className="mapHeading"><div className="mapPin" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg></div>
   <div><div className="eyebrow">STUDIO LOCATION</div><h2 id="map-heading">Hyderabad.</h2></div>
  </div>
  <div className="mapFrame"><iframe title="Google Map of Hyderabad, Telangana" src="https://maps.google.com/maps?q=Hyderabad%2C%20Telangana%2C%20India&z=11&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div>
  <div className="mapInfo"><p>{studio.location}</p><small>City overview. Exact studio address to be confirmed.</small>
  <a className="textlink" href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20Telangana%2C%20India" target="_blank" rel="noreferrer">View city on Google Maps ↗</a></div>
 </aside>
}

import {clientReviews} from '../lib/testimonials';

export default function Testimonials(){
 return <section className="section pale reveal" id="testimonials">
  <div className="eyebrow"><i/> CLIENT VOICES</div><h2>Client <em>testimonials.</em></h2>
  <div className="testimonialGrid">
   {clientReviews.map((review,i)=><article className="testimonialCard" key={review.title}>
    <span className="reviewNumber">0{i+1}</span>
    <h3>{review.title}</h3>
    <blockquote>“{review.quote}”</blockquote>
    <strong>{review.name}</strong>
   </article>)}
  </div>
 </section>;
}

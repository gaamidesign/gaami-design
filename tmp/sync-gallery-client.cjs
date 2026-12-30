const fs=require('fs');let p='public/client.js',s=fs.readFileSync(p,'utf8');
let a=s.indexOf('let idx=0,looks='),b=s.indexOf("all('.faqbtn')",a);
if(a<0||b<0)throw Error('Gallery code not found');
const gallery=String.raw`let idx=0,playing=true,inView=false;
const looks=['Living rooms','Bedrooms','Kitchens','Commercial spaces','Open-plan interiors','Contemporary architecture','Interior details'],photos=[11,10,9,4,2,7,13];
function show(i){idx=(i+7)%7;$('gallery').style.backgroundImage='url(/photos/interior-'+photos[idx]+'.jpg)';$('look').textContent=looks[idx];$('count').textContent='INSPIRATION · 0'+(idx+1)+' / 07';all('[data-look]').forEach((b,j)=>b.classList.toggle('selected',j===idx));schedule()}
let galleryTimer;
function schedule(){clearTimeout(galleryTimer);if($('gallery')&&playing&&inView&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches)galleryTimer=setTimeout(()=>show(idx+1),5000)}
if($('next')){$('next').onclick=()=>show(idx+1);$('prev').onclick=()=>show(idx-1);all('[data-look]').forEach(b=>b.onclick=()=>show(+b.dataset.look));
 const pause=$('galleryPause');if(pause)pause.onclick=()=>{playing=!playing;pause.textContent=playing?'Ⅱ':'▶';pause.setAttribute('aria-label',playing?'Pause gallery slideshow':'Play gallery slideshow');schedule()};
 const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule()},{threshold:.2});observer.observe($('inspiration'));document.addEventListener('visibilitychange',schedule);
}
`;
s=s.slice(0,a)+gallery+s.slice(b);fs.writeFileSync(p,s);

const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
$('menu').onclick=()=>{let open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',open);$('menu').textContent=open?'Close':'Menu'};
$('drop').onclick=()=>{let open=$('dropmenu').hidden;$('dropmenu').hidden=!open;$('drop').setAttribute('aria-expanded',open)};
document.addEventListener('click',e=>{if(!e.target.closest('.dropdown')){$('dropmenu').hidden=true;$('drop').setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('dropmenu').hidden=true;$('drop').setAttribute('aria-expanded','false');$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false');$('menu').textContent='Menu'}});
let steps=[['Gather','Discuss requirements, lifestyle, site conditions and budget.'],['Ground','Establish the concept and initial spatial layouts.'],['Generate','Develop visualisations, materials and detailed choices.'],['Guide','Coordinate the approved design within the agreed scope.'],['Give','Review the finished work and complete handover where applicable.']];
all('[data-step]').forEach(b=>b.onclick=()=>{let i=+b.dataset.step;all('[data-step]').forEach(x=>x.classList.toggle('active',x===b));$('stepnum').textContent='0'+(i+1);$('steptitle').textContent=steps[i][0];$('steptext').textContent=steps[i][1]});
all('[data-filter]').forEach(b=>b.onclick=()=>{all('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));$('filterlabel').textContent='PORTFOLIO / '+b.dataset.filter.toUpperCase();$('filtertext').textContent='Original '+(b.dataset.filter==='All'?'project':b.dataset.filter.toLowerCase()+' project')+' photographs and details will be featured here when available.'});
let idx=0,playing=true,inView=false;
const looks=['Living rooms','Bedrooms','Kitchens','Commercial spaces','Open-plan interiors','Contemporary architecture','Interior details'],photos=[11,10,9,4,2,7,13];
function show(i){idx=(i+7)%7;$('gallery').style.backgroundImage='url(/photos/interior-'+photos[idx]+'.jpg)';$('look').textContent=looks[idx];$('count').textContent='INSPIRATION · 0'+(idx+1)+' / 07';all('[data-look]').forEach((b,j)=>b.classList.toggle('selected',j===idx));schedule()}
let galleryTimer;
function schedule(){clearTimeout(galleryTimer);if($('gallery')&&playing&&inView&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches)galleryTimer=setTimeout(()=>show(idx+1),5000)}
if($('next')){$('next').onclick=()=>show(idx+1);$('prev').onclick=()=>show(idx-1);all('[data-look]').forEach(b=>b.onclick=()=>show(+b.dataset.look));
 const pause=$('galleryPause');if(pause)pause.onclick=()=>{playing=!playing;pause.textContent=playing?'Ⅱ':'▶';pause.setAttribute('aria-label',playing?'Pause gallery slideshow':'Play gallery slideshow');schedule()};
 const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule()},{threshold:.2});observer.observe($('inspiration'));document.addEventListener('visibilitychange',schedule);
}
all('.faqbtn').forEach(b=>b.onclick=()=>{let open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!open);b.nextElementSibling.hidden=open;b.querySelector('span').textContent=open?'+':'−'});
if($('enquiry')){$('enquiry').onsubmit=e=>{e.preventDefault();$('draft').value=Array.from(new FormData(e.target)).map(([k,v])=>k+': '+v).join('\n');$('draftbox').hidden=false};$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('draft').value);$('copy').textContent='Copied'}catch{$('draft').select()}}}
$('top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});window.addEventListener('scroll',()=>{$('top').classList.toggle('shown',window.scrollY>700)});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');ob.unobserve(e.target)}}),{threshold:.08});all('.section').forEach(e=>ob.observe(e))}


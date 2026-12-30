const fs=require('fs');
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')))}
edit('app/layout.tsx',s=>s.replace("import './luxury.css';","import './luxury.css';\nimport './motion.css';").replace("import BackToTop from '../components/BackToTop';","import BackToTop from '../components/BackToTop';\nimport MotionSystem from '../components/MotionSystem';").replace('{children}<BackToTop/>','{children}<MotionSystem/><BackToTop/>'));
edit('components/StudioHome.tsx',s=>{
const start=s.indexOf('useEffect(()=>{const obs=new IntersectionObserver');
const end=s.indexOf('\nconst looks=',start);
if(start>=0&&end>start)s=s.slice(0,start)+s.slice(end+1);
return s.replace('<div><h3>{steps[step].title}</h3><p>{steps[step].text}</p></div>','<div className="stepCopy" key={step}><h3>{steps[step].title}</h3><p>{steps[step].text}</p></div>');
});
edit('components/ProjectGallery.tsx',s=>s.replace('<img src={imgs[index].src} alt={imgs[index].alt} style={{width:\'100%\',maxHeight:\'65vh\',objectFit:\'cover\'}}/>','<div className="projectPhotoFrame" key={index}><img className="projectPhoto" src={imgs[index].src} alt={imgs[index].alt}/></div>'));

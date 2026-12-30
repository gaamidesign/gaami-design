const fs=require('fs');
const p='components/StudioHome.tsx';
let s=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
s=s.replace("import HeroCarousel from './HeroCarousel';","import HeroCarousel from './HeroCarousel';\nimport InstagramLink from './InstagramLink';");
s=s.split(/\r?\n/).filter(line=>!line.includes('START A CONVERSATION')).join('\n');
s=s.replace('<a className="textlink" href="https://www.instagram.com/gaami_designstudio" target="_blank" rel="noreferrer">Visit Instagram ↗</a>','<InstagramLink/>');
fs.writeFileSync(p,s);

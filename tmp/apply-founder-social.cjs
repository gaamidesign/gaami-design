const fs=require('fs');
let p='components/StudioHome.tsx',s=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
s=s.replace("import InstagramLink from './InstagramLink';","import SocialLinks from './SocialLinks';");
s=s.replaceAll('<InstagramLink/>','<SocialLinks/>');
s=s.replace('<a href="https://www.instagram.com/gaami_designstudio" target="_blank" rel="noreferrer">Instagram ↗</a>','<SocialLinks/>');
fs.writeFileSync(p,s);
p='components/HeroCarousel.tsx';s=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
s=s.replace('<Link className="heroSecondary" href="/get-in-touch">Get in Touch <span>↗</span></Link>','');
fs.writeFileSync(p,s);

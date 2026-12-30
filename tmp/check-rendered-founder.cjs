const {spawn}=require('child_process'),assert=require('assert');
const cwd='D:/gaami/tmp/verify-founder-20261229-234655';
const p=spawn(process.execPath,['D:/gaami/node_modules/next/dist/bin/next','start','-p','3129'],{cwd,stdio:'pipe'});
let log='';p.stdout.on('data',d=>log+=d);p.stderr.on('data',d=>log+=d);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{try{
 let home;
 for(let i=0;i<40;i++){try{home=await fetch('http://127.0.0.1:3129/');break}catch{await wait(500)}}
 if(!home)throw Error('Preview failed to start: '+log);
 const h=await home.text(),f=await (await fetch('http://127.0.0.1:3129/founder')).text();
 const checks={homeYouTube:h.includes('youtube.com/@gaamidesignstudio'),homeFacebook:h.includes('facebook.com/share/19r5yUVThE'),homeInstagram:h.includes('instagram.com/gaami_designstudio'),heroHasProjects:h.includes('heroPrimary'),heroHasNoContact:!h.includes('heroSecondary'),founderName:f.includes('Sravani Pandiri'),founderRole:f.includes('Senior Interior Designer'),founderBio:f.includes('Driven by a passion for design'),founderQuote:f.includes('Design is not just about creating beautiful spaces'),founderLinkedIn:f.includes('linkedin.com/in/sravani-pandiri')};
 console.log(checks);assert(Object.values(checks).every(Boolean));
 }finally{p.kill()}})().catch(e=>{console.error(e);process.exitCode=1});

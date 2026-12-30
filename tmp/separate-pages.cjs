const fs=require('fs');
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')))}
function walk(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const p=dir+'/'+entry.name;
  if(entry.isDirectory())walk(p);
  else if(p.endsWith('.tsx'))edit(p,s=>s.replaceAll('/contact','/get-in-touch'));
 }
}
walk('components');
edit('components/StudioHome.tsx',s=>s.replace('<a href="/get-in-touch" onClick={()=>setMenu(false)}>Contact Us</a>','<a href="/founder" onClick={()=>setMenu(false)}>Founder</a>'));
edit('app/[...slug]/page.tsx',s=>{
 s=s.replace("import ContactForm from '../../components/ContactForm';\n",'').replace("import StudioMap from '../../components/StudioMap';\n",'').replace("import StudioContact from '../../components/StudioContact';\n",'');
 s=s.replace("'inspiration','contact','privacy'","'inspiration','privacy'");
 const a=s.indexOf("path==='contact'?"),b=s.indexOf(' service?<>',a);
 if(a<0||b<0)throw Error('Route branches not found');
 s=s.slice(0,a)+"path==='founder'?<FounderProfile/>:\n"+s.slice(b);
 return s.replaceAll('/contact','/get-in-touch');
});

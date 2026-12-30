const fs=require('fs'),p='app/[...slug]/page.tsx';
let s=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
const marker='export default async function Page(';
const fn=`export function generateStaticParams(){
 return [
  ...['founder','about','services','projects','process','inspiration','privacy'].map(slug=>({slug:[slug]})),
  ...services.map(service=>({slug:['services',service.slug]})),
  ...projects.map(project=>({slug:['projects',project.slug]}))
 ];
}
`;
if(!s.includes('export function generateStaticParams'))s=s.replace(marker,fn+marker);
fs.writeFileSync(p,s);

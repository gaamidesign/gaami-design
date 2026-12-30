const fs=require('fs');
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')))}
edit('server.cjs',s=>s
.replace("const photo=n=>'/images/interior-'+n+'.svg';","const photo=n=>'/photos/interior-'+([0,11,7,14,4,2,13,13,14][n]||11)+'.jpg';")
.replace("url.startsWith('/images/')||url==='/style.css'||url==='/client.js'","url.startsWith('/images/')||url.startsWith('/photos/')||url.startsWith('/fonts/')||url==='/luxury.css'||url==='/style.css'||url==='/client.js'")
.replace("url==='/style.css'?'app/globals.css':","url==='/luxury.css'?'app/luxury.css':url==='/style.css'?'app/globals.css':")
.replace("url.endsWith('.svg')?'image/svg+xml':","url.endsWith('.jpg')?'image/jpeg':url.endsWith('.woff2')?'font/woff2':url.endsWith('.svg')?'image/svg+xml':")
.replace('<link rel="stylesheet" href="/style.css">','<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="/luxury.css">'));
edit('app/globals.css',s=>s.replaceAll('/images/interior-1.svg','/photos/interior-11.jpg').replaceAll('/images/interior-8.svg','/photos/interior-14.jpg'));
edit('public/client.js',s=>s.replace("'url(/images/interior-'+(idx+1)+'.svg)'","'url(/photos/interior-'+([11,2,14,4,13,7,13][idx])+'.jpg)'"));

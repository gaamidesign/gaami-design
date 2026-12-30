const {spawn}=require('child_process');
let next;try{next=require.resolve('next/dist/bin/next')}catch{}
const mode=process.argv[2]||'dev';
if(next){const p=spawn(process.execPath,[next,mode,...process.argv.slice(3)],{stdio:'inherit',env:process.env});p.on('exit',c=>process.exit(c??1))}
else if(mode==='dev'){console.log('Next.js dependencies unavailable. Starting the dependency-free preview.');require('./server.cjs')}
else {console.error('Next.js is required for production. Install dependencies with npm install.');process.exit(1)}

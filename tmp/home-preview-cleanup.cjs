const fs=require('fs');
let s=fs.readFileSync('server.cjs','utf8');
s=s.split(/\r?\n/).filter(line=>!line.includes('START A CONVERSATION')).join('\n');
s=s.replace('<a class="textlink" href="https://www.instagram.com/gaami_designstudio">Visit Instagram ↗</a>','<a class="socialIconLink" href="https://www.instagram.com/gaami_designstudio" target="_blank" rel="noreferrer" aria-label="Visit Gaami Design Studio on Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></a>');
fs.writeFileSync('server.cjs',s);

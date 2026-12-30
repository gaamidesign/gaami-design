const fs=require('fs');
fs.mkdirSync('public/images',{recursive:true});
const palettes=[['#d9cbb4','#b8a78c','#76624e','#eee3cf','#526764'],['#dfd9cd','#b4b2a8','#786c5b','#f2ebdd','#65716d'],['#d4c1ae','#ac9784','#70584a','#e9d8c2','#747260'],['#c4c4b9','#999c91','#65594c','#e9e5d8','#536461'],['#d8c7a7','#b49a74','#735c44','#eee1c7','#586960'],['#cfcbc1','#a5a096','#675d54','#e9e4d8','#5a6a68'],['#d6bfa4','#ad8b66','#715039','#eddbc0','#63736b'],['#c8b69c','#a58b6f','#654e3d','#e9d9c0','#465e59']];
for(let n=0;n<8;n++){
let [wall,mid,dark,cream,green]=palettes[n];
let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1100" width="1800" height="1100">';
s+='<defs><linearGradient id="w" x2=".8" y2="1"><stop stop-color="'+cream+'"/><stop offset="1" stop-color="'+mid+'"/></linearGradient><linearGradient id="f" x2=".4" y2="1"><stop stop-color="'+mid+'"/><stop offset="1" stop-color="'+cream+'"/></linearGradient><linearGradient id="glass" x2=".3" y2="1"><stop stop-color="#c6d3cf"/><stop offset=".55" stop-color="#e5e6d8"/><stop offset="1" stop-color="#a3ad95"/></linearGradient><linearGradient id="sofa" x2=".2" y2="1"><stop stop-color="'+cream+'"/><stop offset="1" stop-color="'+wall+'"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="17"/></filter><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/></filter><clipPath id="window"><path d="M0 50L527 284V689L0 932Z"/></clipPath></defs>';
let poly=(pts,c,extra='')=>'<polygon points="'+pts+'" fill="'+c+'" '+extra+'/>';
let rect=(x,y,w,h,c,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'"/>';
s+=rect(0,0,1800,1100,'url(#w)');
s+=poly('0,0 1800,0 1290,270 527,284',cream);
s+=poly('527,284 1290,270 1290,698 527,689','url(#w)');
s+=poly('1290,270 1800,0 1800,1020 1290,698',wall);
s+=poly('0,932 527,689 1290,698 1800,1020 1800,1100 0,1100','url(#f)');
for(let i=0;i<22;i++){let x=-900+i*175;s+='<path d="M'+(760+(x-760)*.31)+' 695 L'+x+' 1100" stroke="'+dark+'" opacity=".16" stroke-width="2"/>'}
for(let i=0;i<9;i++){let y=710+i*i*5.7;s+='<path d="M0 '+y+' H1800" stroke="'+dark+'" opacity=".1"/>'}
s+=poly('0,50 527,284 527,689 0,932','url(#glass)');
s+='<g clip-path="url(#window)">';
for(let i=0;i<130;i++){let x=(i*137.3)%560,y=430+(i*71.7)%270,r=12+(i*13)%38;s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+['#839078','#9ba58b','#adb69c','#718370'][i%4]+'" opacity=".52"/>'}
s+='</g>';
for(let t of [0,.23,.48,.73,1]){let x=527*t,yt=50+234*t,yb=932-243*t;s+='<path d="M'+x+' '+yt+' V'+yb+'" stroke="'+dark+'" stroke-width="12"/><path d="M'+(x+5)+' '+yt+' V'+yb+'" stroke="'+cream+'" stroke-width="2" opacity=".7"/>'}
s+='<path d="M0 50L527 284V689L0 932" fill="none" stroke="'+dark+'" stroke-width="14"/>';
s+=poly('0,0 118,0 566,273 527,284 0,50',wall);
s+=poly('1290,270 1800,0 1800,28 1305,285',mid);
for(let i=0;i<33;i++){let x=1050+i*7;s+=rect(x,281,4,410,i%2?dark:mid)}
s+=rect(563,336,394,270,dark,2)+rect(571,344,378,254,'#b7a087',1);
s+=poly('577,586 668,391 747,472 819,371 944,555 944,592',mid);
s+=poly('577,591 729,461 822,542 944,433 944,592',dark);
s+=rect(548,630,485,48,dark,2)+rect(554,634,473,35,mid,2);
s+=poly('1320,288 1770,56 1770,704 1320,663',green);
for(let i=0;i<18;i++){let x=1331+i*25;s+='<path d="M'+x+' '+(289-(x-1320)*.5)+' V'+(665+(x-1320)*.09)+'" stroke="'+dark+'" opacity=".32" stroke-width="2"/>'}
s+=poly('1332,661 1748,699 1790,746 1330,690',dark)+poly('1330,690 1790,746 1790,788 1330,717',mid);
s+=poly('155,994 534,745 1260,755 1590,1035 1375,1100 151,1100','#9a8b75','opacity=".25"');
s+=poly('183,982 555,749 1233,765 1517,1030 1320,1090 170,1090',cream);
for(let i=0;i<35;i++){let y=985+i*3;s+='<path d="M'+(190-i*.5)+' '+y+' L'+(1480+i*.8)+' '+(y+22)+'" stroke="'+mid+'" opacity=".23"/>'}
s+='<ellipse cx="770" cy="858" rx="510" ry="72" fill="'+dark+'" opacity=".38" filter="url(#blur)"/>';
s+=poly('298,743 522,645 1030,663 1111,760 861,879 313,831',mid);
s+=poly('313,831 861,879 1111,760 1111,808 864,929 314,875',dark);
s+=poly('321,820 858,863 1097,755 1097,801 861,913 321,861','url(#sofa)');
s+=poly('298,743 522,645 1030,663 1100,749 855,863 314,818','url(#sofa)');
for(let i=0;i<4;i++){let x=345+i*130;s+=poly((x)+',744 '+(x+112)+',754 '+(x+184)+',708 '+(x+72)+',695',cream,'stroke="'+mid+'" stroke-width="2"')}
s+=poly('303,739 330,712 395,725 365,758 363,821 313,812','url(#sofa)');
s+=poly('511,649 1027,667 1056,711 535,692','url(#sofa)');
for(let i=0;i<4;i++){let x=552+i*112;s+='<path d="M'+x+' '+(657+i*3)+' l91 5 16 37 -100 -4 z" fill="'+(i%2?wall:cream)+'" stroke="'+mid+'" stroke-width="2"/>'}
s+=poly('417,719 460,692 506,706 482,746',green)+poly('875,706 911,691 955,707 924,738',dark);
s+='<ellipse cx="1010" cy="966" rx="223" ry="41" fill="'+dark+'" opacity=".4" filter="url(#blur)"/>';
s+=poly('829,890 865,885 872,965 845,969',dark)+poly('1145,876 1170,870 1176,942 1154,948',dark);
s+='<ellipse cx="1000" cy="879" rx="207" ry="59" fill="'+dark+'"/><ellipse cx="1000" cy="869" rx="207" ry="56" fill="'+mid+'"/>';
s+=rect(936,832,80,8,cream,2)+rect(944,825,70,8,dark,2);
s+='<path d="M1030 841 Q1015 815 1032 797 L1047 797 Q1061 819 1048 841Z" fill="'+green+'"/>';
for(let i=0;i<9;i++){let x=1011+i*8,y=753+(i*17)%30;s+='<path d="M1040 800 Q'+x+' 775 '+x+' '+y+'" fill="none" stroke="'+green+'" stroke-width="3"/><ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="4" fill="'+green+'"/>'}
s+='<path d="M1440 770 V486" stroke="'+dark+'" stroke-width="5"/><ellipse cx="1440" cy="774" rx="33" ry="7" fill="'+dark+'"/><path d="M1395 489 L1408 449 H1472 L1485 489Z" fill="'+cream+'"/>';
s+='<rect width="1800" height="1100" filter="url(#grain)" opacity=".065" style="mix-blend-mode:multiply"/>';
s+='</svg>';fs.writeFileSync('public/images/interior-'+(n+1)+'.svg',s);
}

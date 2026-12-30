const fs=require('fs');
function scene(n){
let out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1100"><defs><linearGradient id="wall" x2=".8" y2="1"><stop stop-color="#eee1ce"/><stop offset="1" stop-color="#ad987d"/></linearGradient><linearGradient id="wood" x2=".2" y2="1"><stop stop-color="#927457"/><stop offset="1" stop-color="#513b2e"/></linearGradient><linearGradient id="soft" x2=".4" y2="1"><stop stop-color="#f0e8d8"/><stop offset="1" stop-color="#bdb19a"/></linearGradient><linearGradient id="sky" x2=".2" y2="1"><stop stop-color="#b5c7c9"/><stop offset=".7" stop-color="#e5dfc9"/><stop offset="1" stop-color="#9aa48e"/></linearGradient><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" stitchTiles="stitch"/></filter><filter id="shadow"><feGaussianBlur stdDeviation="20"/></filter></defs>';
let rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
let poly=(p,c)=>'<polygon points="'+p+'" fill="'+c+'"/>';
let line=(x,y,X,Y,c,w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'"/>';
let ellipse=(x,y,rx,ry,c,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" '+extra+'/>';
out+=rect(0,0,1800,1100,'url(#wall)');
if(n===2){
out+=rect(0,0,1800,610,'url(#sky)');
for(let i=0;i<50;i++){let x=i*41-20,y=425+(i*47)%115;out+=rect(x,y,65,200,['#89917e','#a6ad95','#798777'][i%3])}
out+=poly('0,790 1800,680 1800,1100 0,1100','url(#wood)');
out+=poly('0,314 1205,190 1520,358 340,487','#ded2bd');
out+=poly('340,487 1520,358 1520,741 340,885','url(#wall)');
out+=poly('0,314 340,487 340,885 0,790','#b4a187');
out+=poly('1205,190 1800,361 1800,707 1520,741 1520,358','#c6b69b');
for(let i=0;i<8;i++){let x=385+i*139;out+=line(x,493-(x-340)*.108,x,876-(x-340)*.12,'#514b3d',10)}
out+=poly('350,680 1515,558 1515,737 350,881','#a4a28c');
for(let i=0;i<18;i++){let x=355+i*67;out+=line(x,677-(x-350)*.105,x,880-(x-350)*.12,'#666a59',4)}
out+=poly('0,922 420,836 760,917 290,1055','#d8c8a7');
}else if(n===7){
out+=rect(0,0,1800,1100,'#c0ae94');
out+=poly('0,140 575,0 995,532 410,780','#dfcfb6');
for(let i=0;i<35;i++)out+=line(10+i*15,145-i*3,420+i*15,775-i*6,'#ac9b82',2);
out+=poly('570,120 1040,0 1510,438 1000,678','url(#wood)');
for(let i=0;i<32;i++)out+=line(585+i*14,125-i*3,1008+i*15,655-i*6,'#ad8a65',2);
out+=poly('995,680 1505,437 1800,658 1290,950','#e6ddca');
for(let i=0;i<18;i++)out+=line(1010+i*24,685-i*10,1300+i*26,940-i*11,'#c3b49b',2);
out+=poly('0,850 410,780 790,1020 280,1100','#586b61');
out+=poly('590,800 997,680 1290,950 840,1090','#d2b99b');
}else{
out+=poly('0,0 1800,0 1300,235 470,270','#e8d9bf');
out+=poly('470,270 1300,235 1300,715 470,740','url(#wall)');
out+=poly('1300,235 1800,0 1800,1060 1300,715','#b4a38b');
out+=poly('0,0 470,270 470,740 0,1020','url(#sky)');
out+=poly('0,1020 470,740 1300,715 1800,1060 1800,1100 0,1100','url(#soft)');
for(let i=0;i<15;i++){let x=-700+i*180;out+=line(800+(x-800)*.3,734,x,1100,'#9c8a72',2)}
for(let i=0;i<5;i++){let t=i/4;out+=line(470*t,270*t,470*t,1020-280*t,'#655d4e',12)}
out+=line(0,0,470,270,'#655d4e',15);
if(n===3){
out+=rect(525,332,698,335,'url(#wood)',9);
for(let i=0;i<18;i++)out+=line(539+i*39,345,539+i*39,641,'#b49a78',2);
out+=ellipse(895,900,440,80,'#67523d','opacity=".4" filter="url(#shadow)"');
out+=poly('530,620 1100,600 1440,907 716,1010','url(#wood)');
out+=poly('550,609 1090,588 1415,860 718,953','url(#soft)');
out+=poly('602,663 1125,642 1195,710 667,747','#e5dbca');
out+=poly('660,748 1198,708 1385,851 720,936','#a79c87');
for(let i=0;i<3;i++)out+=poly((580+i*157)+',611 '+(720+i*157)+',604 '+(755+i*157)+',649 '+(608+i*157)+',660','#f1e6d2');
}else if(n===5){
out+=rect(490,295,800,280,'url(#wood)');
for(let i=0;i<8;i++){out+=rect(495+i*99,300,95,268,'#a58b6b');out+=line(500+i*99,306,500+i*99,560,'#746047',2)}
out+=rect(490,575,800,105,'#d3c5ad');out+=rect(490,680,800,58,'url(#wood)');
out+=poly('620,735 1100,696 1460,858 864,958','#e2d6bd');
out+=poly('864,958 1460,858 1460,1000 864,1100','#8d7155');
out+=poly('620,735 864,958 864,1100 620,872','#ac9070');
out+=ellipse(1040,793,75,19,'#746a58');
}else if(n===4){
out+=rect(510,315,740,365,'#536562');for(let i=0;i<12;i++)out+=line(520+i*64,318,520+i*64,676,'#83918a',4);
out+=poly('460,735 1080,712 1480,863 724,930','#9c7d5b');
out+=poly('724,930 1480,863 1480,884 724,954','#6d503a');
for(let i=0;i<4;i++){let x=565+i*185;out+=rect(x,641,100,98,'#6d7468',16);out+=rect(x+15,697,75,20,'#899184',6)}
out+=line(760,940,760,1080,'#65533f',14)+line(1410,875,1410,1000,'#65533f',14);
}else if(n===6){
out+=rect(530,315,710,385,'url(#wood)');for(let i=0;i<4;i++){out+=rect(545,330+i*91,680,74,'#b09b7b');for(let j=0;j<7;j++){let x=570+j*88;out+=rect(x,348+i*91,20+(j*7)%25,49,['#e0d1b3','#6a7667','#a58260'][j%3],4)}}
out+=ellipse(920,923,380,66,'#65543f','opacity=".3" filter="url(#shadow)"');out+=ellipse(920,873,325,85,'#987955');
}else{
out+=rect(530,329,400,260,'#74624d');out+=rect(538,337,384,244,'#b7a087');out+=poly('540,570 663,387 776,491 827,390 918,556 918,578','#8e7c67');
for(let i=0;i<30;i++)out+=rect(1038+i*8,255,4,445,'#7e674e');
out+=ellipse(780,878,420,80,'#66533d','opacity=".35" filter="url(#shadow)"');
out+=poly('280,746 510,642 1050,659 1120,763 850,885 300,831','url(#soft)');
out+=poly('300,831 850,885 1120,763 1120,817 850,939 300,880','#87745b');
out+=poly('300,805 850,856 1110,754 1110,800 850,909 300,860','url(#soft)');
for(let i=0;i<4;i++){let x=510+i*131;out+=poly(x+',650 '+(x+106)+',654 '+(x+128)+',705 '+(x+18)+',700','url(#soft)')}
out+=ellipse(1020,920,230,62,'#6b533b');out+=ellipse(1020,903,230,60,'#a78963');out+=rect(945,857,75,12,'#ddd0b6',2);
}
}
out+=rect(0,0,1800,1100,'none');out+='<rect width="1800" height="1100" filter="url(#noise)" opacity=".055" style="mix-blend-mode:multiply"/></svg>';
return out;
}
for(let n=2;n<=7;n++)fs.writeFileSync('public/images/interior-'+n+'.svg',scene(n));

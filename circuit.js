// Orthographic assembly view. Each numbered a–e strip is one connected node.
function circuit(soil,step=99){
 const s=soil, Y=s?97:124, X=i=>510+(i-1)*20, H=(i,r)=>[X(i),Y+20*r], n=s?7:10
 let g='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500" role="img" aria-label="Arduino Uno and mini breadboard. Use Build for the full wiring list."><defs>'
 const gradient=(k,f,t)=>'<linearGradient id="'+k+'"><stop stop-color="'+f+'"/><stop offset=".48" stop-color="'+t+'"/><stop offset="1" stop-color="'+f+'"/></linearGradient>'
 g+=gradient("metal","#83929e","#f8fbff")+gradient("chip","#111b25","#374150")+gradient("case","#b1bfcb","#ebeff3")+gradient("tan","#b0804e","#ffe8b3")
 g+='<filter id="depth" x="-35%" y="-40%" width="170%" height="200%"><feDropShadow dx="1" dy="6" stdDeviation="5" flood-color="#1e3453" flood-opacity=".24"/></filter><radialGradient id="halo"><stop stop-color="#fff"/><stop offset=".32" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>'
 const rect=(x,y,w,h,c,r=0)=>g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const dot=(x,y,r,c)=>g+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const label=(x,y,t,size=12,c="#fff",bold=600)=>g+='<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+size+'" text-anchor="middle" font-weight="'+bold+'" fill="'+c+'">'+t+'</text>'
 const line=(d,c,w)=>g+='<path d="M'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
 const layer=(i,fn)=>{if(Array.isArray(step)?step[i-1]:step>=i){g+='<g class="part'+i+'">';fn();g+='</g>'}}
 const wire=(a,d,b,c)=>{let path=a+' '+d+' L'+b;line(path,'#14203236',12);line(path,'#152235',8);line(path,c,6);line(path,'#ffffff55',1.5);g+='<path class="pulse" d="M'+path+'" stroke="white" stroke-linecap="round" fill="none" stroke-width="4" stroke-dasharray="3 22"/>';for(let [x,y] of [a,b]){rect(x-5,y-6,10,13,'url(#chip)',2);dot(x,y,3,c)}}
 const hole=(x,y)=>{rect(x-5,y-5,10,10,"#bdc8d3",2);rect(x-3.5,y-3,7,7,"#465061",1)}
 const socket=(x,y,n,down)=>{rect(x-9,y-10,18,20,'#12202c',1);rect(x-5,y-6,10,11,'#484f54',1);rect(x-3,y-3,6,6,'#060b10');let cy=y+(down?-24:24)
 g+='<g transform="rotate(-90 '+x+' '+cy+')">'
 label(x,cy+3,n,n.length>2?8:11);g+='</g>'}
 const screw=(x,y)=>{dot(x,y,9,"#c1d9d6");dot(x,y,6,"#2d5363");dot(x,y+1,4,"#c6d3da")}
 g+='<g filter="url(#depth)">'
 rect(65,112,353,278,'#075470',12);rect(65,108,353,276,'#0281a1',12)
 rect(479,Y-34,387,285,'#b9c5cf',12);rect(479,Y-39,387,284,'#fff',12)
 g+='</g>'
 for(let i=0;i<12;i++){let x=155+i*19;line(x+',135 v'+(21+i*2)+' l26,26 v45','#2095ad',1.3);line(x+',362 v-17 l22,-22 v-13','#2195ad',1.4)}
 ;[[80,121],[403,173],[402,333],[83,371]].forEach(a=>screw(...a))
 ;['SCL','SDA','AREF','GND','13','12','11','10','9','8'].forEach((v,i)=>socket(143+i*15,126,v,false))
 ;[7,6,5,4,3,2,1,0].forEach((v,i)=>socket(299+i*15,126,''+v,false))
 ;['','IO','RST','3V3','5V','GND','GND','VIN'].forEach((v,i)=>socket(177+i*15,366,v,true))
 ;[0,1,2,3,4,5].forEach(i=>socket(317+i*15,366,'A'+i,true))
 label(299,175,'DIGITAL',10);label(229,326,'POWER',10);label(354,326,'ANALOG IN',10)
 rect(78,137,34,27,'url(#metal)',3);dot(95,150,10,'#a43731');dot(95,149,8,'#f76552')
 rect(31,190,101,76,'#596b7c',5);rect(29,187,102,74,'url(#case)',4);rect(32,190,90,68,'url(#metal)',2)
 for(let y of [200,239])rect(46,y,17,10,'#667483',2)
 rect(52,300,81,55,'url(#chip)',4);rect(52,299,15,56,'#17212c',2)
 for(let y of [299,328]){dot(154,y,13,'#233548');dot(154,y-2,11,'url(#metal)');line('148,'+(y-2)+'h12','#758390',1)}
 for(let i=0;i<14;i++)for(let y of [260,303])rect(199+i*13,y,6,14,'url(#metal)',1)
 rect(191,267,191,44,'#0c141c',3);rect(195,269,184,38,'url(#chip)',3);dot(204,279,3,'#72818b');label(288,293,'ATMEGA328P',12,'#afbbc0')
 rect(149,194,38,39,'url(#chip)',2)
 for(let i=0;i<6;i++)for(let y of [189,232])rect(151+i*6,y,4,6,'url(#metal)')
 for(let i=0;i<5;i++){rect(142+i*13,247,8,12,'url(#metal)');rect(142+i*13,250,8,6,'#ab814f')}
 for(let i=0;i<6;i++){let x=389+i%2*11,y=204+Math.floor(i/2)*11;rect(x-5,y-5,11,11,'#132531');rect(x-2,y-2,5,5,'#ffd17e')}
 label(284,211,'ARDUINO',28);label(284,241,'UNO',25)
 rect(208,171,11,7,'#e9bd69',2);label(201,178,'L',9)
 if(!s)g+='<rect class="lamp" x="208" y="171" width="11" height="7" fill="#fffc8c"/>'
 rect(361,190,11,8,(step===99 || (Array.isArray(step) && step.every(Boolean)))?'#c0ff88':'#809490',2);label(367,185,'ON',9)
 rect(481,Y+92,382,25,'#d2dce6',2);rect(481,Y+96,382,20,'#e8eff4')
 for(let i=1;i<=17;i++){
 for(let y of [Y-15,Y+230])label(X(i),y,i,12,'#47617b')
 for(let r=0;r<10;r++)hole(X(i),Y+20*r+(r>=5?30:0))}
 for(let r=0;r<10;r++)for(let x of [490,855])label(x,Y+20*r+(r>=5?30:0)+4,'abcdefghij'[r],13,'#52677a')
 const resistor=i=>{
 let x=X(i)-80,y=Y+60
 line(x+','+y+'h80','#627386',5);line(x+','+y+'h80','#d9dee0',2)
 g+='<g transform="translate('+(x+40)+','+y+') rotate(90)">'
 rect(-9,-26,18,52,'url(#tan)',7)
 ;['#ba1915','#ba1915','#753913','#b98a18'].forEach((c,k)=>rect(-9,[-18,-10,-2,14][k],18,4,c))
 g+='</g>'}
 const led=(i,cls,color,shade)=>{
 let x=X(i)+20,y=Y+20
 for(let t of [-1,1]){line((x+t*20)+','+y+'l'+(-t*12)+',-24v-13','#6c7883',5);line((x+t*20)+','+y+'l'+(-t*12)+',-24v-13','#edf6ff',2);label(x+t*30,y-4,t===1?'−':'+',12,'#293751')}
 g+='<g transform="translate('+x+','+(y-44)+')" color="'+color+'">'
 rect(-18,-24,36,50,shade,18);rect(-18,0,36,24,shade);rect(-22,16,44,10,shade,5)
 g+='<g class="'+cls+'"><radialGradient id="glow'+cls+'"><stop stop-color="#fff"/><stop offset=".32" stop-color="'+color+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient><circle r="56" fill="url(#glow'+cls+')"/><rect x="-18" y="-24" width="36" height="48" rx="17" fill="'+color+'"/><circle r="13" fill="#ffffdd"/></g>'
 rect(-12,-15,6,23,'#ffffff96',3);rect(-19,18,38,3,'#ffffff80',1);g+='</g>'}
 layer(1,()=>led(n,s?'red':'lamp',s?'#ff392f':'#ffdf28',s?'#c52721':'#e08b08'))
 layer(2,()=>resistor(n))
 layer(3,()=>wire([s?278:203,126],'V'+(Y-56)+' Q'+(s?278:203)+','+(Y-76)+' '+(s?298:223)+','+(Y-76)+' H'+(X(n-4)-20)+' q20,0 20,20',H(n-4,0),s?'#e94142':'#ffae00'))
 layer(4,()=>wire([252,366],'V405 Q252,420 267,420 H432 Q451,420 451,401 V'+(Y+110)+' q0,-18 18,-18 H'+(X(n+2)-9)+' q9,0 9,-9',H(n+2,4),'#283647'))
 if(s){
 layer(5,()=>led(14,'green','#38ff85','#169d62'))
 layer(6,()=>resistor(14))
 layer(7,()=>wire([263,126],'V24 Q263,7 279,7 H674 Q690,7 690,24',H(10,0),'#1fb078'))
 layer(8,()=>wire(H(9,3),'v-12 q0,-5 5,-5 h130 q5,0 5,5',H(16,3),'#253347'))
 if(Array.isArray(step)&&!step[8]&&step.slice(0,8).every(Boolean)){
  rect(518,379,164,105,'#b3cbe4',6);rect(729,388,51,58,'#a5b1bf',4)
  for(let y of [390,425])rect(773,y,104,19,'#cfd4dc',5)
  label(586,435,'Module',16,'#234463')
 }
 layer(9,()=>{
 rect(518,379,164,105,'#125caa',6);rect(577,394,44,30,'#152334',2);dot(641,447,21,'#54a7d4');dot(641,447,14,'url(#metal)');line('632,447h18','#243242',4);line('641,438v18','#243242',4)
 ;['VCC','GND','DO','AO'].forEach((t,i)=>{rect(511,386+i*24,19,9,'url(#metal)');label(550,395+i*24,t,12)})
 rect(662,394,18,42,'#182739');wire([670,404],'h38',[735,404],'#ec4347');wire([670,426],'h38',[735,426],'#344455')
 rect(729,388,51,58,'#273744',4)
 for(let y of [390,425]){rect(773,y,104,19,'url(#metal)',5);for(let j=0;j<9;j++)rect(785+10*j,y+3,4,13,'#b3a061')}
 label(798,469,'Probe',14,'#273744')})
 layer(10,()=>wire([237,366],'V422 Q237,440 255,440 H462 Q478,440 478,424 V407 Q478,390 495,390',[519,390],'#ef4141'))
 layer(11,()=>wire([267,366],'V402 Q267,410 279,410 H423 Q440,410 440,396 V387 Q440,372 456,372 H479 Q496,372 496,389 V406 Q496,414 504,414',[519,414],'#27313f'))
 layer(12,()=>wire([317,366],'V447 Q317,462 332,462',[519,462],'#a366ed'))
 }
 if((step===99 || (Array.isArray(step) && step.every(Boolean)))){rect(0,213,33,24,'#25374c',2);rect(12,207,17,36,'#192536',3)}
 return g+'</svg>'
}


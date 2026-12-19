const P=(name,x,y)=>({name,x,y})
const pin=(name,x)=>P(name,x,126),power=(name,x)=>P(name,x,366)
export function parts(soil){
 const y=soil?97:124
 const hole=(a,n)=>P(a+n,510+(n-1)*20,y+'abcde'.indexOf(a)*20)
 const led=(color,n)=>[color+' LED',hole('b',n),hole('b',n+2),'Place the long leg first. The short leg goes toward ground.']
 const resistor=n=>['220 Ω resistor',hole('d',n-4),hole('d',n),'A resistor limits current to protect the LED.']
 const out=(n,h)=>['Signal wire',pin('D'+n,203+(13-n)*15),hole('a',h),'This wire carries the Arduino output to the resistor.']
 const ground=n=>['Ground wire',hole('e',n),power('GND',252),'Complete the path back to the Uno.']
 return soil?[led('Red',7),resistor(7),out(8,3),ground(9),led('Green',14),resistor(14),out(9,10),
 ['Shared ground',hole('d',16),hole('d',9),'Join the two short legs through the breadboard.'],
 ['Probe leads',P('Module',670,414),P('Fork',735,414),'Attach both probe leads. Keep the module dry.'],
 ['Power wire',power('5V',237),P('VCC',519,390),'This module uses the 5V supply.'],
 ['Module ground',power('GND',267),P('GND',519,414),'Use the second ground pin on the Uno.'],
 ['Sensor wire',P('AO',519,462),power('A0',317),'AO is the analog output. A0 reads its voltage. Leave DO free.']
 ]:[led('Amber',10),resistor(10),out(13,6),ground(12)]
}
export function workbench({soil,links,html,icons,close,change,beep,build}){
 const list=parts(soil),container=document.getElementById('contents')
 let focus=-1,first=false,touch=null,undo=[],zoom=false,activeBuild=build
 if(build&&links.every(Boolean))links.fill(false)
 change()
 function draw(){
  const done=links.filter(Boolean).length
  focus=links.findIndex(a=>!a)
  const todo=list[focus]
  let svg=circuit(soil,links)
  const points=todo?todo.slice(1,3):[]
  svg=svg.replace('<svg ','<svg id="assembly" ').replace('</svg>','<g id="targets">'+points.map((pt,i)=>{
   const {x,y,name}=pt,up=y>420||y>170&&y<300||y===126||y===366||y===414
   const offset=(i?1:-1)*(Math.abs(points[0].x-points[1].x)<90?40:0),cx=x+offset,cy=y+(up?-52:51)
   return '<g class="socket '+((first?1:0)===i?'wanted':'')+'" data-point="'+i+'" style="cursor:pointer"><path d="M'+x+','+y+' L'+cx+','+cy+'" stroke="#245bea" stroke-width="2" stroke-dasharray="4 4"/><circle cx="'+x+'" cy="'+y+'" r="16" fill="#fff" stroke="#245bea" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="#245bea"/><rect x="'+(cx-41)+'" y="'+(cy-17)+'" width="82" height="34" rx="12" fill="#102748"/><text x="'+cx+'" y="'+(cy+7)+'" text-anchor="middle" font-weight="bold" font-size="20" fill="white">'+name+'</text></g>'
  }).join('')+'<path id="lead" stroke="#2a57de" stroke-width="7" stroke-linecap="round" stroke-dasharray="8 10" fill="none" pointer-events="none"/></g></svg>')
  container.innerHTML='<div class="wb"><div><div class="wtop"><b>'+done+' / '+list.length+' parts connected</b><button id="bzoom">'+icons('zoom')+(zoom?'Fit':'Enlarge')+'</button></div><div id="work" class="'+(zoom?'magnify':'')+'">'+svg+'</div><div class="wfoot"><button id="clear">'+icons('reset')+'Start over</button><button id="undo" '+(undo.length?'':'disabled')+'>Undo</button><button id="test" class="primary">'+(todo?'Test circuit':'Run circuit')+'</button></div></div><div id="instructions">'+(todo?'<h3>'+todo[0]+'</h3><p>'+todo[3]+'</p><p class="prompt">Tap the two blue markers in order, or drag between them.</p><div class="pair"><button id="from">1. '+todo[1].name+'</button>'+icons('arrow')+'<button id="to">2. '+todo[2].name+'</button></div>':'<h3>All connected!</h3><p>Run the circuit to see what you made, or remove a part below to test the circuit.</p>')+'<div id="feedback" role="status"></div><div id="connections">'+list.map(([name,a,b],i)=>'<button class="connection" data-index="'+i+'" '+(links[i]?'':'disabled')+'><span>'+name+'<small>'+a.name+' to '+b.name+'</small></span>'+(links[i]?icons('remove'):icons('plus'))+'</button>').join('')+'</div></div></div>'
  const $=id=>document.getElementById(id),area=$('assembly'),feedback=$('feedback')
  function msg(t){feedback.textContent=t}
  function put(i,yes){
   undo.push([i,links[i]]);links[i]=yes;first=false;change();draw()
   if(yes)beep(links.every(Boolean)?1040:780)
  }
  $('clear').onclick=()=>{undo=[];links.fill(false);first=false;change();draw()}
  $('bzoom').onclick=()=>{zoom=!zoom;draw()}
  $('undo').onclick=()=>{if(undo.length){const [i,b]=undo.pop();links[i]=b;first=false;change();draw()}}
  $('test').onclick=()=>{if(!todo){links.fill(true);change()}close()}
  container.querySelectorAll('.connection').forEach(b=>b.onclick=()=>put(+b.dataset.index,false))
  if(!todo)return
  function choose(i){
   if(i===0){first=true;$('from').classList.add('ok');msg('Now connect to '+todo[2].name+'.');beep(510);area.querySelectorAll('.socket').forEach((el,k)=>el.classList.toggle('wanted',k===1))}
   else if(i===1&&first)put(focus,true)
   else {beep(180);msg('Try '+todo[first?2:1].name+' first. Follow the blue ring.')}
  }
  $('from').onclick=()=>choose(0);$('to').onclick=()=>choose(1)
  function pos(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(area.getScreenCTM().inverse())}
  function hit(e){
   let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-point]')
   if(el)return +el.dataset.point
   const pt=pos(e)
   return points.findIndex(p=>Math.hypot(pt.x-p.x,pt.y-p.y)<22)
  }
  area.onpointerdown=e=>{
   const k=hit(e)
   if(k===0){touch=pos(e);area.setPointerCapture(e.pointerId);choose(0)}
   else choose(k)
  }
  area.onpointermove=e=>{
   if(!touch)return
   const q=pos(e)
   $('lead').setAttribute('d','M'+points[0].x+','+points[0].y+' L'+q.x+','+q.y)
  }
  area.onpointerup=e=>{
   if(!touch)return
   const k=hit(e);touch=null;$('lead').setAttribute('d','')
   if(k===1)choose(1)
   else if(k===-1)msg('Find '+todo[2].name+' to finish the connection.')
  }
  area.onpointercancel=()=>{touch=null;$('lead').setAttribute('d','')}
  if(zoom)$('work').scrollLeft=points[0].x-175
 }
 draw()
}

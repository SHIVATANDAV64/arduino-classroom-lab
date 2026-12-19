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
export function workbench({soil,links,icons,close,change,beep,build}){
 const $=id=>document.getElementById(id),container=$('contents'),list=parts(soil)
 const phone=matchMedia('(max-width:880px)')
 const undo=[]
 let first=false,zoom=false,overview=false
 if(build&&links.every(Boolean))links.fill(false)
 change()

 function draw(reward=false){
  const focus=links.findIndex(a=>!a),todo=list[focus],done=links.filter(Boolean).length
  const points=todo?todo.slice(1,3):[]
  const small=phone.matches,guided=small&&todo&&!overview
  const savedFocus=container.contains(document.activeElement)?document.activeElement.id:''
  const expanded=container.querySelector('details')?.open??!small
  const targets=points.map(({x,y,name},i)=>{
   const up=y>420||y>170&&y<300||y===126||y===366||y===414
   const offset=(i?1:-1)*(Math.abs(points[0].x-points[1].x)<90?40:0)
   const cx=x+offset,cy=y+(up?-58:58)
   return `<g class="socket" data-point="${i}">
    <path d="M${x},${y} L${cx},${cy}" stroke="#245bea" stroke-width="3" stroke-dasharray="4 4"/>
    <circle cx="${x}" cy="${y}" r="16" fill="white" stroke="#245bea" stroke-width="3"/>
    <circle cx="${x}" cy="${y}" r="8" fill="#245bea"/>
    <rect x="${cx-44}" y="${cy-20}" width="88" height="40" rx="13" fill="#102748"/>
    <text x="${cx}" y="${cy+7}" text-anchor="middle" font-weight="bold" font-size="20" fill="white">${name}</text>
   </g>`
  }).join('')
  const svg=circuit(soil,links).replaceAll('id="','id="wb-').replaceAll('url(#','url(#wb-').replace('<svg ','<svg id="assembly" ')
   .replace('</svg>',`<g id="targets">${targets}<path id="lead" stroke="#2a57de" stroke-width="7" stroke-linecap="round" stroke-dasharray="8 10" fill="none" pointer-events="none"/></g></svg>`)
  const rows=list.map(([name,a,b],i)=>`
   <button class="connection" data-index="${i}" ${links[i]?'':'disabled'}>
    <span>${name}<small>${a.name} to ${b.name}</small></span>${icons(links[i]?'remove':'plus')}
   </button>`).join('')
  container.innerHTML=`<div class="wb">
   <div class="board">
    <div class="wtop">
     <div class="score ${reward?'earned':''}"><b>${icons('star')} ${done} of ${list.length} connected</b>
      <div aria-hidden="true">${links.map(v=>`<i class="${v?'lit':''}"></i>`).join('')}</div>
     </div>
     <button id="bzoom" ${small&&!todo?'hidden':''}>${icons('zoom')}${small?(overview?'Find pin':'See all'):(zoom?'Fit':'Enlarge')}</button>
    </div>
    <div id="work" class="${zoom&&!small?'magnify':''}">${svg}</div>
    <div class="wfoot">
     <button id="clear">${icons('reset')}Reset</button>
     <button id="undo" ${undo.length||first?'':'disabled'}>Undo</button>
     <button id="test" class="primary">${todo?'Test circuit':'Run circuit'}</button>
    </div>
   </div>
   <div id="instructions">
    <div class="guide">${todo?`
     <h3>${todo[0]}</h3><p>${todo[3]}</p>
     <div class="pair">
      <button id="from"><span>1</span>${todo[1].name}</button>${icons('arrow')}
      <button id="to"><span>2</span>${todo[2].name}</button>
     </div>`:`
     <h3 class="success">${icons('star')} All connected!</h3>
     <p>Run your circuit to see what you made.</p>`}
     <div id="feedback" role="status" ${todo?'':'hidden'}></div>
    </div>
    <details ${expanded?'open':''}><summary>Parts list</summary><div id="connections">${rows}</div></details>
   </div>
  </div>`
  const area=$('assembly'),feedback=$('feedback')
  function msg(t){feedback.textContent=t}
  function update(){
   const index=first?1:0,p=points[index]
   area.querySelectorAll('.socket').forEach((el,i)=>el.classList.toggle('wanted',i===index))
   $('from').classList.toggle('ok',first)
   $('from').querySelector('span').textContent=first?'✓':'1'
   $(first?'from':'to').classList.remove('next')
   $(first?'to':'from').classList.add('next')
   $('undo').disabled=!first&&!undo.length
   if(guided){
    // Keep nearby sockets together. Follow the active end for longer wires.
    const nearby=Math.abs(points[0].x-points[1].x)<180&&Math.abs(points[0].y-points[1].y)<60
    const mid=axis=>nearby?(points[0][axis]+points[1][axis])/2:p[axis]
    area.setAttribute('viewBox',`${mid('x')-158} ${mid('y')-97} 316 194`)
   }
   const board=p.x<480?'Uno':p.y<330?'breadboard':p.x>710?'probe':'sensor'
   msg(`${reward&&!first?'Nice! ':''}Tap ${p.name} on the ${board} or its button.`)
  }
  function refresh(){
   first=false
   change()
   draw()
  }
  function put(i,yes){
   undo.push(links.slice())
   links[i]=yes
   first=false
   change()
   draw(yes)
   if(yes)beep(links.every(Boolean)?1040:780)
  }
  $('clear').onclick=()=>{undo.push(links.slice());links.fill(false);refresh()}
  $('bzoom').onclick=()=>{if(small)overview=!overview;else zoom=!zoom;draw()}
  $('undo').onclick=()=>{
   if(first){first=false;update()}
   else if(undo.length){Object.assign(links,undo.pop());refresh()}
  }
  $('test').onclick=()=>{if(!todo){links.fill(true);change()}close()}
  container.querySelectorAll('.connection').forEach(b=>b.onclick=()=>put(+b.dataset.index,false))
  if(savedFocus)$(savedFocus==='to'?(todo?'from':'test'):savedFocus)?.focus({preventScroll:true})
  if(!todo)return
  update()
  function choose(i,drag=false){
   if(i===0){
    first=true
    if(!drag)update()
    beep(510)
   }else if(i===1&&first)put(focus,true)
   else {beep(180);msg('Try '+todo[first?2:1].name+' first. Follow the gold ring.')}
  }
  $('from').onclick=()=>{choose(0);$('to').focus({preventScroll:true})}
  $('to').onclick=()=>choose(1)
  function pos(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(area.getScreenCTM().inverse())}
  function hit(e){
   const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-point]')
   if(el)return +el.dataset.point
   const pt=pos(e),scale=area.getScreenCTM().a
   const d=points.map(p=>Math.hypot(pt.x-p.x,pt.y-p.y)*scale)
   const nearest=Math.min(...d)
   return nearest<=26?d.indexOf(nearest):-1
  }
  let touch=null
  area.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   const k=hit(e)
   if(k===0){
    touch=e.pointerId
    area.setPointerCapture(touch)
    choose(0,true)
   }else choose(k)
  }
  area.onpointermove=e=>{
   if(touch!==e.pointerId)return
   const q=pos(e)
   $('lead').setAttribute('d','M'+points[0].x+','+points[0].y+' L'+q.x+','+q.y)
  }
  area.onpointerup=e=>{
   if(touch!==e.pointerId)return
   const k=hit(e)
   touch=null
   $('lead').setAttribute('d','')
   if(k===1)choose(1)
   else update()
  }
  area.onpointercancel=()=>{touch=null;$('lead').setAttribute('d','');update()}
  if(zoom&&!small)$('work').scrollLeft=points[0].x-175
 }
 const resize=()=>draw()
 phone.addEventListener('change',resize)
 container.closest('dialog').addEventListener('close',()=>phone.removeEventListener('change',resize),{once:true})
 draw()
}

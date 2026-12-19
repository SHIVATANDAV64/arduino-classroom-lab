import {parts} from './workbench.js'
const $=id=>document.getElementById(id)
export function showWiring({soil,pop,icon,assemble}){
 const list=parts(soil)
 const isHole=/^[abcde]\d+$/
 function terminal(p,i,k){
  const led=list[i][0].endsWith('LED')
  const unit=led?(k?'Short leg −':'Long leg +'):isHole.test(p.name)?'Breadboard':i===8?(k?'Two pins':'Probe pins'):(i===9&&k||i===10&&k||i===11&&!k)?'Module':'Uno'
  return '<b>'+p.name+'</b><small>'+unit+'</small>'
 }
 const svg=circuit(soil,99).replaceAll('id="','id="map-').replaceAll('url(#','url(#map-')
 pop('Connections',`<div class="wireIntro">
   <b>${soil?'Soil moisture sensor':'Lighthouse'} • Arduino Uno R3</b>
   <p>Unplug USB before wiring. Holes a–e with the same number connect inside the breadboard. Tap any row to trace it.</p>
  </div>
  <div class="wireGrid"><div class="wireIllustration">
    <div id="traceBoard">${svg}</div>
    <div class="rowHint" role="status"></div>
  </div><div class="wireTable">
    <table aria-label="All connections"><thead><tr><th>Part</th><th>From</th><th>To</th></tr></thead>
    <tbody>${list.map(([name,a,b],i)=>`<tr data-row="${i}"><td><button aria-pressed="false"><span>${i+1}</span>${name}</button></td><td>${terminal(a,i,0)}</td><td>${terminal(b,i,1)}</td></tr>`).join('')}</tbody></table>
    <p class="wNote">${soil?'Connect both leads on the fork. The module must support 5 V. Leave DO free. AO uses the letter O, while A0 uses zero. Lowercase d9 is a breadboard hole. Uppercase D9 is an Uno pin.':'No push button is needed. Pin 13 drives the amber LED through the resistor.'} Check the wiring with a teacher before connecting USB.</p>
   </div></div><div class="wActions"><button id="printWires">${icon('book')} Print</button><button class="primary" id="openBuild">${icon('wrench')} Build circuit</button></div>`,'wiring')
 const diagram=$('traceBoard'),rows=[...document.querySelectorAll('[data-row]')]
 let chosen=-1
 function select(i){
  chosen=chosen===i?-1:i
  rows.forEach((row,j)=>{
   row.classList.toggle('selected',j===chosen)
   row.querySelector('button').setAttribute('aria-pressed',j===chosen)
   diagram.querySelector('.part'+(j+1)).style.opacity=chosen<0||j===chosen||j===8&&chosen>8?'1':'.18'
  })
  diagram.querySelector('.spots')?.remove()
  if(chosen>=0){
   const [name,a,b,why]=list[chosen]
   diagram.querySelector('svg').insertAdjacentHTML('beforeend','<g class="spots">'+[a,b].map(pt=>'<circle cx="'+pt.x+'" cy="'+pt.y+'" r="16" fill="none" stroke="#fff" stroke-width="10"/><circle cx="'+pt.x+'" cy="'+pt.y+'" r="16" fill="none" stroke="#2057f4" stroke-width="6"/>').join('')+'</g>')
   document.querySelector('.rowHint').textContent=a.name+' → '+b.name+'    '+why
  }else document.querySelector('.rowHint').textContent='All '+list.length+' connections shown'
 }
 rows.forEach((el,j)=>el.onclick=()=>select(j))
 select(-1)
 $('printWires').onclick=()=>{select(-1);window.print()}
 $('openBuild').onclick=()=>assemble(true)
}

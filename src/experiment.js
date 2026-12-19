// A preview clock for edited flash and delay values. The original program
// continues to run on the AVR emulator when preview mode is off.
export class SequenceClock {
 constructor(groups){
  this.groups=groups
  this.length=0;this.offsets=[];this.pulses=[]
  groups.forEach((group,j)=>{
   this.offsets.push(this.length)
   for(const {on,off} of group){
    this.pulses.push({start:this.length,stop:this.length+on,group:j})
    this.length+=on+off
   }
  })
  this.reset()
 }
 reset(t=0){this.time=0;this.advance(t)}
 advance(dt){
  this.time=(this.time+dt)%this.length
  const pulse=this.pulses.findLast(p=>p.start<=this.time)
  this.pin=this.time<pulse.stop
  this.group=pulse.group
 }
}
export function reading(position,settings){
 const raw=850-position*6
 let score=position,low=35,high=65
 if(settings){
  const {dry,wet}=settings
  low=settings.low;high=settings.high
  score=Math.max(0,Math.min(100,Math.trunc((raw-dry)*100/(wet-dry))))
 }
 const label=score<low?'Too dry':score>high?'Too wet':'Balanced'
 return {raw,score,low,high,label,pins:label==='Balanced'?2:1,line:'A0='+raw+'  Score='+score+'  '+label}
}
const cups=['Dry','Damp','Wet']
function cup(i){
 const color=['#d9944b','#895635','#503329'][i]
 return `<svg aria-hidden="true" viewBox="0 0 48 44" fill="none">
  <path d="M6 12h36l-5 26q-12 6-26 0Z" fill="${['#fed37d','#8fe5ae','#89c8fe'][i]}"/>
  <path d="M11 17h26l-3 19q-10 4-20 0Z" fill="${color}" opacity=".88"/>
  <path d="M7 12h34l-4 26q-12 6-26 0Z" stroke="#324965" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M14 22l1.5 9" stroke="white" stroke-width="2.8" stroke-linecap="round" opacity=".65"/>
  <ellipse cx="24" cy="13" rx="19" ry="6.2" fill="${color}" stroke="#324965" stroke-width="2.2"/>
  <circle cx="16" cy="12" r="2.4" fill="#ffdb96"/><circle cx="29" cy="14" r="1.5" fill="#ffdf9f"/>
  ${i?'<path d="M33 1Q24 10 33 13Q42 10 33 1Z" fill="#35b9ff" stroke="#1c5991" stroke-width="1.2"/>':'<path d="M23 7l-3 5 5 1-3 5" stroke="#753f22" stroke-width="2"/>'}
  ${i===2?'<path d="M21 1Q14 10 21 10Q28 10 21 1Z" fill="#67d1ff" stroke="#1c5991" stroke-width="1.2"/>':''}
 </svg>`
}
export function tray(icon){
 return `<div class="samples">${cups.map((name,i)=>`<button data-cup="${i}" aria-label="Test ${name.toLowerCase()} soil">${cup(i)}<span>${name}<small>${[15,50,85][i]} units</small></span></button>`).join('')}</div>
  <div class="waterhead"><b>Moisture</b><output id="score"></output><button id="record">Results</button></div>
  <div class="waterline"><button id="dry">${icon('sun')}Dry out</button><div class="slider"><input type="range" id="water" aria-label="Moisture control" min="0" max="100"><div><small>Dry</small><small>Balanced</small><small>Wet</small></div></div><button class="primary" id="wet">${icon('drop')}Water</button></div>`
}
export function notebook(pop,history,settings,test){
 const {low,high}=reading(50,settings)
 pop('Soil notebook',`<p>Compare the readings. Why can two very different samples both turn the light red?</p>
 <table class="results"><thead><tr><th>Sample</th><th>A0</th><th>Score</th><th>LED</th></tr></thead><tbody>
 ${history.map(({sample,raw,score,pins})=>`<tr><td>${sample}</td><td>${raw}</td><td>${score}</td><td><span class="swatch ${pins===2?'go':''}"></span>${pins===2?'Green':'Red'}</td></tr>`).join('')}
 </tbody></table>
 ${history.length?'':'<p>Connect the sensor and both LEDs before testing a sample.</p>'}
 <p>Green means a score from ${low} to ${high}. Red means the soil is outside that range. A0 is the raw reading. The score uses the calibration in the sketch.</p>
 <button class="primary" id="compare">Try another sample</button>`,'records')
 document.getElementById('compare').onclick=()=>{document.getElementById('modal').close();test()}
}

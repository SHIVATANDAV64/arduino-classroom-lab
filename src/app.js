import {explore} from './explore.js'
import {signalCode} from './engine.js'
import {startLesson} from './learn.js'
import {createWorld} from './world.js'
import {Beacon,sketches} from './engine.js'
import {parts,workbench} from './workbench.js'
import workerText from './worker.bundle'
const $=id=>document.getElementById(id)
const paths={
moon:'M21 14A9 9 0 0 1 10 3a9.1 9.1 0 1 0 11 11Z',
scope:'M3 10V5q0-2 2-2h5m4 0h5q2 0 2 2v5m0 4v5q0 2-2 2h-5M3 14v5q0 2 2 2h5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 8l-2.7 5.3L8 16l2.7-5.3z',
beacon:'M7 21 9 9h6l2 12M5 21h14M7 9h10M9 9V5h6v4M8 5l4-3 4 3M3 5l2 1M21 5l-2 1M9 13h6M8 17h8',
leaf:'M12 21v-7C12 6 17 4 22 4q0 10-10 10M12 18Q2 18 2 8q10 0 10 10',
quiet:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
full:'M3 9V3h6m6 0h6v6M9 21H3v-6m12 6h6v-6',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',home:'M4 11V5h6M4 11a8.4 8.4 0 1 1 1 7',reset:'M4 11V5h6M4 11a8.4 8.4 0 1 1 1 7',
code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',wrench:'M4 20l8-9a6 6 0 0 1 7-8l-4 4 2 2 4-4a6 6 0 0 1-7 8l-9 9z',
star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',close:'M6 6l12 12M6 18 18 6',
play:'M7 4v16l13-8z',pause:'M8 5v14M16 5v14',drop:'M12 2C9 6 5 11 5 15a7 7 0 1 0 14 0C19 11 15 6 12 2Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
wave:'M2 7q2-3 5 0t5 0 5 0 5 0M2 13q2-3 5 0t5 0 5 0 5 0M2 19q2-3 5 0t5 0 5 0 5 0',
storm:'M6 15C0 15 1 6 7 7c1-7 11-7 11 0 6-1 6 8 0 8m-6-5-3 7h5l-3 5',zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6M7 10h6M10 7v6',remove:'M6 7l1 14h10l1-14M4 6h16M9 5V3h6v2',arrow:'M4 12h16m-6-6 6 6-6 6',pointer:'M5 3l4 17 3-7 8-4Z',chip:'M5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'}
function icon(n){
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==='pause'?'4':'2')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
const beacon=new Beacon();beacon.reset()
const worker=new Worker(URL.createObjectURL(new Blob([workerText],{type:'application/javascript'})))
const wired=[Array(4).fill(true),Array(12).fill(true)]
let soil=location.hash==='#soil',sound=false,audio,world,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,water=50,serial='',pins=0,job=0,t=0,pour=0,last=0,prevKey='',notified,quizActive=false
const s={soil,night:true,mission:-1,score:50,red:false,green:false,lamp:false,weather:0},groups=['Calm sea','Big waves','Storm'],patterns=['One long flash','Two short flashes','Three short flashes']
const connected=()=>wired[+soil]
const canvas=$('world')
try{world=createWorld(canvas)}catch(error){
 console.warn(error);$('backup').hidden=false;$('camera').hidden=true;canvas.hidden=true
}
const modal=$('modal')
function drawer(open){
 document.body.classList.toggle('sheet',open)
 $('see').setAttribute('aria-expanded',open)
 if(open)$('hidepanel').focus()
}
$('hidepanel').onclick=$('curtain').onclick=()=>drawer(false)
$('see').onclick=$('signalHUD').onclick=()=>drawer(true)
$('wire').onclick=()=>$('build').click()
$('sketch').onclick=()=>$('code').click()
$('ask').onclick=()=>$('quiz').click()
$('learn').onclick=()=>{
  if(composing)exitMaker()
  viewer.clear()
  startLesson({soil,pop,modal,icon,beep,jump,changeWater,isWired:()=>connected().every(Boolean)})
 }
 window.addEventListener('labprogress',e=>{s.mission=e.detail.step;world?.resize()})
window.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false)})
if(!document.fullscreenEnabled)$('full').hidden=true
let reading=null
function hush(){
 if(reading&&window.speechSynthesis)window.speechSynthesis.cancel()
 reading=null
}
function listen(button,copy){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){button.hidden=true;return}
 button.onclick=()=>{
  const busy=reading
  hush()
  if(busy){button.innerHTML=icon('sound')+'Listen';return}
  const say=new SpeechSynthesisUtterance(copy())
  say.lang='en-IN';say.rate=.88
  say.onend=say.onerror=event=>{
   if(reading!==say)return
   button.innerHTML=icon('sound')+'Listen'
   if(event.error&&event.error!=='canceled')toast('Voice unavailable on this device.')
   reading=null
  }
  reading=say;button.innerHTML=icon('quiet')+'Stop'
  window.speechSynthesis.speak(say)
 }
}
function pop(title,html,kind=''){
 hush()
 drawer(false)
 modal.className=kind;$('modtitle').textContent=title;$('contents').innerHTML=html
 if(!modal.open)modal.showModal()
 if(kind==='lesson'||kind==='explain'||title.startsWith('Quick quiz')){
  $('contents').insertAdjacentHTML('beforeend','<button class="listen" id="speak">'+icon('sound')+'Listen</button>')
  listen($('speak'),()=>[title,...Array.from($('contents').querySelectorAll('p,h3,.options button'),x=>x.innerText)].join('. '))
 }
}
function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(notified);notified=setTimeout(()=>$('toast').classList.remove('show'),2700)}
function beep(freq=600){
 if(!sound)return
 audio??=new AudioContext();audio.resume()
 const o=audio.createOscillator(),g=audio.createGain()
 o.type='sine';o.frequency.value=freq;g.gain.value=.06
 g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.22)
 o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.24)
}
$('sound').onclick=()=>{sound=!sound;$('sound').innerHTML=icon(sound?'sound':'quiet');$('sound').setAttribute('aria-label',sound?'Turn sound off':'Turn sound on');beep()}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Use the browser’s full-screen control.')}}
$('near').onclick=()=>world?.zoom(1.15);$('far').onclick=()=>world?.zoom(.87);$('home').onclick=()=>world?.reset()
$('sea').onclick=()=>location.hash='beacon';$('land').onclick=()=>location.hash='soil'
$('help').onclick=()=>pop('For teachers','<p>Use the 3D world to predict an outcome. Open Build circuit to wire the parts, then try the quiz together.</p><p>These are invented classroom weather signals. Real lighthouse patterns help sailors identify a location.</p><p>On a real kit, unplug USB before rewiring and calibrate the probe using your own dry and wet samples.</p><div class="resources"><a href="teacher.html">80-minute teaching scripts</a><a download href="Teacher.pdf">Printable guide</a>'+['Beacon','Soil'].map((f,k)=>'<b>'+(k?'Soil sensor':'Lighthouse')+'</b><a download href="'+f+'.pdf">Worksheet</a><a download href="'+f+'.pptx">PowerPoint with notes</a>').join('')+'</div>')
$('close').onclick=()=>modal.close()
modal.onclose=()=>{if(modal.open)return;hush();$('contents').innerHTML='';quizActive=false;prevKey='';update()}
$('code').onclick=()=>{
 const name=soil?'Soil':composing?'Signal':'Beacon'
 pop('Arduino Uno • '+name+'.ino','<div id="liveLine"></div><p id="why"></p><pre tabindex="0"></pre><a class="primary download" href="'+name+'/'+name+'.ino" download>Download sketch</a>','source')
 const pre=document.querySelector('pre')
 if(composing){
  const url=URL.createObjectURL(new Blob([signalCode(notes)],{type:'text/plain'}))
  document.querySelector('.download').href=url
  document.querySelector('.download').download='Signal.ino'
  modal.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),2000),{once:true})
 }
 const activeCode=composing?signalCode(notes):sketches[+soil]
 activeCode.trimEnd().split('\n').forEach(line=>{
  let el=document.createElement('span');el.textContent=line+'\n';pre.append(el)
 })
 prevKey='';update()
}
function refreshDiagram(){
 const links=connected()
 $('diagram').innerHTML=circuit(soil,links.every(Boolean)?99:links.map(Boolean))+'<span class="lens">'+icon('zoom')+'</span>'
 $('build').innerHTML=icon('wrench')+(links.every(Boolean)?'Build circuit':'Fix circuit')
 prevKey=''
}
function assemble(build){
 pop(build?'Wire your circuit':'Explore the circuit','','bench')
 workbench({soil,links:connected(),icons:icon,build,change(){
  refreshDiagram();if(!soil){beacon.reset(0,composing?notes:null);playing=true}sample();update()
 },close:()=>modal.close(),beep})
}
$('build').onclick=()=>assemble(connected().every(Boolean))
$('diagram').onclick=()=>assemble(false)
$('explain').onclick=()=>{
 const points=soil?[
 ['The fork feels the soil','Water and dissolved salts help electricity pass between the two metal prongs. The sensor sends a voltage to A0.'],
 ['The Uno reads a number','In our model, dry soil reads 850 and wet soil reads 250. A reading of 550 sits halfway. That gives a score of 50.'],
 ['Check both ends','Green means 35 through 65. Red means too dry or too wet. Always check the score before watering.']
 ]:[
 ['Follow the yellow wire','Pin 13 sends current through a resistor and the LED, then back to GND. The resistor protects the light.'],
 ['Count the flashes','The Uno keeps the LED on for 1.2 seconds for a long flash or 0.4 seconds for a short one. Two seconds of darkness separate the groups.'],
 ['Help Dot find home','In our game, one long flash means calm, two quick ones mean waves and three mean storm. Real sailors match lighthouse patterns to locations on a chart. They check weather reports for storms.']
 ]
 pop('How it works',points.map(([h,b],i)=>'<h3>'+(i+1)+'. '+h+'</h3><p>'+b+'</p>').join(''),'explain')
}
$('explain').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('explain').click()}}
let pending=false,dirty=false
function sample(){
 if(!soil)return
 if(pending){dirty=true;return}
 pending=true
 worker.postMessage({raw:850-water*6,id:++job})
}
worker.onmessage=({data})=>{
 pending=false
 if(dirty){dirty=false;sample();return}
 pins=data.pins;serial=data.line;prevKey='';update()
}
function changeWater(v){
 const value=Math.min(100,Math.max(0,+v))
 if(value>water)pour=t+.93
 water=value;$('water').value=value;sample();update()
}
let composing=false,notes=[400,1200,400],savedNight=false
 const viewer=explore({world,icon,pop,changeWater,beep,state:s,setNight:v=>{s.night=v;world?.resize()},signal:i=>{if(composing)exitMaker();jump(i)},toast})
 function exitMaker(){
  composing=false;s.night=savedNight;beacon.reset();playing=true;render()
 }
 function maker(){
  document.querySelector('.lesson-end')?.click()
  viewer.clear();savedNight=s.night;composing=true;s.night=true;viewer.setup();playing=true;$('sub').textContent='Tap a mark to change its length.'
  const host=$('dock')
  host.innerHTML='<div class="topline"><b>My signal</b><button id="saveTune">Get code</button><button id="doneTune">Done</button></div><div class="notes"></div><div class="composer"><button id="toggle" class="primary"></button><button id="short">+ Short</button><button id="long">+ Long</button><button id="erase" aria-label="Remove last flash">'+icon('reset')+'</button></div>'
  function play(){
   document.querySelector('.notes').innerHTML=Array.from({length:6},(_,i)=>'<button aria-label="'+(notes[i]?(notes[i]===400?'Short':'Long')+' flash, tap to switch':'Add short flash')+'" class="'+(notes[i]?notes[i]===400?'dot':'dash':'blank')+'"></button>').join('')
   document.querySelectorAll('.notes button').forEach((el,i)=>el.onclick=()=>{
    if(i<notes.length) notes[i]=notes[i]===400?1200:400
    else notes.push(400)
    play()
   })
   $('short').disabled=$('long').disabled=notes.length===6
   $('erase').disabled=notes.length===1
   beacon.reset(0,notes);prevKey='';playing=true;update()
  }
  $('toggle').onclick=()=>{playing=!playing;update()}
  $('short').onclick=()=>{if(notes.length<6)notes.push(400);play()}
  $('long').onclick=()=>{if(notes.length<6)notes.push(1200);play()}
  $('erase').onclick=()=>{if(notes.length>1)notes.pop();play()}
  $('doneTune').onclick=exitMaker
  $('saveTune').onclick=()=>$('code').click()
  play()
 }
 function jump(i){
 beacon.reset([0,3200,6400][i]);playing=true;prevKey='';update()
}
canvas.addEventListener('tapworld',({detail})=>{
 if(detail==='can'){if(water===100){toast('Already soaked! Try Dry out.');return}changeWater(water+10);beep(520);toast('Water added! Watch the moisture score.')}
 if(detail==='plant'){toast('The fork senses moisture. A0 reads its voltage.');beep(460)}
 if(composing){beacon.reset(0,notes);playing=true;update();return}
 if(detail==='tower'){jump((beacon.group+1)%3);toast('New signal! Count the flashes.')}
 if(detail==='boat'){beep(230);setTimeout(()=>beep(310),170);toast('The captain is watching for '+patterns[beacon.group].toLowerCase()+'!')}
})
function render(){
 if(composing){composing=false;s.night=savedNight;beacon.reset()}
 soil=location.hash==='#soil';s.soil=soil;viewer.setup();clearTimeout(notified);$('toast').classList.remove('show')
 document.body.classList.toggle('soil',soil)
 $('sea').setAttribute('aria-pressed',!soil);$('land').setAttribute('aria-pressed',soil)
 $('title').textContent=soil?'Sprout Garden':'Lighthouse Bay'
 $('sub').textContent=soil?'Tap the can to water the plant':'Tap the tower to change the signal'
 $('dock').innerHTML=soil?'<div class="waterhead"><b>Soil moisture</b><output id="score"></output></div><div class="waterline"><button id="dry">'+icon('sun')+'Dry out</button><div class="slider"><input type="range" id="water" aria-label="Moisture score" value="'+water+'" min="0" max="100"><div><small>Dry</small><small>Balanced</small><small>Wet</small></div></div><button class="primary" id="wet">'+icon('drop')+'Water</button></div>':'<div class="topline"><b>Signals</b><button id="make">Create</button><span id="timing"></span></div><div class="sequences"><button id="toggle" class="primary"></button>'+groups.map((g,i)=>'<button class="seq" data-i="'+i+'">'+icon(['sun','wave','storm'][i])+'<span>'+g+'<small>'+patterns[i]+'</small></span></button>').join('')+'</div><input id="seek" type="range" min="0" max="10399" value="0" aria-label="Signal time in milliseconds">'
 if(soil){
  $('water').oninput=e=>changeWater(e.target.value)
  $('dry').onclick=()=>{changeWater(water-10);beep(360)}
  $('wet').onclick=()=>{changeWater(water+10);beep(660)}
  sample()
 }else{
  $('toggle').onclick=()=>{playing=!playing;update()}
  $('make').onclick=maker
  $('seek').oninput=e=>{playing=false;beacon.reset(+e.target.value);update()}
  document.querySelectorAll('.seq').forEach(el=>el.onclick=()=>jump(+el.dataset.i))
 }
 $('meter').innerHTML='<div id="led"></div><div id="readout"></div>'
 refreshDiagram();update()
 world?.resize()
}
function update(){
 const l=connected(),hasSensor=l.slice(8).every(Boolean),all=l.every(Boolean)
 const high=beacon.pin
 s.lamp=!soil&&all&&high;s.score=water;s.weather=soil||composing?0:beacon.group
 s.red=!!(soil&&hasSensor&&(pins&1)&&l.slice(0,4).every(Boolean))
 s.green=!!(soil&&hasSensor&&(pins&2)&&l.slice(4,8).every(Boolean)&&l[3])
 document.body.style.setProperty('--wetness',water+'%');const v=soil?(s.green?'Green LED':s.red?'Red LED':'LEDs off'):s.lamp?'LED on':'LED off'
 const key=[soil,s.red,s.green,s.lamp,high,s.weather,playing,water,all,serial].join()
 if(composing){
  let offset=0
  document.querySelectorAll('.notes button').forEach((b,i)=>{
   const live=notes[i]&&beacon.time>=offset&&beacon.time<offset+notes[i]
   if(b.classList.contains('flash')!==!!live)b.classList.toggle('flash',!!live)
   offset+=(notes[i]||0)+400
  })
 }
 if(!soil&&!composing){$('seek').value=beacon.time;const msg=(beacon.time/1000).toFixed(1)+' / 10.4 s';if($('timing').textContent!==msg)$('timing').textContent=msg}
 if(prevKey===key)return
 $('hudtext').textContent=!all?'Fix circuit':soil?(water<35?'Too dry':water>65?'Too wet':'Balanced'):v
 $('wire').lastChild.textContent=all?'Build':'Fix'
 if($('why'))$('why').textContent=!all?'A wire or part is missing. Fix the circuit to restore the path.':soil?(water<35?'Below 35, pin 8 turns on the red LED. Add a little water.':water>65?'Above 65, pin 8 turns on the red LED. Let the soil dry.':'From 35 to 65, pin 9 turns on the green LED.'):(high?'Pin 13 sends current through the resistor and LED. The light shines.':'Pin 13 is LOW. The lamp goes dark while the Uno waits.')

 prevKey=key
 document.body.classList.toggle('lit',s.lamp)
 document.body.classList.toggle('redOn',s.red);document.body.classList.toggle('greenOn',s.green)
 document.body.dataset.weather=s.weather
 $('led').innerHTML='<i></i>'+v
 const line=soil?(hasSensor?serial||'Reading A0…':'Sensor disconnected'):'D13  '+(high?'HIGH':'LOW')
 $('readout').textContent=soil?(hasSensor?'A0  '+(850-water*6):'A0  —'):line
 if($('liveLine')){
  $('liveLine').textContent=line
  const active=soil?(s.green?'digitalWrite(green':s.red?'digitalWrite(red':'analogRead(A0)'):(high?'digitalWrite(lamp, HIGH)':'digitalWrite(lamp, LOW)')
  document.querySelectorAll('pre span').forEach(el=>el.classList.toggle('active',el.textContent.includes(active)))
 }
 if(soil){
  $('score').textContent=water+' / 100';$('dry').disabled=water<=0;$('wet').disabled=water>=100
  $('explain').innerHTML='<h3>'+(water<35?'Too dry':water<=65?'Balanced':'Too wet')+'</h3><p>'+(water<35?'Try adding water. The green range starts at 35.':water<=65?'The score is between 35 and 65. Can you find both red zones?':'Let the soil dry out. The green range ends at 65.')+'</p>'
 }else{
  $('toggle').innerHTML=icon(playing?'pause':'play');$('toggle').setAttribute('aria-label',playing?'Pause':'Play')
  document.querySelectorAll('.seq').forEach((el,i)=>el.setAttribute('aria-pressed',i===s.weather))
  $('explain').innerHTML='<div class="pattern"><h3>'+groups[s.weather]+'</h3><span>'+'<i></i>'.repeat(s.weather+1)+'</span></div><p>'+patterns[s.weather]+'. '+(s.weather===0?'Watch for the two quick flashes that come next.':s.weather===1?'The boat is rocking. Three quick flashes come next.':'Our pretend storm is here. The sea will be calm next.')+'</p>'
  if(s.lamp&&playing&&!modal.open)beep(620+s.weather*95)
 }
 if(composing)$('explain').innerHTML='<h3>My signal</h3><p>Tap a mark to swap a short flash for a long one. Each new message repeats after two seconds of darkness.</p>'
 if(!world)$('sub').textContent='2D view • Use the controls to explore.';if(!all)$('explain').innerHTML='<h3>Open circuit</h3><p>'+l.filter(x=>!x).length+' missing part(s). Check '+parts(soil)[l.indexOf(false)][0].toLowerCase()+' and reconnect.</p>'
}
const questions=[
 [['The boat sees two short flashes. What do they mean in our game?',['Calm sea','Big waves','Storm'],1,'Two short flashes are our big waves signal.'],['Which part protects the LED?',['Jumper','USB cable','Resistor'],2,'The resistor limits current.'],['Do real lighthouses all flash three times for storms?',['No','Yes'],0,'Real rhythms identify lighthouses. Our weather code is a game.']],
 [['The score is 80 and red is on. What should we do?',['Add water','Let it dry','Disconnect green'],1,'80 is above 65. The soil is already too wet.'],['Which score gives us green?',['15','65','85'],1,'The balanced range includes 35 and 65.'],['Where does AO go?',['D8','5V','A0'],2,'The module sends a voltage to analog input A0.']]
]
function quiz(n=0){
 quizActive=true
 if(n===3){pop('You did it!','<div class="win">'+icon('star')+'<h3>All three solved!</h3><p>Try the other project or teach a friend how your circuit works.</p><button id="again" class="primary">Back to lab</button></div>');$('again').onclick=()=>modal.close();beep(1000);return}
 const [q,options,correct,why]=questions[+soil][n]
 pop('Quick quiz • '+(n+1)+' of 3','<h3>'+q+'</h3><div class="options">'+options.map(v=>'<button>'+v+'</button>').join('')+'</div><p id="result" role="status"></p><button id="continue" class="primary" hidden>Continue</button>')
 document.querySelectorAll('.options button').forEach((b,i)=>b.onclick=()=>{
  if(i===correct){beep(870);b.classList.add('ok');$('result').textContent='Exactly! '+why;$('continue').hidden=false;document.querySelectorAll('.options button').forEach(x=>x.disabled=true)}
  else {beep(200);b.disabled=true;$('result').textContent='Try another answer.'}
 })
 $('continue').onclick=()=>quiz(n+1)
}
$('quiz').onclick=()=>quiz()
const viewQuery=matchMedia('(max-width:880px), (max-height:550px) and (orientation:landscape)')
function sizeView(){
 if(!viewQuery.matches)drawer(false)
 requestAnimationFrame(()=>world?.resize())
}
window.addEventListener('resize',sizeView)
new ResizeObserver(sizeView).observe($('mission'))
window.onhashchange=()=>{modal.close();drawer(false);render();window.scrollTo(0,0)}
render()
function animate(now){
 const dt=last?Math.min(350,now-last)/1000:0;last=now
 if(!document.hidden&&(!modal.open||modal.classList.contains('source'))){
  if(playing||soil)t+=dt
  if(playing&&!soil){beacon.advance(dt*1000);update()}
  s.pouring=soil&&t<pour
  world?.render(t,s);viewer.track()
 }
 requestAnimationFrame(animate)
}
requestAnimationFrame(animate)


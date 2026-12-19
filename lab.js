const $=x=>document.getElementById(x),dialog=document.querySelector("dialog")
const icons={
 play:"M6 4v16l14-8z",pause:"M8 5v14M16 5v14",reset:"M3 5v6h6M4 10a9 9 0 1 1 1 7",zoom:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
 download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",book:"M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15",build:"m4 20 9-9a6 6 0 0 1 7-8l-4 4 2 2 4-4a6 6 0 0 1-7 8l-9 9z",code:"m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",chip:"M5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"}
function icon(n){return '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'}
const checks=['Check and upload','Ask an adult to check each wire and LED. Connect USB, pick Arduino Uno and its port in Arduino IDE, then upload the matching sketch.']
const steps=[
[['Place the amber LED','Long leg (+) in b10. Short leg (−) in b12.'],
['Protect the LED','Insert a 220 Ω resistor from d6 to d10. Either end can go first.'],
['Connect the signal','Run the yellow jumper from digital pin 13 to a6.'],
['Complete the path','Connect e12 to Arduino GND with the dark jumper.'],checks],
[['Place the red LED','Long leg (+) in b7. Short leg (−) in b9.'],
['Protect the red LED','Place a 220 Ω resistor from d3 to d7.'],
['Wire the red light','Run a red jumper from D8 to a3.'],
['Connect ground','Connect e9 to Arduino GND.'],
['Place the green LED','Long leg (+) in b14. Short leg (−) in b16.'],
['Protect the green LED','Place another 220 Ω resistor from d10 to d14.'],
['Wire the green light','Run a green jumper from D9 to a10.'],
['Share ground','Connect d16 to d9. Both short legs now have a path to GND.'],
['Attach the probe','Use two leads to connect the fork to the two probe pins on the module. Keep the module dry.'],
['Supply power','Connect module VCC to Uno 5V. Follow the printed labels on your module.'],
['Ground the sensor','Connect module GND to a second GND on the Uno.'],
['Read the signal','Connect AO to A0 with the purple lead. Leave DO free.'],checks]]
const names=["Lighthouse signals","Soil moisture sensor"],files=["Beacon","Soil"],groups=["Calm sea","Big waves","Storm"],detail=["One long flash","Two short flashes","Three short flashes"]
let s=location.hash==='#soil'?1:0,mode=0,step=0,time=0,score=50,last=performance.now(),running=!matchMedia('(prefers-reduced-motion: reduce)').matches
function modal(html,big=false){dialog.classList.toggle('big',big);$('content').innerHTML=html;dialog.showModal();update()}
$('close').onclick=()=>dialog.close()
dialog.onclose=()=>$('content').innerHTML=''
$('files').innerHTML=icon('download')+'Downloads'
$('guide').innerHTML=icon('book')+'Teacher guide'
$('files').onclick=()=>modal('<h2>Classroom files</h2>'+files.map((f,i)=>'<h3>'+names[i]+'</h3><a download href="'+f+'/'+f+'.ino">'+icon('download')+' Arduino sketch (.ino)</a><a download href="'+f+'.pptx">'+icon('download')+' PowerPoint with notes</a><a download href="'+f+'.pdf">'+icon('download')+' Student worksheet</a>').join('')+'<h3>Both projects</h3><a href="Teacher.pdf" download>Printable teacher guide</a>')
$('zoom').innerHTML=icon('zoom')
$('zoom').onclick=()=>modal('<div class="enlarge">'+circuit(s,mode===1?step:99)+'</div>',true)
$('sea').onclick=()=>location.hash='beacon'
$('land').onclick=()=>location.hash='soil'
window.onhashchange=()=>{s=+(location.hash==='#soil');step=mode=time=0;render()}
Array.from($('modes').children).forEach((el,i)=>{el.innerHTML=icon(['chip','build','code'][i])+el.innerText;el.onclick=()=>{mode=i;if(i===1)step=0;render()}})
function start(){mode=0;running=true;time=0;render()}
function render(){
 $('title').textContent=names[s];$('level').textContent=s?'Grades 3–5':'Grades 1–2'
 $('sea').setAttribute('aria-pressed',!s);$('land').setAttribute('aria-pressed',!!s)
 Array.from($('modes').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===mode))
 $('board').innerHTML=mode===2?'<pre tabindex="0"></pre>':circuit(s,mode===1?step:99)
 $('zoom').hidden=mode===2
 $('scene').innerHTML='<img alt="'+(s?'A seedling with roots in the soil':'A boat near a lighthouse')+'" src="assets/'+(s?'garden':'coast')+'.png">'+(s?'':'<div class="shade"></div><div class="lamp beam"></div>')
 if(mode===2){
 document.querySelector('pre').textContent=model.code[s]
 $('below').innerHTML='<b>'+files[s]+'.ino</b><a class="primary" download href="'+files[s]+'/'+files[s]+'.ino">'+icon("download")+' Download sketch</a>'
 }else if(mode===1){
 const a=steps[s],end=step===a.length
 $('below').innerHTML='<button id="back" '+(!step?'disabled':'')+'>Back</button><b>'+step+' of '+a.length+'</b><button id="next" class="primary">'+(end?'Run circuit':step?'Next step':'Start build')+'</button>'
 $('back').onclick=()=>{step--;render()}
 $('next').onclick=end?start:()=>{step++;render()}
 $('controls').innerHTML='<h2>'+(step?a[step-1][0]:'Unplug the Uno')+'</h2><p>'+(step?a[step-1][1]:'Place the board with row a at the top. For each number, holes a to e are joined underneath. The centre gap separates the two sides.')+'</p><strong>USB disconnected</strong><p>Finish all wiring before plugging in.</p>'
 }else if(!s){
 $('below').innerHTML='<button class="primary" id="toggle"></button><button id="reset" aria-label="Restart sequence">'+icon('reset')+'</button><input type="range" id="seek" min="0" max="10399" value="0" aria-label="Sequence position in milliseconds"><b id="clock"></b>'
 $('toggle').onclick=()=>{running=!running;toggle()}
 $('reset').onclick=()=>{time=0;update()}
 $('seek').oninput=e=>{running=false;toggle();time=+e.target.value;update()}
 toggle()
 }else $('below').innerHTML='<b>Serial Monitor</b><output id="serial"></output>'
 if(mode!==1){
 $('controls').innerHTML=s?'<h2 id="state"></h2><label for="moisture">Moisture score <b id="val"></b></label><input id="moisture" type="range" min="0" max="100" value="'+score+'"><div class="presets"><button>Dry</button><button>Balanced</button><button>Wet</button></div><p>Green from 35 to 65. Red on either side.</p>':'<div class="line"><h2>Signal patterns</h2><b id="output"></b></div>'+groups.map((t,i)=>'<button class="pattern"><span class="beats">'+('<i></i>'.repeat(i+1))+'</span><span>'+t+'<small>'+detail[i]+'</small></span></button>').join('')
 if(s){$('moisture').oninput=e=>{score=+e.target.value;update()};document.querySelectorAll('.presets button').forEach((b,i)=>b.onclick=()=>{$('moisture').value=score=[15,50,85][i];update()})}
 else document.querySelectorAll('.pattern').forEach((b,i)=>b.onclick=()=>{time=[0,3200,6400][i];running=true;toggle();update()})
 }
 $('lesson').innerHTML='<h2>'+(s?'What does red mean?':'How do sailors recognise a lighthouse?')+'</h2><p>'+(s?'Check the score to see which side of the range you’re on. A score of 20 means too dry. A score of 80 means too wet. This scale uses example readings. Calibrate the probe before class.':'Sailors can match a lighthouse�s rhythm to a mark on their chart. We invented weather messages for this game. Real crews check marine weather reports for storm warnings.')+'</p><details><summary>Parts and wiring</summary><p>Arduino Uno R3, USB data cable, computer with Arduino IDE, 170-hole mini breadboard, '+(s?'one red and one green LED, two 220 Ω resistors, four male-to-male jumpers, three male-to-female leads, a 5 V resistive soil fork with AO module and two probe leads, three soil cups and a tray.':'one amber LED, one 220 Ω resistor and two male-to-male jumpers.')+'</p><ol>'+steps[s].map(x=>'<li>'+x[1]+'</li>').join('')+'</ol></details><details><summary>How the sketch works</summary><p>'+(s?'Every quarter second the Uno samples A0. The example maps dry 850 to 0 and wet 250 to 100. The score is a relative scale. D8 drives red and D9 drives green. Read the score at 9600 baud.':'The Uno starts on power-up. D13 goes HIGH for 1,200 ms or 400 ms. Short flashes have 400 ms of darkness between them. Each group ends with two seconds of darkness, then the next group begins. The whole story repeats every 10.4 seconds.')+'</p><p>This simulation replays outputs from the compiled Uno sketch. The model assumes correct wiring'+(s?' and a calibrated input. It samples 101 example readings.':' and normal LED polarity. The playback controls only affect the screen.')+'</p></details>'
 update()
}
function toggle(){if($('toggle'))$('toggle').innerHTML=running?icon('pause')+'Pause':icon('play')+'Play'}
function update(){
 const on=mode!==1,i=time<3200?0:time<6400?1:2,high=model.edges.filter(v=>v<=time).length%2===1
 const sample=model.samples[score]
 document.body.classList.toggle('lit',on&&!s&&high)
 document.body.classList.toggle('redOn',on&&!!s&&sample[2]===1)
 document.body.classList.toggle('greenOn',on&&!!s&&sample[2]===2)
 if(!on)return
 if(s){
 $('state').textContent=sample[1].split('  ')[2]+' • '+(sample[2]===2?'Green':'Red')
 $('val').textContent=score
 if($('serial'))$('serial').textContent=sample[1]
 }else{
 if($('clock')){$('clock').textContent=(time/1000).toFixed(1)+' / 10.4 s';$('seek').value=time}
 $('output').textContent=high?'LED on':'LED off'
 document.querySelectorAll('.pattern').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 }
}
function frame(now){
 if(running&&!s&&mode!==1&&!document.hidden){time=(time+Math.min(now-last,150))%10400;update()}
 last=now;requestAnimationFrame(frame)
}
render();requestAnimationFrame(frame)

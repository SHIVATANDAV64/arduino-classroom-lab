(()=>{var ri=(n,t,e)=>({name:n,x:t,y:e}),lf=(n,t)=>ri(n,t,126),na=(n,t)=>ri(n,t,366);function Xs(n){let t=n?97:124,e=(o,l)=>ri(o+l,510+(l-1)*20,t+"abcde".indexOf(o)*20),i=(o,l)=>[o+" LED",e("b",l),e("b",l+2),"Place the long leg first. The short leg goes toward ground."],s=o=>["220 \u03A9 resistor",e("d",o-4),e("d",o),"A resistor limits current to protect the LED."],r=(o,l)=>["Signal wire",lf("D"+o,203+(13-o)*15),e("a",l),"This wire carries the Arduino output to the resistor."],a=o=>["Ground wire",e("e",o),na("GND",252),"Complete the path back to the Uno."];return n?[i("Red",7),s(7),r(8,3),a(9),i("Green",14),s(14),r(9,10),["Shared ground",e("d",16),e("d",9),"Join the two short legs through the breadboard."],["Probe leads",ri("Module",670,414),ri("Fork",735,414),"Attach both probe leads. Keep the module dry."],["Power wire",na("5V",237),ri("VCC",519,390),"This module uses the 5V supply."],["Module ground",na("GND",267),ri("GND",519,414),"Use the second ground pin on the Uno."],["Sensor wire",ri("AO",519,462),na("A0",317),"AO is the analog output. A0 reads its voltage. Leave DO free."]]:[i("Amber",10),s(10),r(13,6),a(12)]}function mh({soil:n,links:t,icons:e,close:i,change:s,beep:r,build:a}){let o=p=>document.getElementById(p),l=o("contents"),c=Xs(n),h=matchMedia("(max-width:880px)"),d=[],u=!1,f=!1,g=!1;a&&t.every(Boolean)&&t.fill(!1),s();function x(p=!1){let S=t.findIndex(ut=>!ut),v=c[S],y=t.filter(Boolean).length,A=v?v.slice(1,3):[],w=h.matches,R=w&&v&&!g,I=l.contains(document.activeElement)?document.activeElement.id:"",E=l.querySelector("details")?.open??!w,M=A.map(({x:ut,y:vt,name:Vt},J)=>{let et=vt>420||vt>170&&vt<300||vt===126||vt===366||vt===414,_t=(J?1:-1)*(Math.abs(A[0].x-A[1].x)<90?40:0),yt=ut+_t,Et=vt+(et?-58:58);return`<g class="socket" data-point="${J}">
    <path d="M${ut},${vt} L${yt},${Et}" stroke="#245bea" stroke-width="3" stroke-dasharray="4 4"/>
    <circle cx="${ut}" cy="${vt}" r="16" fill="white" stroke="#245bea" stroke-width="3"/>
    <circle cx="${ut}" cy="${vt}" r="8" fill="#245bea"/>
    <rect x="${yt-44}" y="${Et-20}" width="88" height="40" rx="13" fill="#102748"/>
    <text x="${yt}" y="${Et+7}" text-anchor="middle" font-weight="bold" font-size="20" fill="white">${Vt}</text>
   </g>`}).join(""),F=circuit(n,t).replaceAll('id="','id="wb-').replaceAll("url(#","url(#wb-").replace("<svg ",'<svg id="assembly" ').replace("</svg>",`<g id="targets">${M}<path id="lead" stroke="#2a57de" stroke-width="7" stroke-linecap="round" stroke-dasharray="8 10" fill="none" pointer-events="none"/></g></svg>`),N=c.map(([ut,vt,Vt],J)=>`
   <button class="connection" data-index="${J}" ${t[J]?"":"disabled"}>
    <span>${ut}<small>${vt.name} to ${Vt.name}</small></span>${e(t[J]?"remove":"plus")}
   </button>`).join("");l.innerHTML=`<div class="wb">
   <div class="board">
    <div class="wtop">
     <div class="score ${p?"earned":""}"><b>${e("star")} ${y} of ${c.length} connected</b>
      <div aria-hidden="true">${t.map(ut=>`<i class="${ut?"lit":""}"></i>`).join("")}</div>
     </div>
     <button id="bzoom" ${w&&!v?"hidden":""}>${e("zoom")}${w?g?"Find pin":"See all":f?"Fit":"Enlarge"}</button>
    </div>
    <div id="work" class="${f&&!w?"magnify":""}">${F}</div>
    <div class="wfoot">
     <button id="clear">${e("reset")}Reset</button>
     <button id="undo" ${d.length||u?"":"disabled"}>Undo</button>
     <button id="test" class="primary">${v?"Test circuit":"Run circuit"}</button>
    </div>
   </div>
   <div id="instructions">
    <div class="guide">${v?`
     <h3>${v[0]}</h3><p>${v[3]}</p>
     <div class="pair">
      <button id="from"><span>1</span>${v[1].name}</button>${e("arrow")}
      <button id="to"><span>2</span>${v[2].name}</button>
     </div>`:`
     <h3 class="success">${e("star")} All connected!</h3>
     <p>Run your circuit to see what you made.</p>`}
     <div id="feedback" role="status" ${v?"":"hidden"}></div>
    </div>
    <details ${E?"open":""}><summary>Parts list</summary><div id="connections">${N}</div></details>
   </div>
  </div>`;let H=o("assembly"),q=o("feedback");function Q(ut){q.textContent=ut}function Y(){let ut=u?1:0,vt=A[ut];if(H.querySelectorAll(".socket").forEach((J,et)=>J.classList.toggle("wanted",et===ut)),o("from").classList.toggle("ok",u),o("from").querySelector("span").textContent=u?"\u2713":"1",o(u?"from":"to").classList.remove("next"),o(u?"to":"from").classList.add("next"),o("undo").disabled=!u&&!d.length,R){let J=Math.abs(A[0].x-A[1].x)<180&&Math.abs(A[0].y-A[1].y)<60,et=_t=>J?(A[0][_t]+A[1][_t])/2:vt[_t];H.setAttribute("viewBox",`${et("x")-158} ${et("y")-97} 316 194`)}let Vt=vt.x<480?"Uno":vt.y<330?"breadboard":vt.x>710?"probe":"sensor";Q(`${p&&!u?"Nice! ":""}Tap ${vt.name} on the ${Vt} or its button.`)}function it(){u=!1,s(),x()}function W(ut,vt){d.push(t.slice()),t[ut]=vt,u=!1,s(),x(vt),vt&&r(t.every(Boolean)?1040:780)}if(o("clear").onclick=()=>{d.push(t.slice()),t.fill(!1),it()},o("bzoom").onclick=()=>{w?g=!g:f=!f,x()},o("undo").onclick=()=>{u?(u=!1,Y()):d.length&&(Object.assign(t,d.pop()),it())},o("test").onclick=()=>{v||(t.fill(!0),s()),i()},l.querySelectorAll(".connection").forEach(ut=>ut.onclick=()=>W(+ut.dataset.index,!1)),I&&o(I==="to"?v?"from":"test":I)?.focus({preventScroll:!0}),!v)return;Y();function ct(ut,vt=!1){ut===0?(u=!0,vt||Y(),r(510)):ut===1&&u?W(S,!0):(r(180),Q("Try "+v[u?2:1].name+" first. Follow the gold ring."))}o("from").onclick=()=>{ct(0),o("to").focus({preventScroll:!0})},o("to").onclick=()=>ct(1);function O(ut){return new DOMPoint(ut.clientX,ut.clientY).matrixTransform(H.getScreenCTM().inverse())}function nt(ut){let vt=document.elementFromPoint(ut.clientX,ut.clientY)?.closest("[data-point]");if(vt)return+vt.dataset.point;let Vt=O(ut),J=H.getScreenCTM().a,et=A.map(yt=>Math.hypot(Vt.x-yt.x,Vt.y-yt.y)*J),_t=Math.min(...et);return _t<=26?et.indexOf(_t):-1}let St=null;H.onpointerdown=ut=>{if(!ut.isPrimary||ut.button!==0)return;let vt=nt(ut);vt===0?(St=ut.pointerId,H.setPointerCapture(St),ct(0,!0)):ct(vt)},H.onpointermove=ut=>{if(St!==ut.pointerId)return;let vt=O(ut);o("lead").setAttribute("d","M"+A[0].x+","+A[0].y+" L"+vt.x+","+vt.y)},H.onpointerup=ut=>{if(St!==ut.pointerId)return;let vt=nt(ut);St=null,o("lead").setAttribute("d",""),vt===1?ct(1):Y()},H.onpointercancel=()=>{St=null,o("lead").setAttribute("d",""),Y()},f&&!w&&(o("work").scrollLeft=A[0].x-175)}let m=()=>x();h.addEventListener("change",m),l.closest("dialog").addEventListener("close",()=>h.removeEventListener("change",m),{once:!0}),x()}var pl=n=>document.getElementById(n);function gh({soil:n,pop:t,icon:e,assemble:i}){let s=Xs(n),r=/^[abcde]\d+$/;function a(u,f,g){let m=s[f][0].endsWith("LED")?g?"Short leg \u2212":"Long leg +":r.test(u.name)?"Breadboard":f===8?g?"Two pins":"Probe pins":f===9&&g||f===10&&g||f===11&&!g?"Module":"Uno";return"<b>"+u.name+"</b><small>"+m+"</small>"}let o=circuit(n,99).replaceAll('id="','id="map-').replaceAll("url(#","url(#map-");t("Connections",`<div class="wireIntro">
   <b>${n?"Soil moisture sensor":"Lighthouse"} \u2022 Arduino Uno R3</b>
   <p>Unplug USB before wiring. Holes a\u2013e with the same number connect inside the breadboard. Tap any row to trace it.</p>
  </div>
  <div class="wireGrid"><div class="wireIllustration">
    <div id="traceBoard">${o}</div>
    <div class="rowHint" role="status"></div>
  </div><div class="wireTable">
    <table aria-label="All connections"><thead><tr><th>Part</th><th>From</th><th>To</th></tr></thead>
    <tbody>${s.map(([u,f,g],x)=>`<tr data-row="${x}"><td><button aria-pressed="false"><span>${x+1}</span>${u}</button></td><td>${a(f,x,0)}</td><td>${a(g,x,1)}</td></tr>`).join("")}</tbody></table>
    <p class="wNote">${n?"Connect both leads on the fork. The module must support 5 V. Leave DO free. AO uses the letter O, while A0 uses zero. Lowercase d9 is a breadboard hole. Uppercase D9 is an Uno pin.":"No push button is needed. Pin 13 drives the amber LED through the resistor."} Check the wiring with a teacher before connecting USB.</p>
   </div></div><div class="wActions"><button id="printWires">${e("book")} Print</button><button class="primary" id="openBuild">${e("wrench")} Build circuit</button></div>`,"wiring");let l=pl("traceBoard"),c=[...document.querySelectorAll("[data-row]")],h=-1;function d(u){if(h=h===u?-1:u,c.forEach((f,g)=>{f.classList.toggle("selected",g===h),f.querySelector("button").setAttribute("aria-pressed",g===h),l.querySelector(".part"+(g+1)).style.opacity=h<0||g===h||g===8&&h>8?"1":".18"}),l.querySelector(".spots")?.remove(),h>=0){let[f,g,x,m]=s[h];l.querySelector("svg").insertAdjacentHTML("beforeend",'<g class="spots">'+[g,x].map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="16" fill="none" stroke="#fff" stroke-width="10"/><circle cx="'+p.x+'" cy="'+p.y+'" r="16" fill="none" stroke="#2057f4" stroke-width="6"/>').join("")+"</g>"),document.querySelector(".rowHint").textContent=g.name+" \u2192 "+x.name+"    "+m}else document.querySelector(".rowHint").textContent="All "+s.length+" connections shown"}c.forEach((u,f)=>u.onclick=()=>d(f)),d(-1),pl("printWires").onclick=()=>{d(-1),window.print()},pl("openBuild").onclick=()=>i(!0)}function xh(n){return n.match(/\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\r\n])*"|[a-zA-Z_]\w*|\d+|>=|<=|&&|\+\+|\n|\S/g)||[]}function _h(n,t){if(!["Beacon","Signal","Soil"].includes(n)||typeof t!="string")return{ok:!1,message:"Choose a classroom sketch first."};let e=t.replace(/\r\n?/g,`
`),i=/(?:\\|\?\?\/)[ \t]*\n/.exec(e);if(i)return{ok:!1,line:e.slice(0,i.index).split(`
`).length,message:"Remove the line continuation so the preview can read each line."};let s=[],r=1;for(let g of xh(e))g!==`
`&&!g.startsWith("//")&&!g.startsWith("/*")&&s.push({word:g,line:r}),r+=g.split(`
`).length-1;let a=0,o=()=>s[a]?.word;function l(g,x=a){let m=new SyntaxError(g);throw m.line=s[x]?.line??r,m}function c(g,x){for(let m of xh(g))o()!==m&&l(x||`Expected ${m} here. Keep the original sketch structure.`),a++}function h(g,x,m){let p=Number(o());return(!/^(0|[1-9]\d*)$/.test(o())||p<x||p>m)&&l(`Use a whole number from ${x} to ${m} for ${g}.`),a++,p}function d(g=200){c("delay(");let x=h("the delay in milliseconds",g,4294967295);return c(");"),x}function u(){c("const byte lamp = 13;","Keep the lamp on pin 13.");let g=n==="Signal",x=[];if(g){c("volatile unsigned int flashes[6] = {");let S=0;for(;o()!=="}";)S===6&&l("The array has room for six numbers."),o()==="0"?(S||l("Start with a flash of at least 200 ms."),a++):(S>x.length&&l("Zero ends the message. Move all flashes before the first zero."),x.push(h("each flash in milliseconds",200,65535))),S++,o()!=="}"&&c(",");x.length||l("Add at least one flash."),c("};")}if(c("void setup() { pinMode(lamp, OUTPUT); }"),g){c("void loop() { for (byte i = 0; i < 6 && flashes[i]; ++i) {"),c("digitalWrite(lamp, HIGH); delay(flashes[i]); digitalWrite(lamp, LOW);"),c("if (i < 5 && flashes[i + 1])");let S=d();c("}");let v=d();return c("}"),[x.map((y,A)=>({on:y,off:A===x.length-1?v:S}))]}c("void flash(int onTime) { digitalWrite(lamp, HIGH); delay(onTime); digitalWrite(lamp, LOW); }"),c("void loop() {");let m=[],p=[];for(;o()!=="}";){m.length===3&&l("Keep three weather signals. Use gaps under 1000 ms inside a signal."),c("flash(","Use flash(ms) followed by delay(ms) in the loop.");let S=h("each flash in milliseconds",200,32767);c(");");let v=d();p.push({on:S,off:v}),v>=1e3&&(m.push(p),p=[])}return m.length!==3&&l("Make three weather signals. End each with a delay of at least 1000 ms.",p.length?a-3:a),c("}"),m}function f(){c("const byte red = 8; const byte green = 9;","Keep red on pin 8 and green on pin 9."),c("const int dryReading =");let g=h("dryReading",1,1023);c("; const int wetReading =");let x=h("wetReading",0,g-1);c("; void setup() { pinMode(red, OUTPUT); pinMode(green, OUTPUT); Serial.begin(9600); }"),c("void loop() { int raw = analogRead(A0);"),c("long score = map(raw, dryReading, wetReading, 0, 100); score = constrain(score, 0, 100);"),c("bool balanced = score >=");let m=h("the lower green score",0,100);c("&& score <=");let p=h("the upper green score",m,100);c("; digitalWrite(red, balanced ? LOW : HIGH); digitalWrite(green, balanced ? HIGH : LOW);"),c('Serial.print("A0="); Serial.print(raw); Serial.print("  Score="); Serial.print(score);'),c("if (score <"),c(String(m),`Set the Too dry check to score < ${m} so it matches the green range.`),c(') Serial.println("  Too dry"); else if (score >'),c(String(p),`Set the Too wet check to score > ${p} so it matches the green range.`),c(') Serial.println("  Too wet"); else Serial.println("  Balanced");');let S=d(50);return c("}"),{dry:g,wet:x,low:m,high:p,period:S}}try{let g=n==="Soil"?f():{groups:u()};return o()!==void 0&&l("Remove the extra code after loop()."),{ok:!0,message:"Preview ready.",...g}}catch(g){if(!(g instanceof SyntaxError))throw g;return{ok:!1,line:g.line,message:g.message}}}var ia=class{constructor(t){this.groups=t,this.length=0,this.offsets=[],this.pulses=[],t.forEach((e,i)=>{this.offsets.push(this.length);for(let{on:s,off:r}of e)this.pulses.push({start:this.length,stop:this.length+s,group:i}),this.length+=s+r}),this.reset()}reset(t=0){this.time=0,this.advance(t)}advance(t){this.time=(this.time+t)%this.length;let e=this.pulses.findLast(i=>i.start<=this.time);this.pin=this.time<e.stop,this.group=e.group}};function qs(n,t){let e=850-n*6,i=n,s=35,r=65;if(t){let{dry:o,wet:l}=t;s=t.low,r=t.high,i=Math.max(0,Math.min(100,Math.trunc((e-o)*100/(l-o))))}let a=i<s?"Too dry":i>r?"Too wet":"Balanced";return{raw:e,score:i,low:s,high:r,label:a,pins:a==="Balanced"?2:1,line:"A0="+e+"  Score="+i+"  "+a}}var cf=["Dry","Damp","Wet"];function hf(n){let t=["#d9944b","#895635","#503329"][n];return`<svg aria-hidden="true" viewBox="0 0 48 44" fill="none">
  <path d="M6 12h36l-5 26q-12 6-26 0Z" fill="${["#fed37d","#8fe5ae","#89c8fe"][n]}"/>
  <path d="M11 17h26l-3 19q-10 4-20 0Z" fill="${t}" opacity=".88"/>
  <path d="M7 12h34l-4 26q-12 6-26 0Z" stroke="#324965" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M14 22l1.5 9" stroke="white" stroke-width="2.8" stroke-linecap="round" opacity=".65"/>
  <ellipse cx="24" cy="13" rx="19" ry="6.2" fill="${t}" stroke="#324965" stroke-width="2.2"/>
  <circle cx="16" cy="12" r="2.4" fill="#ffdb96"/><circle cx="29" cy="14" r="1.5" fill="#ffdf9f"/>
  ${n?'<path d="M33 1Q24 10 33 13Q42 10 33 1Z" fill="#35b9ff" stroke="#1c5991" stroke-width="1.2"/>':'<path d="M23 7l-3 5 5 1-3 5" stroke="#753f22" stroke-width="2"/>'}
  ${n===2?'<path d="M21 1Q14 10 21 10Q28 10 21 1Z" fill="#67d1ff" stroke="#1c5991" stroke-width="1.2"/>':""}
 </svg>`}function yh(n){return`<div class="samples">${cf.map((t,e)=>`<button data-cup="${e}" aria-label="Test ${t.toLowerCase()} soil">${hf(e)}<span>${t}<small>${[15,50,85][e]} units</small></span></button>`).join("")}</div>
  <div class="waterhead"><b>Moisture</b><output id="score"></output><button id="record">Results</button></div>
  <div class="waterline"><button id="dry">${n("sun")}Dry out</button><div class="slider"><input type="range" id="water" aria-label="Moisture control" min="0" max="100"><div><small>Dry</small><small>Balanced</small><small>Wet</small></div></div><button class="primary" id="wet">${n("drop")}Water</button></div>`}function vh(n,t,e,i){let{low:s,high:r}=qs(50,e);n("Soil notebook",`<p>Compare the readings. Why can two very different samples both turn the light red?</p>
 <table class="results"><thead><tr><th>Sample</th><th>A0</th><th>Score</th><th>LED</th></tr></thead><tbody>
 ${t.map(({sample:a,raw:o,score:l,pins:c})=>`<tr><td>${a}</td><td>${o}</td><td>${l}</td><td><span class="swatch ${c===2?"go":""}"></span>${c===2?"Green":"Red"}</td></tr>`).join("")}
 </tbody></table>
 ${t.length?"":"<p>Connect the sensor and both LEDs before testing a sample.</p>"}
 <p>Green means a score from ${s} to ${r}. Red means the soil is outside that range. A0 is the raw reading. The score uses the calibration in the sketch.</p>
 <button class="primary" id="compare">Try another sample</button>`,"records"),document.getElementById("compare").onclick=()=>{document.getElementById("modal").close(),i()}}var zn=n=>document.getElementById(n);function Mh({world:n,icon:t,pop:e,changeWater:i,beep:s,state:r,setNight:a,signal:o,toast:l}){let c=zn("tags"),h=zn("look"),d=[],u=!1;function f(){d=[],c.replaceChildren(),u=!1,h.setAttribute("aria-pressed","false")}let g={lamp:["Lantern","The lantern follows pin 13.","When the pin is HIGH, the LED shines. When it goes LOW, the beam disappears. A long flash lasts as long as three short ones.","Try one long flash",()=>o(0)],boat:["Dot","How does Dot know the coast?","Sailors match the rhythm of a lighthouse to a mark on their chart. We invented the weather messages in this game. Can you spot the three storm flashes?","Send the storm signal",()=>o(2)],flower:["Pip","Why do the leaves droop?","Pip needs water and air around the roots. Too much water can fill those air spaces. The green zone depends on the two limits in your sketch.","Find the middle",()=>i(50)],probe:["Probe","How do these prongs work?","Damp soil conducts electricity between the two prongs. The little blue module turns that change into a voltage. The Uno reads it at A0.","Try dry soil",()=>i(15)],can:["Water","Red can mean two things.","When Pip is dry, a little water helps. If the soil is already wet, wait. Look at the number before deciding.","Try wet soil",()=>i(85)]};function x(S){let[v,y,A,w,R]=g[S],I=S==="probe"?"A0 reads "+(850-r.position*6)+" in this sample.":S==="lamp"?"The light is "+(r.lamp?"on.":"off."):S==="boat"?"A sailor counts flashes and the spaces between them.":"Your current moisture score is "+r.score+".";e(v,"<h3>"+y+"</h3><p>"+A+'</p><div class="clue">'+I+'</div><button id="tryit" class="primary">'+w+t("arrow")+"</button>","explain"),zn("tryit").onclick=()=>{zn("modal").close(),f(),R()}}function m(){f(),h.hidden=!n?.project,zn("night").hidden=r.soil||!n,zn("night").innerHTML=t(r.night?"sun":"moon"),zn("night").setAttribute("aria-label",r.night?"Switch to day":"Switch to night"),document.body.classList.toggle("night",r.night&&!r.soil)}function p(){if(!u)return;let S=zn("playArea"),v=S.offsetTop+S.clientHeight;for(let[y,A]of d){let w=n.project(y);if(!w){A.hidden=!0;continue}let R=Math.min(S.offsetLeft+S.clientWidth-A.offsetWidth/2-4,Math.max(S.offsetLeft+A.offsetWidth/2+4,w.x)),I=Math.min(v,Math.max(S.offsetTop+47,w.y));A.hidden=!1,A.style.transform="translate3d("+Math.round(R-A.offsetWidth/2)+"px,"+Math.round(I-53)+"px,0)"}}return h.onclick=()=>{if(u){f();return}h.setAttribute("aria-pressed","true"),u=!0,d=(r.soil?["flower","probe","can"]:["lamp","boat"]).map(S=>{let v=document.createElement("button");return v.textContent=g[S][0],v.onclick=()=>x(S),v.className="tag",c.append(v),[S,v]}),p(),s(560)},zn("night").onclick=()=>{let S=u;a(!r.night),m(),S&&h.click(),s(r.night?390:620)},{track:p,setup:m,clear:f}}function ml(n,t){let e=n.dataView.getUint16(93,!0);n.data[e]=n.pc&255,n.data[e-1]=n.pc>>8&255,n.pc22Bits&&(n.data[e-2]=n.pc>>16&255),n.dataView.setUint16(93,e-(n.pc22Bits?3:2),!0),n.data[95]&=127,n.cycles+=2,n.pc=t}var uf=256,df=128,Ys=class{constructor(t,e=8192){this.progMem=t,this.sramBytes=e,this.data=new Uint8Array(this.sramBytes+uf),this.data16=new Uint16Array(this.data.buffer),this.dataView=new DataView(this.data.buffer),this.progBytes=new Uint8Array(this.progMem.buffer),this.readHooks=[],this.writeHooks=[],this.pendingInterrupts=new Array(df),this.nextClockEvent=null,this.clockEventPool=[],this.pc22Bits=this.progBytes.length>131072,this.gpioPorts=new Set,this.gpioByPort=[],this.onWatchdogReset=()=>{},this.pc=0,this.cycles=0,this.nextInterrupt=-1,this.maxInterrupt=0,this.reset()}reset(){this.SP=this.data.length-1,this.pc=0,this.pendingInterrupts.fill(null),this.nextInterrupt=-1,this.nextClockEvent=null}readData(t){return t>=32&&this.readHooks[t]?this.readHooks[t](t):this.data[t]}writeData(t,e,i=255){let s=this.writeHooks[t];s&&s(e,this.data[t],t,i)||(this.data[t]=e)}get SP(){return this.dataView.getUint16(93,!0)}set SP(t){this.dataView.setUint16(93,t,!0)}get SREG(){return this.data[95]}get interruptsEnabled(){return!!(this.SREG&128)}setInterruptFlag(t){let{flagRegister:e,flagMask:i,enableRegister:s,enableMask:r}=t;t.inverseFlag?this.data[e]&=~i:this.data[e]|=i,this.data[s]&r&&this.queueInterrupt(t)}updateInterruptEnable(t,e){let{enableMask:i,flagRegister:s,flagMask:r,inverseFlag:a}=t;if(e&i){let o=this.data[s]&r;(a?!o:o)&&this.queueInterrupt(t)}else this.clearInterrupt(t,!1)}queueInterrupt(t){let{address:e}=t;this.pendingInterrupts[e]=t,(this.nextInterrupt===-1||this.nextInterrupt>e)&&(this.nextInterrupt=e),e>this.maxInterrupt&&(this.maxInterrupt=e)}clearInterrupt({address:t,flagRegister:e,flagMask:i},s=!0){s&&(this.data[e]&=~i);let{pendingInterrupts:r,maxInterrupt:a}=this;if(r[t]&&(r[t]=null,this.nextInterrupt===t)){this.nextInterrupt=-1;for(let o=t+1;o<=a;o++)if(r[o]){this.nextInterrupt=o;break}}}clearInterruptByFlag(t,e){let{flagRegister:i,flagMask:s}=t;e&s&&(this.data[i]&=~s,this.clearInterrupt(t))}addClockEvent(t,e){let{clockEventPool:i}=this;e=this.cycles+Math.max(1,e);let s=i.pop(),r=s??{cycles:e,callback:t,next:null};r.cycles=e,r.callback=t;let{nextClockEvent:a}=this,o=null;for(;a&&a.cycles<e;)o=a,a=a.next;return o?(o.next=r,r.next=a):(this.nextClockEvent=r,r.next=a),t}updateClockEvent(t,e){return this.clearClockEvent(t)?(this.addClockEvent(t,e),!0):!1}clearClockEvent(t){let{nextClockEvent:e}=this;if(!e)return!1;let{clockEventPool:i}=this,s=null;for(;e;){if(e.callback===t)return s?s.next=e.next:this.nextClockEvent=e.next,i.length<10&&i.push(e),!0;s=e,e=e.next}return!1}tick(){let{nextClockEvent:t}=this;t&&t.cycles<=this.cycles&&(t.callback(),this.nextClockEvent=t.next,this.clockEventPool.length<10&&this.clockEventPool.push(t));let{nextInterrupt:e}=this;if(this.interruptsEnabled&&e>=0){let i=this.pendingInterrupts[e];ml(this,i.address),i.constant||this.clearInterrupt(i)}}};function $s(n){return(n&65039)===36864||(n&65039)===37376||(n&65038)===37902||(n&65038)===37900}function gl(n){let t=n.progMem[n.pc];if((t&64512)===7168){let e=n.data[(t&496)>>4],i=n.data[t&15|(t&512)>>5],s=e+i+(n.data[95]&1),r=s&255;n.data[(t&496)>>4]=r;let a=n.data[95]&192;a|=r?0:2,a|=128&r?4:0,a|=(r^i)&(e^r)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=s&256?1:0,a|=1&(e&i|i&~r|~r&e)?32:0,n.data[95]=a}else if((t&64512)===3072){let e=n.data[(t&496)>>4],i=n.data[t&15|(t&512)>>5],s=e+i&255;n.data[(t&496)>>4]=s;let r=n.data[95]&192;r|=s?0:2,r|=128&s?4:0,r|=(s^i)&(s^e)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=e+i&256?1:0,r|=1&(e&i|i&~s|~s&e)?32:0,n.data[95]=r}else if((t&65280)===38400){let e=2*((t&48)>>4)+24,i=n.dataView.getUint16(e,!0),s=i+(t&15|(t&192)>>2)&65535;n.dataView.setUint16(e,s,!0);let r=n.data[95]&224;r|=s?0:2,r|=32768&s?4:0,r|=~i&s&32768?8:0,r|=r>>2&1^r>>3&1?16:0,r|=~s&i&32768?1:0,n.data[95]=r,n.cycles++}else if((t&64512)===8192){let e=n.data[(t&496)>>4]&n.data[t&15|(t&512)>>5];n.data[(t&496)>>4]=e;let i=n.data[95]&225;i|=e?0:2,i|=128&e?4:0,i|=i>>2&1^i>>3&1?16:0,n.data[95]=i}else if((t&61440)===28672){let e=n.data[((t&240)>>4)+16]&(t&15|(t&3840)>>4);n.data[((t&240)>>4)+16]=e;let i=n.data[95]&225;i|=e?0:2,i|=128&e?4:0,i|=i>>2&1^i>>3&1?16:0,n.data[95]=i}else if((t&65039)===37893){let e=n.data[(t&496)>>4],i=e>>>1|128&e;n.data[(t&496)>>4]=i;let s=n.data[95]&224;s|=i?0:2,s|=128&i?4:0,s|=e&1,s|=s>>2&1^s&1?8:0,s|=s>>2&1^s>>3&1?16:0,n.data[95]=s}else if((t&65423)===38024)n.data[95]&=~(1<<((t&112)>>4));else if((t&65032)===63488){let e=t&7,i=(t&496)>>4;n.data[i]=~(1<<e)&n.data[i]|(n.data[95]>>6&1)<<e}else if((t&64512)===62464)n.data[95]&1<<(t&7)||(n.pc=n.pc+(((t&504)>>3)-(t&512?64:0)),n.cycles++);else if((t&64512)===61440)n.data[95]&1<<(t&7)&&(n.pc=n.pc+(((t&504)>>3)-(t&512?64:0)),n.cycles++);else if((t&65423)===37896)n.data[95]|=1<<((t&112)>>4);else if((t&65032)===64e3){let e=n.data[(t&496)>>4],i=t&7;n.data[95]=n.data[95]&191|(e>>i&1?64:0)}else if((t&65038)===37902){let e=n.progMem[n.pc+1]|(t&1)<<16|(t&496)<<13,i=n.pc+2,s=n.dataView.getUint16(93,!0),{pc22Bits:r}=n;n.data[s]=255&i,n.data[s-1]=i>>8&255,r&&(n.data[s-2]=i>>16&255),n.dataView.setUint16(93,s-(r?3:2),!0),n.pc=e-1,n.cycles+=r?4:3}else if((t&65280)===38912){let e=t&248,i=t&7,s=n.readData((e>>3)+32),r=1<<i;n.writeData((e>>3)+32,s&~r,r)}else if((t&65039)===37888){let e=(t&496)>>4,i=255-n.data[e];n.data[e]=i;let s=n.data[95]&225|1;s|=i?0:2,s|=128&i?4:0,s|=s>>2&1^s>>3&1?16:0,n.data[95]=s}else if((t&64512)===5120){let e=n.data[(t&496)>>4],i=n.data[t&15|(t&512)>>5],s=e-i,r=n.data[95]&192;r|=s?0:2,r|=128&s?4:0,r|=((e^i)&(e^s)&128)!==0?8:0,r|=r>>2&1^r>>3&1?16:0,r|=i>e?1:0,r|=1&(~e&i|i&s|s&~e)?32:0,n.data[95]=r}else if((t&64512)===1024){let e=n.data[(t&496)>>4],i=n.data[t&15|(t&512)>>5],s=n.data[95],r=e-i-(s&1);s=s&192|(!r&&s>>1&1?2:0)|(i+(s&1)>e?1:0),s|=128&r?4:0,s|=(e^i)&(e^r)&128?8:0,s|=s>>2&1^s>>3&1?16:0,s|=1&(~e&i|i&r|r&~e)?32:0,n.data[95]=s}else if((t&61440)===12288){let e=n.data[((t&240)>>4)+16],i=t&15|(t&3840)>>4,s=e-i,r=n.data[95]&192;r|=s?0:2,r|=128&s?4:0,r|=(e^i)&(e^s)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=i>e?1:0,r|=1&(~e&i|i&s|s&~e)?32:0,n.data[95]=r}else if((t&64512)===4096){if(n.data[(t&496)>>4]===n.data[t&15|(t&512)>>5]){let e=n.progMem[n.pc+1],i=$s(e)?2:1;n.pc+=i,n.cycles+=i}}else if((t&65039)===37898){let e=n.data[(t&496)>>4],i=e-1;n.data[(t&496)>>4]=i;let s=n.data[95]&225;s|=i?0:2,s|=128&i?4:0,s|=e===128?8:0,s|=s>>2&1^s>>3&1?16:0,n.data[95]=s}else if(t===38169){let e=n.pc+1,i=n.dataView.getUint16(93,!0),s=n.data[92];n.data[i]=e&255,n.data[i-1]=e>>8&255,n.data[i-2]=e>>16&255,n.dataView.setUint16(93,i-3,!0),n.pc=(s<<16|n.dataView.getUint16(30,!0))-1,n.cycles+=3}else if(t===37913){let e=n.data[92];n.pc=(e<<16|n.dataView.getUint16(30,!0))-1,n.cycles++}else if(t===38360){let e=n.data[91];n.data[0]=n.progBytes[e<<16|n.dataView.getUint16(30,!0)],n.cycles+=2}else if((t&65039)===36870){let e=n.data[91];n.data[(t&496)>>4]=n.progBytes[e<<16|n.dataView.getUint16(30,!0)],n.cycles+=2}else if((t&65039)===36871){let e=n.data[91],i=n.dataView.getUint16(30,!0);n.data[(t&496)>>4]=n.progBytes[e<<16|i],n.dataView.setUint16(30,i+1,!0),i===65535&&(n.data[91]=(e+1)%(n.progBytes.length>>16)),n.cycles+=2}else if((t&64512)===9216){let e=n.data[(t&496)>>4]^n.data[t&15|(t&512)>>5];n.data[(t&496)>>4]=e;let i=n.data[95]&225;i|=e?0:2,i|=128&e?4:0,i|=i>>2&1^i>>3&1?16:0,n.data[95]=i}else if((t&65416)===776){let e=n.data[((t&112)>>4)+16],i=n.data[(t&7)+16],s=e*i<<1;n.dataView.setUint16(0,s,!0),n.data[95]=n.data[95]&252|(65535&s?0:2)|(e*i&32768?1:0),n.cycles++}else if((t&65416)===896){let e=n.dataView.getInt8(((t&112)>>4)+16),i=n.dataView.getInt8((t&7)+16),s=e*i<<1;n.dataView.setInt16(0,s,!0),n.data[95]=n.data[95]&252|(65535&s?0:2)|(e*i&32768?1:0),n.cycles++}else if((t&65416)===904){let e=n.dataView.getInt8(((t&112)>>4)+16),i=n.data[(t&7)+16],s=e*i<<1;n.dataView.setInt16(0,s,!0),n.data[95]=n.data[95]&252|(65535&s?2:0)|(e*i&32768?1:0),n.cycles++}else if(t===38153){let e=n.pc+1,i=n.dataView.getUint16(93,!0),{pc22Bits:s}=n;n.data[i]=e&255,n.data[i-1]=e>>8&255,s&&(n.data[i-2]=e>>16&255),n.dataView.setUint16(93,i-(s?3:2),!0),n.pc=n.dataView.getUint16(30,!0)-1,n.cycles+=s?3:2}else if(t===37897)n.pc=n.dataView.getUint16(30,!0)-1,n.cycles++;else if((t&63488)===45056){let e=n.readData((t&15|(t&1536)>>5)+32);n.data[(t&496)>>4]=e}else if((t&65039)===37891){let e=n.data[(t&496)>>4],i=e+1&255;n.data[(t&496)>>4]=i;let s=n.data[95]&225;s|=i?0:2,s|=128&i?4:0,s|=e===127?8:0,s|=s>>2&1^s>>3&1?16:0,n.data[95]=s}else if((t&65038)===37900)n.pc=(n.progMem[n.pc+1]|(t&1)<<16|(t&496)<<13)-1,n.cycles+=2;else if((t&65039)===37382){let e=(t&496)>>4,i=n.data[e],s=n.readData(n.dataView.getUint16(30,!0));n.writeData(n.dataView.getUint16(30,!0),s&255-i),n.data[e]=s}else if((t&65039)===37381){let e=(t&496)>>4,i=n.data[e],s=n.readData(n.dataView.getUint16(30,!0));n.writeData(n.dataView.getUint16(30,!0),s|i),n.data[e]=s}else if((t&65039)===37383){let e=n.data[(t&496)>>4],i=n.readData(n.dataView.getUint16(30,!0));n.writeData(n.dataView.getUint16(30,!0),e^i),n.data[(t&496)>>4]=i}else if((t&61440)===57344)n.data[((t&240)>>4)+16]=t&15|(t&3840)>>4;else if((t&65039)===36864){n.cycles++;let e=n.readData(n.progMem[n.pc+1]);n.data[(t&496)>>4]=e,n.pc++}else if((t&65039)===36876)n.cycles++,n.data[(t&496)>>4]=n.readData(n.dataView.getUint16(26,!0));else if((t&65039)===36877){let e=n.dataView.getUint16(26,!0);n.cycles++,n.data[(t&496)>>4]=n.readData(e),n.dataView.setUint16(26,e+1,!0)}else if((t&65039)===36878){let e=n.dataView.getUint16(26,!0)-1;n.dataView.setUint16(26,e,!0),n.cycles++,n.data[(t&496)>>4]=n.readData(e)}else if((t&65039)===32776)n.cycles++,n.data[(t&496)>>4]=n.readData(n.dataView.getUint16(28,!0));else if((t&65039)===36873){let e=n.dataView.getUint16(28,!0);n.cycles++,n.data[(t&496)>>4]=n.readData(e),n.dataView.setUint16(28,e+1,!0)}else if((t&65039)===36874){let e=n.dataView.getUint16(28,!0)-1;n.dataView.setUint16(28,e,!0),n.cycles++,n.data[(t&496)>>4]=n.readData(e)}else if((t&53768)===32776&&t&7|(t&3072)>>7|(t&8192)>>8)n.cycles++,n.data[(t&496)>>4]=n.readData(n.dataView.getUint16(28,!0)+(t&7|(t&3072)>>7|(t&8192)>>8));else if((t&65039)===32768)n.cycles++,n.data[(t&496)>>4]=n.readData(n.dataView.getUint16(30,!0));else if((t&65039)===36865){let e=n.dataView.getUint16(30,!0);n.cycles++,n.data[(t&496)>>4]=n.readData(e),n.dataView.setUint16(30,e+1,!0)}else if((t&65039)===36866){let e=n.dataView.getUint16(30,!0)-1;n.dataView.setUint16(30,e,!0),n.cycles++,n.data[(t&496)>>4]=n.readData(e)}else if((t&53768)===32768&&t&7|(t&3072)>>7|(t&8192)>>8)n.cycles++,n.data[(t&496)>>4]=n.readData(n.dataView.getUint16(30,!0)+(t&7|(t&3072)>>7|(t&8192)>>8));else if(t===38344)n.data[0]=n.progBytes[n.dataView.getUint16(30,!0)],n.cycles+=2;else if((t&65039)===36868)n.data[(t&496)>>4]=n.progBytes[n.dataView.getUint16(30,!0)],n.cycles+=2;else if((t&65039)===36869){let e=n.dataView.getUint16(30,!0);n.data[(t&496)>>4]=n.progBytes[e],n.dataView.setUint16(30,e+1,!0),n.cycles+=2}else if((t&65039)===37894){let e=n.data[(t&496)>>4],i=e>>>1;n.data[(t&496)>>4]=i;let s=n.data[95]&224;s|=i?0:2,s|=e&1,s|=s>>2&1^s&1?8:0,s|=s>>2&1^s>>3&1?16:0,n.data[95]=s}else if((t&64512)===11264)n.data[(t&496)>>4]=n.data[t&15|(t&512)>>5];else if((t&65280)===256){let e=2*(t&15),i=2*((t&240)>>4);n.data[i]=n.data[e],n.data[i+1]=n.data[e+1]}else if((t&64512)===39936){let e=n.data[(t&496)>>4]*n.data[t&15|(t&512)>>5];n.dataView.setUint16(0,e,!0),n.data[95]=n.data[95]&252|(65535&e?0:2)|(32768&e?1:0),n.cycles++}else if((t&65280)===512){let e=n.dataView.getInt8(((t&240)>>4)+16)*n.dataView.getInt8((t&15)+16);n.dataView.setInt16(0,e,!0),n.data[95]=n.data[95]&252|(65535&e?0:2)|(32768&e?1:0),n.cycles++}else if((t&65416)===768){let e=n.dataView.getInt8(((t&112)>>4)+16)*n.data[(t&7)+16];n.dataView.setInt16(0,e,!0),n.data[95]=n.data[95]&252|(65535&e?0:2)|(32768&e?1:0),n.cycles++}else if((t&65039)===37889){let e=(t&496)>>4,i=n.data[e],s=0-i;n.data[e]=s;let r=n.data[95]&192;r|=s?0:2,r|=128&s?4:0,r|=s===128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=s?1:0,r|=1&(s|i)?32:0,n.data[95]=r}else if(t!==0){if((t&64512)===10240){let e=n.data[(t&496)>>4]|n.data[t&15|(t&512)>>5];n.data[(t&496)>>4]=e;let i=n.data[95]&225;i|=e?0:2,i|=128&e?4:0,i|=i>>2&1^i>>3&1?16:0,n.data[95]=i}else if((t&61440)===24576){let e=n.data[((t&240)>>4)+16]|(t&15|(t&3840)>>4);n.data[((t&240)>>4)+16]=e;let i=n.data[95]&225;i|=e?0:2,i|=128&e?4:0,i|=i>>2&1^i>>3&1?16:0,n.data[95]=i}else if((t&63488)===47104)n.writeData((t&15|(t&1536)>>5)+32,n.data[(t&496)>>4]);else if((t&65039)===36879){let e=n.dataView.getUint16(93,!0)+1;n.dataView.setUint16(93,e,!0),n.data[(t&496)>>4]=n.data[e],n.cycles++}else if((t&65039)===37391){let e=n.dataView.getUint16(93,!0);n.data[e]=n.data[(t&496)>>4],n.dataView.setUint16(93,e-1,!0),n.cycles++}else if((t&61440)===53248){let e=(t&2047)-(t&2048?2048:0),i=n.pc+1,s=n.dataView.getUint16(93,!0),{pc22Bits:r}=n;n.data[s]=255&i,n.data[s-1]=i>>8&255,r&&(n.data[s-2]=i>>16&255),n.dataView.setUint16(93,s-(r?3:2),!0),n.pc+=e,n.cycles+=r?3:2}else if(t===38152){let{pc22Bits:e}=n,i=n.dataView.getUint16(93,!0)+(e?3:2);n.dataView.setUint16(93,i,!0),n.pc=(n.data[i-1]<<8)+n.data[i]-1,e&&(n.pc|=n.data[i-2]<<16),n.cycles+=e?4:3}else if(t===38168){let{pc22Bits:e}=n,i=n.dataView.getUint16(93,!0)+(e?3:2);n.dataView.setUint16(93,i,!0),n.pc=(n.data[i-1]<<8)+n.data[i]-1,e&&(n.pc|=n.data[i-2]<<16),n.cycles+=e?4:3,n.data[95]|=128}else if((t&61440)===49152)n.pc=n.pc+((t&2047)-(t&2048?2048:0)),n.cycles++;else if((t&65039)===37895){let e=n.data[(t&496)>>4],i=e>>>1|(n.data[95]&1)<<7;n.data[(t&496)>>4]=i;let s=n.data[95]&224;s|=i?0:2,s|=128&i?4:0,s|=1&e?1:0,s|=s>>2&1^s&1?8:0,s|=s>>2&1^s>>3&1?16:0,n.data[95]=s}else if((t&64512)===2048){let e=n.data[(t&496)>>4],i=n.data[t&15|(t&512)>>5],s=n.data[95],r=e-i-(s&1);n.data[(t&496)>>4]=r,s=s&192|(!r&&s>>1&1?2:0)|(i+(s&1)>e?1:0),s|=128&r?4:0,s|=(e^i)&(e^r)&128?8:0,s|=s>>2&1^s>>3&1?16:0,s|=1&(~e&i|i&r|r&~e)?32:0,n.data[95]=s}else if((t&61440)===16384){let e=n.data[((t&240)>>4)+16],i=t&15|(t&3840)>>4,s=n.data[95],r=e-i-(s&1);n.data[((t&240)>>4)+16]=r,s=s&192|(!r&&s>>1&1?2:0)|(i+(s&1)>e?1:0),s|=128&r?4:0,s|=(e^i)&(e^r)&128?8:0,s|=s>>2&1^s>>3&1?16:0,s|=1&(~e&i|i&r|r&~e)?32:0,n.data[95]=s}else if((t&65280)===39424){let e=((t&248)>>3)+32,i=1<<(t&7);n.writeData(e,n.readData(e)|i,i),n.cycles++}else if((t&65280)===39168){if(!(n.readData(((t&248)>>3)+32)&1<<(t&7))){let i=n.progMem[n.pc+1],s=$s(i)?2:1;n.cycles+=s,n.pc+=s}}else if((t&65280)===39680){if(n.readData(((t&248)>>3)+32)&1<<(t&7)){let i=n.progMem[n.pc+1],s=$s(i)?2:1;n.cycles+=s,n.pc+=s}}else if((t&65280)===38656){let e=2*((t&48)>>4)+24,i=n.dataView.getUint16(e,!0),s=t&15|(t&192)>>2,r=i-s;n.dataView.setUint16(e,r,!0);let a=n.data[95]&192;a|=r?0:2,a|=32768&r?4:0,a|=i&~r&32768?8:0,a|=a>>2&1^a>>3&1?16:0,a|=s>i?1:0,a|=1&(~i&s|s&r|r&~i)?32:0,n.data[95]=a,n.cycles++}else if((t&65032)===64512){if(!(n.data[(t&496)>>4]&1<<(t&7))){let e=n.progMem[n.pc+1],i=$s(e)?2:1;n.cycles+=i,n.pc+=i}}else if((t&65032)===65024){if(n.data[(t&496)>>4]&1<<(t&7)){let e=n.progMem[n.pc+1],i=$s(e)?2:1;n.cycles+=i,n.pc+=i}}else if(t!==38280){if(t!==38376){if(t!==38392){if((t&65039)===37376){let e=n.data[(t&496)>>4],i=n.progMem[n.pc+1];n.writeData(i,e),n.pc++,n.cycles++}else if((t&65039)===37388)n.writeData(n.dataView.getUint16(26,!0),n.data[(t&496)>>4]),n.cycles++;else if((t&65039)===37389){let e=n.dataView.getUint16(26,!0);n.writeData(e,n.data[(t&496)>>4]),n.dataView.setUint16(26,e+1,!0),n.cycles++}else if((t&65039)===37390){let e=n.data[(t&496)>>4],i=n.dataView.getUint16(26,!0)-1;n.dataView.setUint16(26,i,!0),n.writeData(i,e),n.cycles++}else if((t&65039)===33288)n.writeData(n.dataView.getUint16(28,!0),n.data[(t&496)>>4]),n.cycles++;else if((t&65039)===37385){let e=n.data[(t&496)>>4],i=n.dataView.getUint16(28,!0);n.writeData(i,e),n.dataView.setUint16(28,i+1,!0),n.cycles++}else if((t&65039)===37386){let e=n.data[(t&496)>>4],i=n.dataView.getUint16(28,!0)-1;n.dataView.setUint16(28,i,!0),n.writeData(i,e),n.cycles++}else if((t&53768)===33288&&t&7|(t&3072)>>7|(t&8192)>>8)n.writeData(n.dataView.getUint16(28,!0)+(t&7|(t&3072)>>7|(t&8192)>>8),n.data[(t&496)>>4]),n.cycles++;else if((t&65039)===33280)n.writeData(n.dataView.getUint16(30,!0),n.data[(t&496)>>4]),n.cycles++;else if((t&65039)===37377){let e=n.dataView.getUint16(30,!0);n.writeData(e,n.data[(t&496)>>4]),n.dataView.setUint16(30,e+1,!0),n.cycles++}else if((t&65039)===37378){let e=n.data[(t&496)>>4],i=n.dataView.getUint16(30,!0)-1;n.dataView.setUint16(30,i,!0),n.writeData(i,e),n.cycles++}else if((t&53768)===33280&&t&7|(t&3072)>>7|(t&8192)>>8)n.writeData(n.dataView.getUint16(30,!0)+(t&7|(t&3072)>>7|(t&8192)>>8),n.data[(t&496)>>4]),n.cycles++;else if((t&64512)===6144){let e=n.data[(t&496)>>4],i=n.data[t&15|(t&512)>>5],s=e-i;n.data[(t&496)>>4]=s;let r=n.data[95]&192;r|=s?0:2,r|=128&s?4:0,r|=(e^i)&(e^s)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=i>e?1:0,r|=1&(~e&i|i&s|s&~e)?32:0,n.data[95]=r}else if((t&61440)===20480){let e=n.data[((t&240)>>4)+16],i=t&15|(t&3840)>>4,s=e-i;n.data[((t&240)>>4)+16]=s;let r=n.data[95]&192;r|=s?0:2,r|=128&s?4:0,r|=(e^i)&(e^s)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=i>e?1:0,r|=1&(~e&i|i&s|s&~e)?32:0,n.data[95]=r}else if((t&65039)===37890){let e=(t&496)>>4,i=n.data[e];n.data[e]=(15&i)<<4|(240&i)>>>4}else if(t===38312)n.onWatchdogReset();else if((t&65039)===37380){let e=(t&496)>>4,i=n.data[e],s=n.data[n.dataView.getUint16(30,!0)];n.data[n.dataView.getUint16(30,!0)]=i,n.data[e]=s}}}}}n.pc=(n.pc+1)%n.progMem.length,n.cycles++}var Fi;(function(n){n[n.AVCC=0]="AVCC",n[n.AREF=1]="AREF",n[n.Internal1V1=2]="Internal1V1",n[n.Internal2V56=3]="Internal2V56",n[n.Reserved=4]="Reserved"})(Fi||(Fi={}));var Ye;(function(n){n[n.SingleEnded=0]="SingleEnded",n[n.Differential=1]="Differential",n[n.Constant=2]="Constant",n[n.Temperature=3]="Temperature"})(Ye||(Ye={}));var Sh={0:{type:Ye.SingleEnded,channel:0},1:{type:Ye.SingleEnded,channel:1},2:{type:Ye.SingleEnded,channel:2},3:{type:Ye.SingleEnded,channel:3},4:{type:Ye.SingleEnded,channel:4},5:{type:Ye.SingleEnded,channel:5},6:{type:Ye.SingleEnded,channel:6},7:{type:Ye.SingleEnded,channel:7},8:{type:Ye.Temperature},14:{type:Ye.Constant,voltage:1.1},15:{type:Ye.Constant,voltage:0}},Zx={type:Ye.Constant,voltage:0},Eh={ADMUX:124,ADCSRA:122,ADCSRB:123,ADCL:120,ADCH:121,DIDR0:126,adcInterrupt:42,numChannels:8,muxInputMask:15,muxChannels:Sh,adcReferences:[Fi.AREF,Fi.AVCC,Fi.Reserved,Fi.Internal1V1]};var ff=2,pf=4,mf=8,gf=16,xf=32,Qx=ff|pf|mf|gf|xf;var bh={EICR:105,EIMSK:61,EIFR:60,index:0,iscOffset:0,interrupt:2},Ch={EICR:105,EIMSK:61,EIFR:60,index:1,iscOffset:2,interrupt:4},Th={PCIE:0,PCICR:104,PCIFR:59,PCMSK:107,pinChangeInterrupt:6,mask:255,offset:0};var wh={PCIE:2,PCICR:104,PCIFR:59,PCMSK:109,pinChangeInterrupt:10,mask:255,offset:0};var ai={PIN:35,DDR:36,PORT:37,pinChange:Th,externalInterrupts:[]};var Ui={PIN:41,DDR:42,PORT:43,pinChange:wh,externalInterrupts:[null,null,bh,Ch]};var Di;(function(n){n[n.Low=0]="Low",n[n.High=1]="High",n[n.Input=2]="Input",n[n.InputPullUp=3]="InputPullUp"})(Di||(Di={}));var ue;(function(n){n[n.None=0]="None",n[n.Enable=1]="Enable",n[n.Set=2]="Set",n[n.Clear=3]="Clear",n[n.Toggle=4]="Toggle"})(ue||(ue={}));var Pi;(function(n){n[n.LowLevel=0]="LowLevel",n[n.Change=1]="Change",n[n.FallingEdge=2]="FallingEdge",n[n.RisingEdge=3]="RisingEdge"})(Pi||(Pi={}));var Zs=class{constructor(t,e){var i,s,r,a;this.cpu=t,this.portConfig=e,this.externalClockListeners=[],this.listeners=[],this.pinValue=0,this.overrideMask=255,this.overrideValue=0,this.lastValue=0,this.lastDdr=0,this.lastPin=0,this.openCollector=0,t.gpioPorts.add(this),t.gpioByPort[e.PORT]=this,t.writeHooks[e.DDR]=u=>{let f=t.data[e.PORT];return t.data[e.DDR]=u,this.writeGpio(f,u),this.updatePinRegister(u),!0},t.writeHooks[e.PORT]=u=>{let f=t.data[e.DDR];return t.data[e.PORT]=u,this.writeGpio(u,f),this.updatePinRegister(f),!0},t.writeHooks[e.PIN]=(u,f,g,x)=>{let m=t.data[e.PORT],p=t.data[e.DDR],S=m^u&x;return t.data[e.PORT]=S,this.writeGpio(S,p),this.updatePinRegister(p),!0};let{externalInterrupts:o}=e;this.externalInts=o.map(u=>u?{address:u.interrupt,flagRegister:u.EIFR,flagMask:1<<u.index,enableRegister:u.EIMSK,enableMask:1<<u.index}:null);let l=new Set(o.map(u=>u?.EICR));for(let u of l)this.attachInterruptHook(u||0);let c=(s=(i=o.find(u=>u&&u.EIMSK))===null||i===void 0?void 0:i.EIMSK)!==null&&s!==void 0?s:0;this.attachInterruptHook(c,"mask");let h=(a=(r=o.find(u=>u&&u.EIFR))===null||r===void 0?void 0:r.EIFR)!==null&&a!==void 0?a:0;this.attachInterruptHook(h,"flag");let{pinChange:d}=e;if(this.PCINT=d?{address:d.pinChangeInterrupt,flagRegister:d.PCIFR,flagMask:1<<d.PCIE,enableRegister:d.PCICR,enableMask:1<<d.PCIE}:null,d){let{PCIFR:u,PCMSK:f}=d;t.writeHooks[u]=g=>{for(let x of this.cpu.gpioPorts){let{PCINT:m}=x;m&&t.clearInterruptByFlag(m,g)}return!0},t.writeHooks[f]=g=>{t.data[f]=g;for(let x of this.cpu.gpioPorts){let{PCINT:m}=x;m&&t.updateInterruptEnable(m,g)}return!0}}}addListener(t){this.listeners.push(t)}removeListener(t){this.listeners=this.listeners.filter(e=>e!==t)}pinState(t){let e=this.cpu.data[this.portConfig.DDR],i=this.cpu.data[this.portConfig.PORT],s=1<<t,r=i&s?Di.InputPullUp:Di.Input,a=this.openCollector&s?r:Di.High;return e&s?this.lastValue&s?a:Di.Low:r}setPin(t,e){let i=1<<t;this.pinValue&=~i,e&&(this.pinValue|=i),this.updatePinRegister(this.cpu.data[this.portConfig.DDR])}timerOverridePin(t,e){let{cpu:i,portConfig:s}=this,r=1<<t;if(e===ue.None)this.overrideMask|=r,this.overrideValue&=~r;else switch(this.overrideMask&=~r,e){case ue.Enable:this.overrideValue&=~r,this.overrideValue|=i.data[s.PORT]&r;break;case ue.Set:this.overrideValue|=r;break;case ue.Clear:this.overrideValue&=~r;break;case ue.Toggle:this.overrideValue^=r;break}let a=i.data[s.DDR];this.writeGpio(i.data[s.PORT],a),this.updatePinRegister(a)}updatePinRegister(t){var e,i;let s=this.pinValue&~t|this.lastValue&t;if(this.cpu.data[this.portConfig.PIN]=s,this.lastPin!==s){for(let r=0;r<8;r++)if((s&1<<r)!==(this.lastPin&1<<r)){let a=!!(s&1<<r);this.toggleInterrupt(r,a),(i=(e=this.externalClockListeners)[r])===null||i===void 0||i.call(e,a)}this.lastPin=s}}toggleInterrupt(t,e){let{cpu:i,portConfig:s,externalInts:r,PCINT:a}=this,{externalInterrupts:o,pinChange:l}=s,c=o[t],h=r[t];if(h&&c){let{EIMSK:d,index:u,EICR:f,iscOffset:g}=c;if(i.data[d]&1<<u){let x=i.data[f]>>g&3,m=!1;switch(h.constant=!1,x){case Pi.LowLevel:m=!e,h.constant=!0;break;case Pi.Change:m=!0;break;case Pi.FallingEdge:m=!e;break;case Pi.RisingEdge:m=e;break}m?i.setInterruptFlag(h):h.constant&&i.clearInterrupt(h,!0)}}if(l&&a&&l.mask&1<<t){let{PCMSK:d}=l;i.data[d]&1<<t+l.offset&&i.setInterruptFlag(a)}}attachInterruptHook(t,e="other"){if(!t)return;let{cpu:i}=this;i.writeHooks[t]=s=>{e!=="flag"&&(i.data[t]=s);for(let r of i.gpioPorts){for(let a of r.externalInts)a&&e==="mask"&&i.updateInterruptEnable(a,s),a&&!a.constant&&e==="flag"&&i.clearInterruptByFlag(a,s);r.checkExternalInterrupts()}return!0}}checkExternalInterrupts(){let{cpu:t}=this,{externalInterrupts:e}=this.portConfig;for(let i=0;i<8;i++){let s=e[i];if(!s)continue;let r=!!(this.lastPin&1<<i),{EIFR:a,EIMSK:o,index:l,EICR:c,iscOffset:h,interrupt:d}=s;if(!(t.data[o]&1<<l)||r)continue;(t.data[c]>>h&3)===Pi.LowLevel&&t.queueInterrupt({address:d,flagRegister:a,flagMask:1<<l,enableRegister:o,enableMask:1<<l,constant:!0})}}writeGpio(t,e){let i=(t&this.overrideMask|this.overrideValue)&e|t&~e,s=this.lastValue;if(i!==s||e!==this.lastDdr){this.lastValue=i,this.lastDdr=e;for(let r of this.listeners)r(i,s)}}};var Ih={0:0,1:1,2:8,3:64,4:256,5:1024,6:0,7:0},Ks;(function(n){n[n.FallingEdge=6]="FallingEdge",n[n.RisingEdge=7]="RisingEdge"})(Ks||(Ks={}));var _l={TOV:1,OCFA:2,OCFB:4,OCFC:0,TOIE:1,OCIEA:2,OCIEB:4,OCIEC:0},yl=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:28,compBInterrupt:30,compCInterrupt:0,ovfInterrupt:32,TIFR:53,OCRA:71,OCRB:72,OCRC:0,ICR:0,TCNT:70,TCCRA:68,TCCRB:69,TCCRC:0,TIMSK:110,dividers:Ih,compPortA:Ui.PORT,compPinA:6,compPortB:Ui.PORT,compPinB:5,compPortC:0,compPinC:0,externalClockPort:Ui.PORT,externalClockPin:4},_l),_f=Object.assign({bits:16,captureInterrupt:20,compAInterrupt:22,compBInterrupt:24,compCInterrupt:0,ovfInterrupt:26,TIFR:54,OCRA:136,OCRB:138,OCRC:0,ICR:134,TCNT:132,TCCRA:128,TCCRB:129,TCCRC:130,TIMSK:111,dividers:Ih,compPortA:ai.PORT,compPinA:1,compPortB:ai.PORT,compPinB:2,compPortC:0,compPinC:0,externalClockPort:Ui.PORT,externalClockPin:5},_l),yf=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:14,compBInterrupt:16,compCInterrupt:0,ovfInterrupt:18,TIFR:55,OCRA:179,OCRB:180,OCRC:0,ICR:0,TCNT:178,TCCRA:176,TCCRB:177,TCCRC:0,TIMSK:112,dividers:{0:0,1:1,2:8,3:32,4:64,5:128,6:256,7:1024},compPortA:ai.PORT,compPinA:3,compPortB:Ui.PORT,compPinB:3,compPortC:0,compPinC:0,externalClockPort:0,externalClockPin:0},_l),ss;(function(n){n[n.Normal=0]="Normal",n[n.PWMPhaseCorrect=1]="PWMPhaseCorrect",n[n.CTC=2]="CTC",n[n.FastPWM=3]="FastPWM",n[n.PWMPhaseFrequencyCorrect=4]="PWMPhaseFrequencyCorrect",n[n.Reserved=5]="Reserved"})(ss||(ss={}));var de;(function(n){n[n.Max=0]="Max",n[n.Top=1]="Top",n[n.Bottom=2]="Bottom"})(de||(de={}));var ee;(function(n){n[n.Immediate=0]="Immediate",n[n.Top=1]="Top",n[n.Bottom=2]="Bottom"})(ee||(ee={}));var Hn=1,is=2,Bi=1,{Normal:vl,PWMPhaseCorrect:An,CTC:sa,FastPWM:Rn,Reserved:xl,PWMPhaseFrequencyCorrect:Js}=ss,vf=[[vl,255,ee.Immediate,de.Max,0],[An,255,ee.Top,de.Bottom,0],[sa,Hn,ee.Immediate,de.Max,0],[Rn,255,ee.Bottom,de.Max,0],[xl,255,ee.Immediate,de.Max,0],[An,Hn,ee.Top,de.Bottom,Bi],[xl,255,ee.Immediate,de.Max,0],[Rn,Hn,ee.Bottom,de.Top,Bi]],Mf=[[vl,65535,ee.Immediate,de.Max,0],[An,255,ee.Top,de.Bottom,0],[An,511,ee.Top,de.Bottom,0],[An,1023,ee.Top,de.Bottom,0],[sa,Hn,ee.Immediate,de.Max,0],[Rn,255,ee.Bottom,de.Top,0],[Rn,511,ee.Bottom,de.Top,0],[Rn,1023,ee.Bottom,de.Top,0],[Js,is,ee.Bottom,de.Bottom,0],[Js,Hn,ee.Bottom,de.Bottom,Bi],[An,is,ee.Top,de.Bottom,0],[An,Hn,ee.Top,de.Bottom,Bi],[sa,is,ee.Immediate,de.Max,0],[xl,65535,ee.Immediate,de.Max,0],[Rn,is,ee.Bottom,de.Top,Bi],[Rn,Hn,ee.Bottom,de.Top,Bi]];function Sf(n){switch(n){case 1:return ue.Toggle;case 2:return ue.Clear;case 3:return ue.Set;default:return ue.Enable}}var Ah=128,Rh=64,Ef=32,Qs=class{constructor(t,e){if(this.cpu=t,this.config=e,this.MAX=this.config.bits===16?65535:255,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.hasOCRC=this.config.OCRC>0,this.ocrC=0,this.nextOcrC=0,this.ocrUpdateMode=ee.Immediate,this.tovUpdateMode=de.Max,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.updateDivider=!1,this.countingUp=!0,this.divider=0,this.externalClockRisingEdge=!1,this.highByteTemp=0,this.OVF={address:this.config.ovfInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.TOV,enableRegister:this.config.TIMSK,enableMask:this.config.TOIE},this.OCFA={address:this.config.compAInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFA,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEA},this.OCFB={address:this.config.compBInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFB,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEB},this.OCFC={address:this.config.compCInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFC,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEC},this.count=(i=!0,s=!1)=>{let{divider:r,lastCycle:a,cpu:o}=this,{cycles:l}=o,c=l-a;if(r&&c>=r||s){let h=s?1:Math.floor(c/r);this.lastCycle+=h*r;let d=this.tcnt,{timerMode:u,TOP:f}=this,g=u===An||u===Js,x=g?this.phasePwmCount(d,h):(d+h)%(f+1),m=d+h>f;if(this.tcntUpdated||(this.tcnt=x,g||this.timerUpdated(x,d)),!g){if(u===Rn&&m){let{compA:p,compB:S}=this;p&&this.updateCompPin(p,"A",!0),S&&this.updateCompPin(S,"B",!0)}this.ocrUpdateMode==ee.Bottom&&m&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC),m&&(this.tovUpdateMode==de.Top||f===this.MAX)&&o.setInterruptFlag(this.OVF)}}if(this.tcntUpdated&&(this.tcnt=this.tcntNext,this.tcntUpdated=!1,(this.tcnt===0&&this.ocrUpdateMode===ee.Bottom||this.tcnt===this.TOP&&this.ocrUpdateMode===ee.Top)&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC)),this.updateDivider){let{CS:h}=this,{externalClockPin:d}=this.config,u=this.config.dividers[h];this.lastCycle=u?this.cpu.cycles:0,this.updateDivider=!1,this.divider=u,this.config.externalClockPort&&!this.externalClockPort&&(this.externalClockPort=this.cpu.gpioByPort[this.config.externalClockPort]),this.externalClockPort&&(this.externalClockPort.externalClockListeners[d]=null),u?o.addClockEvent(this.count,this.lastCycle+u-o.cycles):this.externalClockPort&&(h===Ks.FallingEdge||h===Ks.RisingEdge)&&(this.externalClockPort.externalClockListeners[d]=this.externalClockCallback,this.externalClockRisingEdge=h===Ks.RisingEdge);return}i&&r&&o.addClockEvent(this.count,this.lastCycle+r-o.cycles)},this.externalClockCallback=i=>{i===this.externalClockRisingEdge&&this.count(!1,!0)},this.updateWGMConfig(),this.cpu.readHooks[e.TCNT]=i=>(this.count(!1),this.config.bits===16&&(this.cpu.data[i+1]=this.tcnt>>8),this.cpu.data[i]=this.tcnt&255),this.cpu.writeHooks[e.TCNT]=i=>{this.tcntNext=this.highByteTemp<<8|i,this.countingUp=!0,this.tcntUpdated=!0,this.cpu.updateClockEvent(this.count,0),this.divider&&this.timerUpdated(this.tcntNext,this.tcntNext)},this.cpu.writeHooks[e.OCRA]=i=>{this.nextOcrA=this.highByteTemp<<8|i,this.ocrUpdateMode===ee.Immediate&&(this.ocrA=this.nextOcrA)},this.cpu.writeHooks[e.OCRB]=i=>{this.nextOcrB=this.highByteTemp<<8|i,this.ocrUpdateMode===ee.Immediate&&(this.ocrB=this.nextOcrB)},this.hasOCRC&&(this.cpu.writeHooks[e.OCRC]=i=>{this.nextOcrC=this.highByteTemp<<8|i,this.ocrUpdateMode===ee.Immediate&&(this.ocrC=this.nextOcrC)}),this.config.bits===16){this.cpu.writeHooks[e.ICR]=r=>{this.icr=this.highByteTemp<<8|r};let i=r=>{this.highByteTemp=r},s=(r,a,o)=>(this.highByteTemp=r&this.ocrMask>>8,t.data[o]=this.highByteTemp,!0);this.cpu.writeHooks[e.TCNT+1]=i,this.cpu.writeHooks[e.OCRA+1]=s,this.cpu.writeHooks[e.OCRB+1]=s,this.hasOCRC&&(this.cpu.writeHooks[e.OCRC+1]=s),this.cpu.writeHooks[e.ICR+1]=i}t.writeHooks[e.TCCRA]=i=>(this.cpu.data[e.TCCRA]=i,this.updateWGMConfig(),!0),t.writeHooks[e.TCCRB]=i=>(e.TCCRC||(this.checkForceCompare(i),i&=~(Ah|Rh)),this.cpu.data[e.TCCRB]=i,this.updateDivider=!0,this.cpu.clearClockEvent(this.count),this.cpu.addClockEvent(this.count,0),this.updateWGMConfig(),!0),e.TCCRC&&(t.writeHooks[e.TCCRC]=i=>{this.checkForceCompare(i)}),t.writeHooks[e.TIFR]=i=>(this.cpu.data[e.TIFR]=i,this.cpu.clearInterruptByFlag(this.OVF,i),this.cpu.clearInterruptByFlag(this.OCFA,i),this.cpu.clearInterruptByFlag(this.OCFB,i),!0),t.writeHooks[e.TIMSK]=i=>{this.cpu.updateInterruptEnable(this.OVF,i),this.cpu.updateInterruptEnable(this.OCFA,i),this.cpu.updateInterruptEnable(this.OCFB,i)}}reset(){this.divider=0,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.ocrC=0,this.nextOcrC=0,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.countingUp=!1,this.updateDivider=!0}get TCCRA(){return this.cpu.data[this.config.TCCRA]}get TCCRB(){return this.cpu.data[this.config.TCCRB]}get TIMSK(){return this.cpu.data[this.config.TIMSK]}get CS(){return this.TCCRB&7}get WGM(){let t=this.config.bits===16?24:8;return(this.TCCRB&t)>>1|this.TCCRA&3}get TOP(){switch(this.topValue){case Hn:return this.ocrA;case is:return this.icr;default:return this.topValue}}get ocrMask(){switch(this.topValue){case Hn:case is:return 65535;default:return this.topValue}}get debugTCNT(){return this.tcnt}updateWGMConfig(){let{config:t,WGM:e}=this,i=t.bits===16?Mf:vf,s=this.cpu.data[t.TCCRA],[r,a,o,l,c]=i[e];this.timerMode=r,this.topValue=a,this.ocrUpdateMode=o,this.tovUpdateMode=l;let h=r===Rn||r===An||r===Js,d=this.compA;this.compA=s>>6&3,this.compA===1&&h&&!(c&Bi)&&(this.compA=0),!!d!=!!this.compA&&this.updateCompA(this.compA?ue.Enable:ue.None);let u=this.compB;if(this.compB=s>>4&3,this.compB===1&&h&&(this.compB=0),!!u!=!!this.compB&&this.updateCompB(this.compB?ue.Enable:ue.None),this.hasOCRC){let f=this.compC;this.compC=s>>2&3,this.compC===1&&h&&(this.compC=0),!!f!=!!this.compC&&this.updateCompC(this.compC?ue.Enable:ue.None)}}phasePwmCount(t,e){let{ocrA:i,ocrB:s,ocrC:r,hasOCRC:a,TOP:o,MAX:l,tcntUpdated:c}=this;for(!t&&!o&&(e=0,this.ocrUpdateMode===ee.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC));e>0;)this.countingUp?(t++,t===o&&!c&&(this.countingUp=!1,this.ocrUpdateMode===ee.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))):(t--,!t&&!c&&(this.countingUp=!0,this.cpu.setInterruptFlag(this.OVF),this.ocrUpdateMode===ee.Bottom&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))),c||(t===i&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),t===s&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),a&&t===r&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))),e--;return t&l}timerUpdated(t,e){let{ocrA:i,ocrB:s,ocrC:r,hasOCRC:a}=this,o=e>t;((e<i||o)&&t>=i||e<i&&o)&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),((e<s||o)&&t>=s||e<s&&o)&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),a&&((e<r||o)&&t>=r||e<r&&o)&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))}checkForceCompare(t){this.timerMode==ss.FastPWM||this.timerMode==ss.PWMPhaseCorrect||this.timerMode==ss.PWMPhaseFrequencyCorrect||(t&Ah&&this.updateCompPin(this.compA,"A"),t&Rh&&this.updateCompPin(this.compB,"B"),this.config.compPortC&&t&Ef&&this.updateCompPin(this.compC,"C"))}updateCompPin(t,e,i=!1){let s=ue.None,r=t===3,a=this.countingUp===r;switch(this.timerMode){case vl:case sa:s=Sf(t);break;case Rn:t===1?s=i?ue.None:ue.Toggle:s=r!==i?ue.Set:ue.Clear;break;case An:case Js:t===1?s=ue.Toggle:s=a?ue.Set:ue.Clear;break}s!==ue.None&&(e==="A"?this.updateCompA(s):e==="B"?this.updateCompB(s):this.updateCompC(s))}updateCompA(t){let{compPortA:e,compPinA:i}=this.config,s=this.cpu.gpioByPort[e];s?.timerOverridePin(i,t)}updateCompB(t){let{compPortB:e,compPinB:i}=this.config,s=this.cpu.gpioByPort[e];s?.timerOverridePin(i,t)}updateCompC(t){let{compPortC:e,compPinC:i}=this.config,s=this.cpu.gpioByPort[e];s?.timerOverridePin(i,t)}};var bf=16,Cf=8,Tf=4;var o_=Tf|bf|Cf;var Fh=`:100000000C945C000C9479000C9479000C947900A9\r
:100010000C9479000C9479000C9479000C9479007C\r
:100020000C9479000C9479000C9479000C9479006C\r
:100030000C9479000C9479000C9479000C9479005C\r
:100040000C941B010C9479000C9479000C947900A9\r
:100050000C9479000C9479000C9479000C9479003C\r
:100060000C9479000C947900000000002400270013\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B000000000000000000011241FBECFEFD8E0B8\r
:1000C000DEBFCDBF11E0A0E0B1E0EEE0F4E002C0A1\r
:1000D00005900D92AC30B107D9F721E0ACE0B1E06A\r
:1000E00001C01D92A531B207E1F70E9465010C9491\r
:1000F00005020C940000E1EBF0E02491EDE9F0E062\r
:100100009491E9E8F0E0E491EE23C9F0222339F07C\r
:10011000233001F1A8F4213019F1223029F1F0E067\r
:10012000EE0FFF1FEE58FF4FA591B4912FB7F89433\r
:10013000EC91811126C090959E239C932FBF08952A\r
:100140002730A9F02830C9F0243049F720918000E9\r
:100150002F7D03C0209180002F7720938000DFCF78\r
:1001600024B52F7724BDDBCF24B52F7DFBCF209185\r
:10017000B0002F772093B000D2CF2091B0002F7D18\r
:10018000F9CF9E2BDACF3FB7F8948091110190916F\r
:100190001201A0911301B091140126B5A89B05C0CE\r
:1001A0002F3F19F00196A11DB11D3FBFBA2FA92FF6\r
:1001B000982F8827BC01CD01620F711D811D911DF3\r
:1001C00042E0660F771F881F991F4A95D1F708955F\r
:1001D0008F929F92AF92BF92CF92DF92EF92FF9257\r
:1001E0006B017C010E94C3004B015C01C114D1046E\r
:1001F000E104F104B9F00E94C300681979098A0981\r
:100200009B09683E73408105910580F321E0C21A85\r
:10021000D108E108F10888EE880E83E0981EA11C41\r
:10022000B11CE4CFFF90EF90DF90CF90BF90AF90E4\r
:100230009F908F9008951F920F920FB60F921124E6\r
:100240002F933F938F939F93AF93BF9380910D0113\r
:1002500090910E01A0910F01B091100130910C010D\r
:1002600023E0230F2D3758F50196A11DB11D2093D2\r
:100270000C0180930D0190930E01A0930F01B09398\r
:1002800010018091110190911201A0911301B09180\r
:1002900014010196A11DB11D8093110190931201CB\r
:1002A000A0931301B0931401BF91AF919F918F91CF\r
:1002B0003F912F910F900FBE0F901F90189526E839\r
:1002C000230F0296A11DB11DD2CF789484B5826010\r
:1002D00084BD84B5816084BD85B5826085BD85B5EA\r
:1002E000816085BD80916E00816080936E00109268\r
:1002F00081008091810082608093810080918100E3\r
:100300008160809381008091800081608093800073\r
:100310008091B10084608093B1008091B0008160D1\r
:100320008093B00080917A00846080937A008091FD\r
:100330007A00826080937A0080917A008160809355\r
:100340007A0080917A00806880937A001092C100D0\r
:10035000EDE9F0E02491E9E8F0E08491882399F058\r
:1003600090E0880F991FFC01E859FF4FA591B491C7\r
:10037000FC01EE58FF4F859194918FB7F894EC9162\r
:10038000E22BEC938FBF20E0E22E20E0F22ED0E0B3\r
:10039000C0E08E01000F111F00501F4FF801808137\r
:1003A0009181892BB1F081E00E947B00F80160818E\r
:1003B000718190E080E00E94E80080E00E947B0074\r
:1003C0008E010F5F1F4FC53081F4E8010630110523\r
:1003D00001F760ED77E080E090E00E94E800E11432\r
:1003E000F104A9F20E940000D2CFF801EE0FFF1F26\r
:1003F000E050FF4F80819181892B39F360E971E0F2\r
:0E04000080E090E00E94E800E0CFF894FFCF8B\r
:0C040E009001B00490010000000000000C\r
:00000001FF\r
`;var Ph=`// My lighthouse message. Each number is a flash in milliseconds.
// 400 is short. 1200 is long. 0 ends the message.
const byte lamp = 13;
volatile unsigned int flashes[6] = {400, 1200, 400, 0, 0, 0};

void setup() {
  pinMode(lamp, OUTPUT);
}

void loop() {
  for (byte i = 0; i < 6 && flashes[i]; ++i) {
    digitalWrite(lamp, HIGH);
    delay(flashes[i]);
    digitalWrite(lamp, LOW);
    if (i < 5 && flashes[i + 1]) delay(400);
  }
  delay(2000);
}\r
`;var Dh=`:100000000C945C000C946E000C946E000C946E00CA\r
:100010000C946E000C946E000C946E000C946E00A8\r
:100020000C946E000C946E000C946E000C946E0098\r
:100030000C946E000C946E000C946E000C946E0088\r
:100040000C9421010C946E000C946E000C946E00C4\r
:100050000C946E000C946E000C946E000C946E0068\r
:100060000C946E000C946E00000000002400270029\r
:100070002A0000000000250028002B0004040404CE\r
:100080000404040402020202020203030303030342\r
:10009000010204081020408001020408102001021F\r
:1000A00004081020000000080002010000030407FB\r
:1000B000000000000000000011241FBECFEFD8E0B8\r
:1000C000DEBFCDBF21E0A0E0B1E001C01D92A930AC\r
:1000D000B207E1F70E946B010C940C020C94000033\r
:1000E000E1EBF0E02491EDE9F0E09491E9E8F0E053\r
:1000F000E491EE23C9F0222339F0233001F1A8F472\r
:10010000213019F1223029F1F0E0EE0FFF1FEE58F7\r
:10011000FF4FA591B4912FB7F894EC91811126C0AF\r
:1001200090959E239C932FBF08952730A9F02830E7\r
:10013000C9F0243049F7209180002F7D03C0209121\r
:1001400080002F7720938000DFCF24B52F7724BD48\r
:10015000DBCF24B52F7DFBCF2091B0002F772093EC\r
:10016000B000D2CF2091B0002F7DF9CF9E2BDACFF7\r
:100170003FB7F8948091050190910601A091070185\r
:10018000B091080126B5A89B05C02F3F19F0019634\r
:10019000A11DB11D3FBFBA2FA92F982F8827BC01E1\r
:1001A000CD01620F711D811D911D42E0660F771F09\r
:1001B000881F991F4A95D1F708958F929F92AF9209\r
:1001C000BF92CF92DF92EF92FF926B017C010E946F\r
:1001D000B8004B015C01C114D104E104F104B9F091\r
:1001E0000E94B800681979098A099B09683E734022\r
:1001F0008105910580F321E0C21AD108E108F108D8\r
:1002000088EE880E83E0981EA11CB11CE4CFFF90FD\r
:10021000EF90DF90CF90BF90AF909F908F90089518\r
:10022000CF93DF93EC0181E00E947000BE01DD0FEF\r
:10023000880B990B0E94DD0080E0DF91CF910C9438\r
:1002400070001F920F920FB60F9211242F933F93BD\r
:100250008F939F93AF93BF9380910101909102017F\r
:10026000A0910301B09104013091000123E0230F1C\r
:100270002D3758F50196A11DB11D209300018093E3\r
:10028000010190930201A0930301B09304018091B6\r
:10029000050190910601A0910701B0910801019616\r
:1002A000A11DB11D8093050190930601A093070144\r
:1002B000B0930801BF91AF919F918F913F912F9182\r
:1002C0000F900FBE0F901F90189526E8230F0296EF\r
:1002D000A11DB11DD2CF789484B5826084BD84B550\r
:1002E000816084BD85B5826085BD85B5816085BD31\r
:1002F00080916E00816080936E00109281008091E9\r
:100300008100826080938100809181008160809370\r
:100310008100809180008160809380008091B10095\r
:1003200084608093B1008091B00081608093B000C0\r
:1003300080917A00846080937A0080917A00826054\r
:1003400080937A0080917A00816080937A00809116\r
:100350007A00806880937A001092C100EDE9F0E0A5\r
:100360002491E9E8F0E08491882399F090E0880FE7\r
:10037000991FFC01E859FF4FA591B491FC01EE587B\r
:10038000FF4F859194918FB7F894EC91E22BEC9309\r
:100390008FBFC0E0D0E080EB94E00E94100160EDE0\r
:1003A00077E080E090E00E94DD0080E991E00E942B\r
:1003B000100160E971E080E090E00E94DD0080E9DA\r
:1003C00091E00E94100160ED77E080E090E00E94F3\r
:1003D000DD0080E991E00E94100160E971E080E0B9\r
:1003E00090E00E94DD0080E991E00E94100160E948\r
:1003F00071E080E090E00E94DD0080E991E00E94E1\r
:10040000100160ED77E080E090E00E94DD00209731\r
:0C04100011F20E940000BFCFF894FFCF53\r
:00000001FF\r
`;var Uh=`// Our class invented these signals for a story at sea.
const byte lamp = 13;

void setup() {
  pinMode(lamp, OUTPUT);
}

void flash(int onTime) {
  digitalWrite(lamp, HIGH);
  delay(onTime);
  digitalWrite(lamp, LOW);
}

void loop() {
  // Calm sea: one long flash
  flash(1200);
  delay(2000);

  // Big waves: two short flashes
  flash(400);
  delay(400);
  flash(400);
  delay(2000);

  // Storm: three short flashes
  flash(400);
  delay(400);
  flash(400);
  delay(400);
  flash(400);
  delay(2000);
}\r
`;var Bh=`// Example calibration: high readings mean drier soil.
const byte red = 8;
const byte green = 9;
const int dryReading = 850;
const int wetReading = 250;

void setup() {
  pinMode(red, OUTPUT);
  pinMode(green, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(A0);
  long score = map(raw, dryReading, wetReading, 0, 100);
  score = constrain(score, 0, 100);
  bool balanced = score >= 35 && score <= 65;

  digitalWrite(red, balanced ? LOW : HIGH);
  digitalWrite(green, balanced ? HIGH : LOW);

  Serial.print("A0=");
  Serial.print(raw);
  Serial.print("  Score=");
  Serial.print(score);
  if (score < 35) Serial.println("  Too dry");
  else if (score > 65) Serial.println("  Too wet");
  else Serial.println("  Balanced");
  delay(250);
}\r
`;function Lh(n){let t=Array.from({length:6},(e,i)=>n[i]||0);return Ph.replace("400, 1200, 400, 0, 0, 0",t.join(", "))}var Nh=[Uh,Bh];function Bf(n){let t=new Uint8Array(32768);for(let e of n.trim().split(/\r?\n/)){let i=e.slice(1).match(/../g).map(s=>parseInt(s,16));if(i.reduce((s,r)=>s+r,0)%256)throw Error("Bad hex checksum");i[3]||t.set(i.slice(4,-1),256*i[1]+i[2])}return new Uint16Array(t.buffer)}var ra=class{reset(t=0,e=null){let i=Bf(e?Fh:Dh);if(this.values=e,e){if(!e.length||e.length>6||!e.every(s=>s===400||s===1200))throw Error("Invalid rhythm");for(let s=0;s<6;s++)i[1038/2+s]=e[s]||0}this.entry=(e?464:442)/2,i[this.entry]=38152,this.cpu=new Ys(i),new Zs(this.cpu,ai),new Qs(this.cpu,yl),this.now=0,this.until=0,this.advance(t)}advance(t){let e=this.cpu;for(this.now+=t;this.now>=this.until;){let i=0;do if(gl(e),e.tick(),++i>1e5)throw Error("Beacon firmware delay symbol changed");while(e.pc!==this.entry);let s=e.dataView.getUint32(22,!0);if(!s||s>3e4)throw Error("Invalid delay");this.until+=s,this.pin=!!(e.data[ai.PORT]&32)}this.time=this.now%(this.values?this.values.reduce((i,s)=>i+s+400,1600):10400),this.group=this.time<3200?0:this.time<6400?1:2}};var oi=n=>document.getElementById(n),Ml,Oh=new Set;function Sl(n,t){window.dispatchEvent(new CustomEvent("labprogress",{detail:{soil:n,step:t}}))}function Lf(n,t){let e=n?`<g stroke="#fff6d7" stroke-width="9">
         <path d="M0 68H320M0 91H320"/>
         <path d="M8 54V110M38 54V110M68 54V110M98 54V110M221 54V110M251 54V110M281 54V110M311 54V110"/>
       </g>
       <path fill="#a8e17a" stroke="none" d="M0 99Q68 63 160 98Q220 62 320 90V128H0Z"/>
       <path fill="#68c788" stroke="none" d="M0 119Q94 90 171 116Q221 98 320 103V128H0Z"/>
       <ellipse cx="160" cy="114" rx="53" ry="6" fill="#309e75" opacity=".54" stroke="none"/>
       <path fill="#42c778" d="M160 63Q160 24 121 24Q119 58 160 55Q157 13 200 14Q203 50 160 49Z"/>
       ${t?`<g class="lesson-bloom" stroke-width="2.5"><path d="M160 58V25"/>
         <g fill="#ffce31">${Array.from({length:8},(i,s)=>`<ellipse cx="160" cy="13" rx="6" ry="10" transform="rotate(${45*s} 160 25)"/>`).join("")}</g>
         <circle cx="160" cy="25" r="10" fill="#bd6135"/></g>`:""}
       <path fill="#ff885b" d="M117 66H203L195 107Q194 114 185 114H135Q126 114 125 107Z"/>
       <rect x="111" y="57" width="98" height="16" rx="6" fill="#ffbf76"/> `:`<path d="M-30 97L54 68L102 100H-30Z" fill="#297b8d" stroke="none"/>
       <g stroke-width="2.5">
         <path d="M41 80L48 35H62L68 80Z" fill="#fff"/>
         <path d="M46 51L64 51L66 63H44Z" stroke="none" fill="#fa6349"/>
         <path d="M48 36V23H62V36H48Z" fill="#ffdd5c"/>
         <path d="M42 23L55 13L68 23Z" fill="#ef6242"/>
       </g>
       <path d="M63 26L149 9V46L63 32Z" fill="#fff4b6" opacity=".82" stroke="none"/>
       <path d="M0 104Q20 82 40 96T80 96T120 96H320V126H0Z" fill="#1983cb" stroke="none"/>
       <path d="M160 76V14L181 20L160 27" fill="#ff6551"/>
       <path fill="#fffdf1" d="M125 75L132 36H186L195 75Z"/>
       <rect x="123" y="30" width="72" height="10" rx="5" fill="#ff704d"/>
       <path d="M146 52V62M174 52V62" stroke="#428cea" stroke-width="15"/>
       <path fill="#ffb728" d="M96 72H224Q214 117 160 117Q108 117 96 72Z"/>
       <path d="M0 104Q20 94 40 104T80 104T120 104T160 104T200 104T240 104T280 104T320 104V128H0" fill="#4fafff" stroke="white"/>`;return`<svg class="lesson-art" viewBox="0 0 320 128" aria-hidden="true" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    ${n?'<circle cx="54" cy="36" r="21" fill="#ffdc61" stroke="none"/>':""}
    <path fill="#fff" stroke="none" d="M227 51a13 13 0 0 1 13-14a20 20 0 0 1 39 0q17 0 17 14Z"/>
    ${e}
    <path d="M140 86v4M180 86v4" stroke-width="6"/>
    <path d="M129 94h4M187 94h4" stroke="#fa6647" stroke-width="5"/>
    <path d="${t?"M153 90q7 11 14 0":"M155 94q5-7 10 0"}" fill="none"/>
    <g class="lesson-sparks" fill="#ffe04b" stroke-width="2.5">
      <path id="spark" d="M90 39l4 11 10 4-10 4-4 11-4-11-10-4 10-4Z"/>
      <use href="#spark" x="143" y="14"/>
      ${t?'<use href="#spark" x="118" y="-33"/><use href="#spark" x="-26" y="35"/>':""}
    </g>
  </svg>`}function kh({soil:n,pop:t,modal:e,icon:i,beep:s,jump:r,changeWater:a,isWired:o}){Ml?.();let l=oi("mission"),c=n?[["I\u2019m thirsty!","Tap Water until you see green."],["Just right!","Add water. When does red return?"],["Too wet!","Tap Dry out to bring back green."]]:[["Storm ahead!","Send three quick flashes."],["I see big waves!","Send two quick flashes."],["Calm at last!","Guide me home with one long flash."]],h=n?"I\u2019m Pip. My red light is on! Am I thirsty or sitting in a puddle? Try both and watch my soil sensor\u2019s score.":"I\u2019m Dot. A storm is rolling in and I need to get home! In our game, tap the weather buttons to send me messages in flashes of light.",d=n?"You found both reds! My sensor tells the Arduino how wet my soil is. It lights up green from 35 to 65. Next time you see red, check my score first!":"I saw your long flash and sailed home! The Arduino kept the light on longer that time. Change the wait, and you change the message.",u=n?"Plant detective":"Light keeper";function f(x){if(t(n?x?"Pip is happy!":"Pip\u2019s thirsty garden":x?"Dot made it home!":"Guide Dot home",`<div class="lesson-scene">${Lf(n,x)}
        ${x?`<button id="lesson-seal" aria-label="Stamp your ${u} badge">
          <span class="lesson-medal"><span>${i(n?"leaf":"beacon")}</span></span>
          <span class="lesson-press">Stamp it!</span></button>`:""}
      </div>
      ${x||Oh.has(n)?`<h3 class="lesson-earned">${i("star")}${u} badge earned!</h3>`:""}
      <p>${x?d:h}</p>
      <button id="lesson-go" class="primary">${x?"Keep exploring":"Start mission"} ${i("arrow")}</button>`,"lesson"),x){let p=oi("lesson-seal");p.onclick=()=>{s(330),p.classList.add("stamped"),p.querySelector(".lesson-press").textContent="Stamped!",matchMedia("(prefers-reduced-motion: reduce)").matches||p.querySelector(".lesson-medal").animate([{transform:"rotate(9deg) scale(1.32)"},{transform:"rotate(-4deg) scale(.84)",offset:.55},{transform:"scale(1.08)",offset:.8},{transform:"scale(1)"}],{duration:400})}}oi("lesson-go").onclick=()=>{e.close(),x||g()}}function g(){let x=0,m=new AbortController,p={signal:m.signal},S=()=>{m.abort(),l.hidden=!0,l.replaceChildren(),Ml=null,Sl(n,-1)};Ml=S,window.addEventListener("hashchange",S,p),l.innerHTML=`<div class="lesson-strip">
      <span class="lesson-count"></span>
      <div class="lesson-text" role="status" aria-atomic="true"></div>
      <button class="lesson-prize" hidden>My badge ${i("star")}</button>
      <button class="lesson-end" aria-label="End mission">${i("close")}</button>
    </div>`,l.hidden=!1;let v=l.querySelector(".lesson-count"),y=l.querySelector(".lesson-text"),A=l.querySelector(".lesson-prize");l.querySelector(".lesson-end").onclick=S,A.onclick=()=>{S(),f(!0)};function w(I){if(x===3){v.innerHTML=i("star"),y.innerHTML=n?"<b>Pip is blooming!</b>":"<b>Dot is home!</b>",A.hidden=!1;return}v.textContent=x+1+"/3";let[E,M]=c[x];y.innerHTML=o()?`<b>${E}</b> ${I||M}`:"<b>Missing wire!</b> Finish building the circuit first."}function R(I){if(!(x===3||e.open)){if(!o())return w();if(n){let E=+oi("water").value;if(x===1&&E<=65)return;if(x!==1&&(E<35||E>65))return w(E<35?"Add water to reach 35.":"Dry out to reach 65.")}else if(I!==2-x)return w(["Tap Storm for three flashes.","Tap Big waves for two.","Tap Calm sea for one."][x]);x++,x===3&&Oh.add(n),s(600+x*120),w(),Sl(n,x)}}n?a(15):r(0),oi("dock").addEventListener("click",I=>{n&&I.target.closest("#dry,#wet")&&R();let E=I.target.closest(".seq");!n&&E&&R(+E.dataset.i)},p),n&&oi("water").addEventListener("input",()=>R(),p),oi("world").addEventListener("tapworld",({detail:I})=>{n&&I==="can"&&R(),!n&&I==="tower"&&R(+document.body.dataset.weather)},p),e.addEventListener("close",()=>w(),p),w(),Sl(n,0),oi("dock").scrollIntoView({block:"nearest"})}f(!1)}var mu=0,cc=1,gu=2;var hc=1,xu=2,Ln=3,Kn=0,$e=1,hn=2,ti=0,zi=1,uc=2,dc=3,fc=4,_u=5,gi=100,yu=101,vu=102,Mu=103,Su=104,Eu=200,bu=201,Cu=202,Tu=203,Ia=204,Fa=205,wu=206,Au=207,Ru=208,Iu=209,Fu=210,Pu=211,Du=212,Uu=213,Bu=214,lo=0,co=1,ho=2,Hi=3,uo=4,fo=5,po=6,mo=7,pc=0,Lu=1,Nu=2,ei=0,Ou=1,ku=2,Vu=3,zu=4,Hu=5,Gu=6,Wu=7;var mc=300,$i=301,Zi=302,go=303,xo=304,zr=306,Pa=1e3,mi=1001,Da=1002,mn=1003,Xu=1004;var Hr=1005;var Mn=1006,_o=1007;var Ei=1008;var En=1009,gc=1010,xc=1011,Is=1012,yo=1013,bi=1014,Nn=1015,Fs=1016,vo=1017,Mo=1018,Ps=1020,_c=35902,yc=35899,vc=1021,Mc=1022,gn=1023,_s=1026,Ds=1027,Sc=1028,So=1029,Ec=1030,Eo=1031;var bo=1033,Gr=33776,Wr=33777,Xr=33778,qr=33779,Co=35840,To=35841,wo=35842,Ao=35843,Ro=36196,Io=37492,Fo=37496,Po=37808,Do=37809,Uo=37810,Bo=37811,Lo=37812,No=37813,Oo=37814,ko=37815,Vo=37816,zo=37817,Ho=37818,Go=37819,Wo=37820,Xo=37821,qo=36492,Yo=36494,$o=36495,Zo=36283,Ko=36284,Jo=36285,Qo=36286;var lr=2300,Ua=2301,Ra=2302,Jl=2400,Ql=2401,jl=2402;var qu=3200,Yu=3201;var bc=0,$u=1,ni="",an="srgb",Gi="srgb-linear",cr="linear",ce="srgb";var Vi=7680;var tc=519,Zu=512,Ku=513,Ju=514,Cc=515,Qu=516,ju=517,td=518,ed=519,ec=35044;var Tc="300 es",vn=2e3,hr=2001;var Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,Ba=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Nf(n,t){return(n%t+t)%t}function bl(n,t,e){return(1-e)*n+e*t}function js(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,p*S);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}let y=o*S;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+x*y,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new D,Vh=new Qn,$t=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],S=s[1],v=s[4],y=s[7],A=s[2],w=s[5],R=s[8];return r[0]=a*x+o*S+l*A,r[3]=a*m+o*v+l*w,r[6]=a*p+o*y+l*R,r[1]=c*x+h*S+d*A,r[4]=c*m+h*v+d*w,r[7]=c*p+h*y+d*R,r[2]=u*x+f*S+g*A,r[5]=u*m+f*v+g*w,r[8]=u*p+f*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new $t;function wc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nd(){let n=ur("canvas");return n.style.display="block",n}var zh={};function ys(n){n in zh||(zh[n]=!0,console.warn(n))}function id(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){let n={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gi]:{primaries:t,whitePoint:i,transfer:cr,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var se=Of();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rs===void 0&&(rs=ur("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,vs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wl(s[a].image)):r.push(wl(s[a]))}else r=wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?La.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vf=0,Al=new D,on=class n extends Jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mi,s=mi,r=Mn,a=Ei,o=gn,l=En,c=n.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Us(),this.name="",this.source=new vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=mc;on.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,A=(p+1)/2,w=(h+u)/4,R=(d+x)/4,I=(g+m)/4;return v>y&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=R/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=I/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends Jn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new on(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Na{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dr=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),oa.subVectors(this.max,tr),as.subVectors(t.a,tr),os.subVectors(t.b,tr),ls.subVectors(t.c,tr),li.subVectors(os,as),ci.subVectors(ls,os),Li.subVectors(as,ls);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Li.z,Li.y,li.z,0,-li.x,ci.z,0,-ci.x,Li.z,0,-Li.x,-li.y,li.x,0,-ci.y,ci.x,0,-Li.y,Li.x,0];return!Rl(e,as,os,ls,oa)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,as,os,ls,oa))?!1:(la.crossVectors(li,ci),e=[la.x,la.y,la.z],Rl(e,as,os,ls,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new D,new D,new D,new D,new D,new D,new D,new D],xn=new D,aa=new xi,as=new D,os=new D,ls=new D,li=new D,ci=new D,Li=new D,tr=new D,oa=new D,la=new D,Ni=new D;function Rl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ni.fromArray(n,r);let o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),h=i.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zf=new xi,er=new D,Il=new D,Wi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Il)),this.expandByPoint(er.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wn=new D,Fl=new D,ca=new D,hi=new D,Pl=new D,ha=new D,Dl=new D,Ms=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fl.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=hi.dot(this.direction),l=-hi.dot(ca),c=hi.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fl).addScaledVector(ca,u),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){Pl.subVectors(e,t),ha.subVectors(i,t),Dl.crossVectors(Pl,ha);let a=this.direction.dot(Dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,t);let l=o*this.direction.dot(ha.crossVectors(hi,ha));if(l<0)return null;let c=o*this.direction.dot(Pl.cross(hi));if(c<0||l+c>a)return null;let h=-o*hi.dot(Dl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Gf)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ui.crossVectors(i,sn),ui.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ui.crossVectors(i,sn)),ui.normalize(),ua.crossVectors(sn,ui),s[0]=ui.x,s[4]=ua.x,s[8]=sn.x,s[1]=ui.y,s[5]=ua.y,s[9]=sn.y,s[2]=ui.z,s[6]=ua.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],v=i[7],y=i[11],A=i[15],w=s[0],R=s[4],I=s[8],E=s[12],M=s[1],F=s[5],N=s[9],H=s[13],q=s[2],Q=s[6],Y=s[10],it=s[14],W=s[3],ct=s[7],O=s[11],nt=s[15];return r[0]=a*w+o*M+l*q+c*W,r[4]=a*R+o*F+l*Q+c*ct,r[8]=a*I+o*N+l*Y+c*O,r[12]=a*E+o*H+l*it+c*nt,r[1]=h*w+d*M+u*q+f*W,r[5]=h*R+d*F+u*Q+f*ct,r[9]=h*I+d*N+u*Y+f*O,r[13]=h*E+d*H+u*it+f*nt,r[2]=g*w+x*M+m*q+p*W,r[6]=g*R+x*F+m*Q+p*ct,r[10]=g*I+x*N+m*Y+p*O,r[14]=g*E+x*H+m*it+p*nt,r[3]=S*w+v*M+y*q+A*W,r[7]=S*R+v*F+y*Q+A*ct,r[11]=S*I+v*N+y*Y+A*O,r[15]=S*E+v*H+y*it+A*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+x*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=d*m*c-x*u*c+x*l*f-o*m*f-d*l*p+o*u*p,v=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,y=h*x*c-g*d*c+g*o*f-a*x*f-h*o*p+a*d*p,A=g*d*l-h*x*l-g*o*u+a*x*u+h*o*m-a*d*m,w=e*S+i*v+s*y+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=S*R,t[1]=(x*u*r-d*m*r-x*s*f+i*m*f+d*s*p-i*u*p)*R,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*R,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*R,t[4]=v*R,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*R,t[8]=y*R,t[9]=(g*d*r-h*x*r-g*i*f+e*x*f+h*i*p-e*d*p)*R,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*R,t[12]=A*R,t[13]=(h*x*s-g*d*s+g*i*u-e*x*u-h*i*m+e*d*m)*R,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*R,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,m=a*d,p=o*d,S=l*c,v=l*h,y=l*d,A=i.x,w=i.y,R=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+y)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+p))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(g+v)*R,s[9]=(m-S)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),a=cs.set(s[4],s[5],s[6]).length(),o=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let c=1/r,h=1/a,d=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===vn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===vn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===hr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new D,_n=new ve,Hf=new D(0,0,0),Gf=new D(1,1,1),ui=new D,ua=new D,sn=new D,Wh=new ve,Xh=new Qn,Sn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wf=0,qh=new D,hs=new Qn,Xn=new ve,da=new D,nr=new D,Xf=new D,qf=new Qn,Yh=new D(1,0,0),$h=new D(0,1,0),Zh=new D(0,0,1),Kh={type:"added"},Yf={type:"removed"},us={type:"childadded",child:null},Ul={type:"childremoved",child:null},Ne=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Sn,i=new Qn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new $t}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(nr,da,this.up):Xn.lookAt(da,nr,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Xn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new D(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new D,qn=new D,Bl=new D,Yn=new D,ds=new D,fs=new D,Jh=new D,Ll=new D,Nl=new D,Ol=new D,kl=new _e,Vl=new _e,zl=new _e,pi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yn.subVectors(s,e),qn.subVectors(i,e),Bl.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(qn),l=yn.dot(Bl),c=qn.dot(qn),h=qn.dot(Bl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return kl.setScalar(0),Vl.setScalar(0),zl.setScalar(0),kl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,i),zl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(zl,r.z),a}static isFrontFacing(t,e,i,s){return yn.subVectors(i,e),qn.subVectors(t,e),yn.cross(qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),yn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,i),fs.subVectors(r,i),Ll.subVectors(t,i);let l=ds.dot(Ll),c=fs.dot(Ll);if(l<=0&&c<=0)return e.copy(i);Nl.subVectors(t,s);let h=ds.dot(Nl),d=fs.dot(Nl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(ds,a);Ol.subVectors(t,r);let f=ds.dot(Ol),g=fs.dot(Ol);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(fs,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Jh.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Jh,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Nf(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return se.workingToColorSpace(ze.copy(this),t),Math.round(jt(ze.r*255,0,255))*65536+Math.round(jt(ze.g*255,0,255))*256+Math.round(jt(ze.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=an){se.workingToColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(fa);let i=bl(di.h,fa.h,e),s=bl(di.s,fa.s,e),r=bl(di.l,fa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Gt;Gt.NAMES=sd;var $f=0,jn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=zi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Fa,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(i.blending=this.blending),this.side!==Kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ia&&(i.blendSrc=this.blendSrc),this.blendDst!==Fa&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Dn=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new D,pa=new xt,Zf=0,Be=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ec,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=js(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=js(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=js(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=js(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var fr=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pr=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kf=0,pn=new ve,Gl=new Ne,ps=new D,rn=new xi,ir=new xi,Ue=new D,Re=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wc(t)?pr:fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(rn.min,ir.min),rn.expandByPoint(Ue),Ue.addVectors(rn.max,ir.max),rn.expandByPoint(Ue)):(rn.expandByPoint(ir.min),rn.expandByPoint(ir.max))}rn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),Ue.add(ps)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new D,l[I]=new D;let c=new D,h=new D,d=new D,u=new xt,f=new xt,g=new xt,x=new D,m=new D;function p(I,E,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,M),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),o[I].add(x),o[E].add(x),o[M].add(x),l[I].add(m),l[E].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,E=S.length;I<E;++I){let M=S[I],F=M.start,N=M.count;for(let H=F,q=F+N;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new D,y=new D,A=new D,w=new D;function R(I){A.fromBufferAttribute(s,I),w.copy(A);let E=o[I];v.copy(E),v.sub(A.multiplyScalar(A.dot(E))).normalize(),y.crossVectors(w,E);let F=y.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,F)}for(let I=0,E=S.length;I<E;++I){let M=S[I],F=M.start,N=M.count;for(let H=F,q=F+N;H<q;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Be(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new ve,Oi=new Ms,ma=new Wi,jh=new D,ga=new D,xa=new D,_a=new D,Wl=new D,ya=new D,tu=new D,va=new D,tn=class extends Ne{constructor(t=new Re,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Wl.fromBufferAttribute(d,t),a?ya.addScaledVector(Wl,h):ya.addScaledVector(Wl.sub(e),h))}e.add(ya)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(ma.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(ma,jh)===null||Oi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Qh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Qh),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,A=v;y<A;y+=3){let w=o.getX(y),R=o.getX(y+1),I=o.getX(y+2);s=Ma(this,p,t,i,c,h,d,w,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=Ma(this,a,t,i,c,h,d,S,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,A=v;y<A;y+=3){let w=y,R=y+1,I=y+2;s=Ma(this,p,t,i,c,h,d,w,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,v=m+1,y=m+2;s=Ma(this,a,t,i,c,h,d,S,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jf(n,t,e,i,s,r,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Kn,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:n}}function Ma(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ga),n.getVertexPosition(l,xa),n.getVertexPosition(c,_a);let h=Jf(n,t,e,i,ga,xa,_a,tu);if(h){let d=new D;pi.getBarycoord(tu,ga,xa,_a,d),s&&(h.uv=pi.getInterpolatedAttribute(s,o,l,c,d,new xt)),r&&(h.uv1=pi.getInterpolatedAttribute(r,o,l,c,d,new xt)),a&&(h.normal=pi.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};pi.getNormal(ga,xa,_a,u.normal),h.face=u,h.barycoord=d}return h}var _i=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(x,m,p,S,v,y,A,w,R,I,E){let M=y/R,F=A/I,N=y/2,H=A/2,q=w/2,Q=R+1,Y=I+1,it=0,W=0,ct=new D;for(let O=0;O<Y;O++){let nt=O*F-H;for(let St=0;St<Q;St++){let ut=St*M-N;ct[x]=ut*S,ct[m]=nt*v,ct[p]=q,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=w>0?1:-1,h.push(ct.x,ct.y,ct.z),d.push(St/R),d.push(1-O/I),it+=1}}for(let O=0;O<I;O++)for(let nt=0;nt<R;nt++){let St=u+nt+Q*O,ut=u+nt+Q*(O+1),vt=u+(nt+1)+Q*(O+1),Vt=u+(nt+1)+Q*O;l.push(St,ut,Vt),l.push(ut,vt,Vt),W+=6}o.addGroup(f,W,E),f+=W,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ki(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=Ki(n[e]);for(let s in i)t[s]=i[s]}return t}function Qf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ac(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var rd={clone:Ki,merge:Ge},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},mr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new D,eu=new xt,nu=new xt,je=class extends mr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(El*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ms=-90,gs=1,ka=class extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new je(ms,gs,t,e);r.layers=this.layers,this.add(r);let a=new je(ms,gs,t,e);a.layers=this.layers,this.add(a);let o=new je(ms,gs,t,e);o.layers=this.layers,this.add(o);let l=new je(ms,gs,t,e);l.layers=this.layers,this.add(l);let c=new je(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},gr=class extends on{constructor(t=[],e=$i,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Va=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _i(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:ti});r.uniforms.tEquirect.value=e;let a=new tn(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Mn),new ka(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},$n=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var xr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_r=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xl=new D,np=new D,ip=new $t,In=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xl.subVectors(i,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Xl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Wi,sp=new xt(.5,.5),Sa=new D,bs=class{constructor(t=new In,e=new In,i=new In,s=new In,r=new In,a=new In){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],v=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-g,A-S).normalize(),s[1].setComponents(c+a,f+h,p+g,A+S).normalize(),s[2].setComponents(c+o,f+d,p+x,A+v).normalize(),s[3].setComponents(c-o,f-d,p-x,A-v).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,p-m,A-y).normalize();else if(s[4].setComponents(c-l,f-u,p-m,A-y).normalize(),e===vn)s[5].setComponents(c+l,f+u,p+m,A+y).normalize();else if(e===hr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=sp.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cs=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},za=new D,Ha=new D,iu=new ve,sr=new Ms,Ea=new Wi,ql=new D,su=new D,Ga=class extends Ne{constructor(t=new Re,e=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)za.fromBufferAttribute(e,s-1),Ha.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=za.distanceTo(Ha);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;iu.copy(s).invert(),sr.copy(t.ray).applyMatrix4(iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),S=h.getX(x+1),v=ba(this,t,sr,l,p,S,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=ba(this,t,sr,l,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=ba(this,t,sr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=ba(this,t,sr,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ba(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Ha.fromBufferAttribute(o,r),e.distanceSqToSegment(za,Ha,ql,su)>i)return;ql.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ql);if(!(c<t.near||c>t.far))return{distance:c,point:su.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var ru=new D,au=new D,yr=class extends Ga{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ru.fromBufferAttribute(e,s),au.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ru.distanceTo(au);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vr=class extends on{constructor(t,e,i=bi,s,r,a,o=mn,l=mn,c,h=_s,d=1){if(h!==_s&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Sr=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ts=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;S(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function S(){let y=new D,A=new D,w=0,R=(e-t)/i;for(let I=0;I<=r;I++){let E=[],M=I/r,F=M*(e-t)+t;for(let N=0;N<=s;N++){let H=N/s,q=H*l+o,Q=Math.sin(q),Y=Math.cos(q);A.x=F*Q,A.y=-M*i+m,A.z=F*Y,d.push(A.x,A.y,A.z),y.set(Q,R,Y).normalize(),u.push(y.x,y.y,y.z),f.push(H,1-M),E.push(g++)}x.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){let M=x[E][I],F=x[E+1][I],N=x[E+1][I+1],H=x[E][I+1];(t>0||E!==0)&&(h.push(M,F,H),w+=3),(e>0||E!==r-1)&&(h.push(F,N,H),w+=3)}c.addGroup(p,w,0),p+=w}function v(y){let A=g,w=new xt,R=new D,I=0,E=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;let F=g;for(let N=0;N<=s;N++){let q=N/s*l+o,Q=Math.cos(q),Y=Math.sin(q);R.x=E*Y,R.y=m*M,R.z=E*Q,d.push(R.x,R.y,R.z),u.push(0,M,0),w.x=Q*.5+.5,w.y=Y*.5*M+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){let H=A+N,q=F+N;y===!0?h.push(q,q+1,H):h.push(q+1,q,H),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wa=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let v=new D,y=new D,A=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],y),f(e[w+2],A),l(v,y,A,S)}function l(S,v,y,A){let w=A+1,R=[];for(let I=0;I<=w;I++){R[I]=[];let E=S.clone().lerp(y,I/w),M=v.clone().lerp(y,I/w),F=w-I;for(let N=0;N<=F;N++)N===0&&I===w?R[I][N]=E:R[I][N]=E.clone().lerp(M,N/F)}for(let I=0;I<w;I++)for(let E=0;E<2*(w-I)-1;E++){let M=Math.floor(E/2);E%2===0?(u(R[I][M+1]),u(R[I+1][M]),u(R[I][M])):(u(R[I][M+1]),u(R[I+1][M+1]),u(R[I+1][M]))}}function c(S){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(S),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let S=new D;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let y=m(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;a.push(y,1-A)}g(),d()}function d(){for(let S=0;S<a.length;S+=6){let v=a[S+0],y=a[S+2],A=a[S+4],w=Math.max(v,y,A),R=Math.min(v,y,A);w>.9&&R<.1&&(v<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,v){let y=S*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let S=new D,v=new D,y=new D,A=new D,w=new xt,R=new xt,I=new xt;for(let E=0,M=0;E<r.length;E+=9,M+=6){S.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),w.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),A.copy(S).add(v).add(y).divideScalar(3);let F=m(A);x(w,M+0,S,F),x(R,M+2,v,F),x(I,M+4,y,F)}}function x(S,v,y,A){A<0&&S.x===1&&(a[v]=S.x-1),y.x===0&&y.z===0&&(a[v]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new ve;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ws=class extends ln{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends ws{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ca=new D,Yl=new Rc,$l=new Rc,Zl=new Rc,As=class extends ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ca.subVectors(s[0],s[1]).add(s[0]),c=Ca);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Yl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),$l.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),Zl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),$l.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Zl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Yl.calc(l),$l.calc(l),Zl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ou(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function rp(n,t){let e=1-n;return e*e*t}function ap(n,t){return 2*(1-n)*n*t}function op(n,t){return n*n*t}function ar(n,t,e,i){return rp(n,t)+ap(n,e)+op(n,i)}function lp(n,t){let e=1-n;return e*e*e*t}function cp(n,t){let e=1-n;return 3*e*e*n*t}function hp(n,t){return 3*(1-n)*n*n*t}function up(n,t){return n*n*n*t}function or(n,t,e,i,s){return lp(n,t)+cp(n,e)+hp(n,i)+up(n,s)}var Er=class extends ln{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends ln{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y),or(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends ln{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends ln{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends ln{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends ln{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y),ar(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(ou(o,l.x,c.x,h.x,d.x),ou(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:As,CubicBezierCurve:Er,CubicBezierCurve3:qa,EllipseCurve:ws,LineCurve:br,LineCurve3:Ya,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:Tr,SplineCurve:wr}),Za=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new $a[s.type]().fromJSON(s))}return this}},Ar=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new br(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Cr(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Er(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ws(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Un=class extends Ar{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ar().fromJSON(s))}return this}};function dp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ad(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=xp(n,t,r,e)),n.length>80*e){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=e;u<s;u+=e){let f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Rr(r,a,e,o,l,c,0),a}function ad(n,t,e,i,s){let r;if(s===Ap(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=lu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=lu(a/i|0,n[a],n[a+1],r);return r&&Rs(r,r.next)&&(Fr(r),r=r.next),r}function Xi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Rs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Rr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Sp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?pp(n,i,s,r):fp(n)){t.push(l.i,n.i,c.i),Fr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=mp(Xi(n),t),Rr(n,t,e,i,s,r,2)):a===2&&gp(n,t,e,i,s,r):Rr(Xi(n),t,e,i,s,r,1);break}}}function fp(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&rr(s,o,r,l,a,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function pp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),p=nc(f,g,t,e,i),S=nc(x,m,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&rr(o,h,l,d,c,u,v.x,v.y)&&Ee(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&rr(o,h,l,d,c,u,y.x,y.y)&&Ee(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&rr(o,h,l,d,c,u,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&rr(o,h,l,d,c,u,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Rs(i,s)&&ld(i,e,e.next,s)&&Ir(i,s)&&Ir(s,i)&&(t.push(i.i,e.i,s.i),Fr(e),Fr(e.next),e=n=s),e=e.next}while(e!==n);return Xi(e)}function gp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cp(a,o)){let l=cd(a,o);a=Xi(a,a.next),l=Xi(l,l.next),Rr(a,t,e,i,s,r,0),Rr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function xp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ad(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(bp(c))}s.sort(_p);for(let r=0;r<s.length;r++)e=yp(s[r],e);return e}function _p(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function yp(n,t){let e=vp(n,t);if(!e)return t;let i=cd(e,n);return Xi(i,i.next),Xi(e,e.next)}function vp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Rs(n,e))return e;do{if(Rs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&od(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Ir(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Mp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Mp(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function Sp(n,t,e,i){let s=n;do s.z===0&&(s.z=nc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ep(s)}function Ep(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function nc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function bp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function od(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function rr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&od(n,t,e,i,s,r,a,o)}function Cp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Tp(n,t)&&(Ir(n,t)&&Ir(t,n)&&wp(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||Rs(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Rs(n,t){return n.x===t.x&&n.y===t.y}function ld(n,t,e,i){let s=wa(Ee(n,t,e)),r=wa(Ee(n,t,i)),a=wa(Ee(e,i,n)),o=wa(Ee(e,i,t));return!!(s!==r&&a!==o||s===0&&Ta(n,e,t)||r===0&&Ta(n,i,t)||a===0&&Ta(e,n,i)||o===0&&Ta(e,t,i))}function Ta(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wa(n){return n>0?1:n<0?-1:0}function Tp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ir(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function wp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cd(n,t){let e=ic(n.i,n.x,n.y),i=ic(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function lu(n,t,e,i){let s=ic(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ic(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var sc=class{static triangulate(t,e,i=2){return dp(t,e,i)}},Fn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];cu(t),hu(i,t);let a=t.length;e.forEach(cu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,hu(i,e[l]);let o=sc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pr=class n extends Re{constructor(t=new Un([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Rp,v,y=!1,A,w,R,I;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,A=p.computeFrenetFrames(h,!1),w=new D,R=new D,I=new D),u||(m=0,f=0,g=0,x=0);let E=o.extractPoints(c),M=E.shape,F=E.holes;if(!Fn.isClockWise(M)){M=M.reverse();for(let j=0,U=F.length;j<U;j++){let k=F[j];Fn.isClockWise(k)&&(F[j]=k.reverse())}}function H(j){let k=10000000000000001e-36,G=j[0];for(let ht=1;ht<=j.length;ht++){let ot=ht%j.length,lt=j[ot],Bt=lt.x-G.x,Nt=lt.y-G.y,C=Bt*Bt+Nt*Nt,_=Math.max(Math.abs(lt.x),Math.abs(lt.y),Math.abs(G.x),Math.abs(G.y)),L=k*_*_;if(C<=L){j.splice(ot,1),ht--;continue}G=lt}}H(M),F.forEach(H);let q=F.length,Q=M;for(let j=0;j<q;j++){let U=F[j];M=M.concat(U)}function Y(j,U,k){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(U,k)}let it=M.length;function W(j,U,k){let G,ht,ot,lt=j.x-U.x,Bt=j.y-U.y,Nt=k.x-j.x,C=k.y-j.y,_=lt*lt+Bt*Bt,L=lt*C-Bt*Nt;if(Math.abs(L)>Number.EPSILON){let X=Math.sqrt(_),st=Math.sqrt(Nt*Nt+C*C),tt=U.x-Bt/X,Ut=U.y+lt/X,gt=k.x-C/st,Ft=k.y+Nt/st,Pt=((gt-tt)*C-(Ft-Ut)*Nt)/(lt*C-Bt*Nt);G=tt+lt*Pt-j.x,ht=Ut+Bt*Pt-j.y;let dt=G*G+ht*ht;if(dt<=2)return new xt(G,ht);ot=Math.sqrt(dt/2)}else{let X=!1;lt>Number.EPSILON?Nt>Number.EPSILON&&(X=!0):lt<-Number.EPSILON?Nt<-Number.EPSILON&&(X=!0):Math.sign(Bt)===Math.sign(C)&&(X=!0),X?(G=-Bt,ht=lt,ot=Math.sqrt(_)):(G=lt,ht=Bt,ot=Math.sqrt(_/2))}return new xt(G/ot,ht/ot)}let ct=[];for(let j=0,U=Q.length,k=U-1,G=j+1;j<U;j++,k++,G++)k===U&&(k=0),G===U&&(G=0),ct[j]=W(Q[j],Q[k],Q[G]);let O=[],nt,St=ct.concat();for(let j=0,U=q;j<U;j++){let k=F[j];nt=[];for(let G=0,ht=k.length,ot=ht-1,lt=G+1;G<ht;G++,ot++,lt++)ot===ht&&(ot=0),lt===ht&&(lt=0),nt[G]=W(k[G],k[ot],k[lt]);O.push(nt),St=St.concat(nt)}let ut;if(m===0)ut=Fn.triangulateShape(Q,F);else{let j=[],U=[];for(let k=0;k<m;k++){let G=k/m,ht=f*Math.cos(G*Math.PI/2),ot=g*Math.sin(G*Math.PI/2)+x;for(let lt=0,Bt=Q.length;lt<Bt;lt++){let Nt=Y(Q[lt],ct[lt],ot);yt(Nt.x,Nt.y,-ht),G===0&&j.push(Nt)}for(let lt=0,Bt=q;lt<Bt;lt++){let Nt=F[lt];nt=O[lt];let C=[];for(let _=0,L=Nt.length;_<L;_++){let X=Y(Nt[_],nt[_],ot);yt(X.x,X.y,-ht),G===0&&C.push(X)}G===0&&U.push(C)}}ut=Fn.triangulateShape(j,U)}let vt=ut.length,Vt=g+x;for(let j=0;j<it;j++){let U=u?Y(M[j],St[j],Vt):M[j];y?(R.copy(A.normals[0]).multiplyScalar(U.x),w.copy(A.binormals[0]).multiplyScalar(U.y),I.copy(v[0]).add(R).add(w),yt(I.x,I.y,I.z)):yt(U.x,U.y,0)}for(let j=1;j<=h;j++)for(let U=0;U<it;U++){let k=u?Y(M[U],St[U],Vt):M[U];y?(R.copy(A.normals[j]).multiplyScalar(k.x),w.copy(A.binormals[j]).multiplyScalar(k.y),I.copy(v[j]).add(R).add(w),yt(I.x,I.y,I.z)):yt(k.x,k.y,d/h*j)}for(let j=m-1;j>=0;j--){let U=j/m,k=f*Math.cos(U*Math.PI/2),G=g*Math.sin(U*Math.PI/2)+x;for(let ht=0,ot=Q.length;ht<ot;ht++){let lt=Y(Q[ht],ct[ht],G);yt(lt.x,lt.y,d+k)}for(let ht=0,ot=F.length;ht<ot;ht++){let lt=F[ht];nt=O[ht];for(let Bt=0,Nt=lt.length;Bt<Nt;Bt++){let C=Y(lt[Bt],nt[Bt],G);y?yt(C.x,C.y+v[h-1].y,v[h-1].x+k):yt(C.x,C.y,d+k)}}}J(),et();function J(){let j=s.length/3;if(u){let U=0,k=it*U;for(let G=0;G<vt;G++){let ht=ut[G];Et(ht[2]+k,ht[1]+k,ht[0]+k)}U=h+m*2,k=it*U;for(let G=0;G<vt;G++){let ht=ut[G];Et(ht[0]+k,ht[1]+k,ht[2]+k)}}else{for(let U=0;U<vt;U++){let k=ut[U];Et(k[2],k[1],k[0])}for(let U=0;U<vt;U++){let k=ut[U];Et(k[0]+it*h,k[1]+it*h,k[2]+it*h)}}i.addGroup(j,s.length/3-j,0)}function et(){let j=s.length/3,U=0;_t(Q,U),U+=Q.length;for(let k=0,G=F.length;k<G;k++){let ht=F[k];_t(ht,U),U+=ht.length}i.addGroup(j,s.length/3-j,1)}function _t(j,U){let k=j.length;for(;--k>=0;){let G=k,ht=k-1;ht<0&&(ht=j.length-1);for(let ot=0,lt=h+m*2;ot<lt;ot++){let Bt=it*ot,Nt=it*(ot+1),C=U+G+Bt,_=U+ht+Bt,L=U+ht+Nt,X=U+G+Nt;P(C,_,L,X)}}}function yt(j,U,k){l.push(j),l.push(U),l.push(k)}function Et(j,U,k){Z(j),Z(U),Z(k);let G=s.length/3,ht=S.generateTopUV(i,s,G-3,G-2,G-1);T(ht[0]),T(ht[1]),T(ht[2])}function P(j,U,k,G){Z(j),Z(U),Z(G),Z(U),Z(k),Z(G);let ht=s.length/3,ot=S.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);T(ot[0]),T(ot[1]),T(ot[3]),T(ot[1]),T(ot[2]),T(ot[3])}function Z(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function T(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ip(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $a[s.type]().fromJSON(s)),new n(i,t.options)}},Rp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-d),new xt(u,1-g),new xt(x,1-p)]:[new xt(o,1-l),new xt(h,1-d),new xt(f,1-g),new xt(m,1-p)]}};function Ip(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dr=class n extends Wa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Bn=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*u-a;for(let v=0;v<c;v++){let y=v*d-r;g.push(y,-S,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let v=S+c*p,y=S+c*(p+1),A=S+1+c*(p+1),w=S+1+c*p;f.push(v,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yi=class n extends Re{constructor(t=new Un([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;Fn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];Fn.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=Fn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){let S=x[m],v=S[0]+d,y=S[1]+d,A=S[2]+d;i.push(v,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fp(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Fp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ur=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new D,d=new D,u=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;a.push(x,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Br=class n extends Re{constructor(t=new Tr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new xt,h=new D,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),S(),p()}function m(v){h=t.getPointAt(v/e,h);let y=a.normals[v],A=a.binormals[v];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,I=Math.sin(R),E=-Math.cos(R);l.x=E*y.x+I*A.x,l.y=E*y.y+I*A.y,l.z=E*y.z+I*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let A=(s+1)*(v-1)+(y-1),w=(s+1)*v+(y-1),R=(s+1)*v+y,I=(s+1)*(v-1)+y;g.push(A,w,I),g.push(w,R,I)}}function S(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new $a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vi=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ka=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Aa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends qi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,o=2*e-i;break;case jl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=t,l=2*i-e;break;case jl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,S=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+S*a[c+A]+v*a[l+A]+y*a[d+A];return r}},ja=class extends qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},to=class extends qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Ua;var Mi=class extends cn{constructor(t,e,i){super(t,e,i)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=lr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};eo.prototype.ValueTypeName="color";var no=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};no.prototype.ValueTypeName="number";var io=class extends qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends cn{constructor(t,e,i){super(t,e,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=lr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hd=new ro,ao=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Or=class extends Nr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Kl=new ve,uu=new D,du=new D,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(du),e.updateMatrixWorld(),Kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yi=class extends mr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ac=class extends rc{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oo=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ic="\\[\\]\\.:\\/",Dp=new RegExp("["+Ic+"]","g"),Fc="[^"+Ic+"]",Up="[^"+Ic.replace("\\.","")+"]",Bp=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Lp=/(WCOD+)?/.source.replace("WCOD",Up),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),kp=new RegExp("^"+Bp+Lp+Np+Op+"$"),Vp=["material","materials","bones","map"],oc=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(t){let e=kp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=oc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var fu=new ve,Vr=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fu),this}intersectObject(t,e=!0,i=[]){return lc(t,this,i,e),i.sort(pu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)lc(t[s],this,i,e);return i.sort(pu),i}};function pu(n,t){return n.distance-t.distance}function lc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],t,e,!0)}}function Pc(n,t,e,i){let s=zp(i);switch(e){case vc:return n*t;case Sc:return n*t/s.components*s.byteLength;case So:return n*t/s.components*s.byteLength;case Ec:return n*t*2/s.components*s.byteLength;case Eo:return n*t*2/s.components*s.byteLength;case Mc:return n*t*3/s.components*s.byteLength;case gn:return n*t*4/s.components*s.byteLength;case bo:return n*t*4/s.components*s.byteLength;case Gr:case Wr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case To:case Ao:return Math.max(n,16)*Math.max(t,8)/4;case Co:case wo:return Math.max(n,8)*Math.max(t,8)/2;case Ro:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qo:case Yo:case $o:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zo:case Ko:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jo:case Qo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(n){switch(n){case En:case gc:return{byteLength:1,components:1};case Is:case xc:case Fs:return{byteLength:2,components:1};case vo:case Mo:return{byteLength:2,components:4};case bi:case yo:case Nn:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ud(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,c0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,h0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,y0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,M0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,H0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Z0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ng=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ig=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Kp,alphahash_pars_fragment:Jp,alphamap_fragment:Qp,alphamap_pars_fragment:jp,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:y0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:M0,displacementmap_pars_vertex:S0,displacementmap_vertex:E0,emissivemap_fragment:b0,emissivemap_pars_fragment:C0,colorspace_fragment:T0,colorspace_pars_fragment:w0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:I0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:H0,envmap_vertex:P0,fog_vertex:D0,fog_pars_vertex:U0,fog_fragment:B0,fog_pars_fragment:L0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:O0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:V0,lights_pars_begin:z0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:$0,lights_fragment_begin:Z0,lights_fragment_maps:K0,lights_fragment_end:J0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:Em,packing:bm,premultiplied_alpha_fragment:Cm,project_vertex:Tm,dithering_fragment:wm,dithering_pars_fragment:Am,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Dm,shadowmask_pars_fragment:Um,skinbase_vertex:Bm,skinning_pars_vertex:Lm,skinning_vertex:Nm,skinnormal_vertex:Om,specularmap_fragment:km,specularmap_pars_fragment:Vm,tonemapping_fragment:zm,tonemapping_pars_fragment:Hm,transmission_fragment:Gm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:$m,background_vert:Zm,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:jm,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:ag,linedashed_vert:og,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:yg,meshphysical_frag:vg,meshtoon_vert:Mg,meshtoon_frag:Sg,points_vert:Eg,points_frag:bg,shadow_vert:Cg,shadow_frag:Tg,sprite_vert:wg,sprite_frag:Ag},bt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},On={basic:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ge([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ge([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ge([bt.points,bt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ge([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ge([bt.common,bt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ge([bt.sprite,bt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ge([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ge([bt.lights,bt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};On.physical={uniforms:Ge([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var jo={r:0,b:0,g:0},Ji=new Sn,Rg=new ve;function Ig(n,t,e,i,s,r,a){let o=new Gt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,A=g(v);A===null?p(o,l):A&&A.isColor&&(p(A,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===zr)?(h===void 0&&(h=new tn(new _i(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Ki(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(y.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Ji)),h.material.toneMapped=se.getTransfer(A.colorSpace)!==ce,(d!==A||u!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new tn(new Bn(2,2),new He({name:"BackgroundMaterial",uniforms:Ki(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=se.getTransfer(A.colorSpace)!==ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=A,u=A.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(jo,Ac(n)),i.buffers.color.setClear(jo.r,jo.g,jo.b,y,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:S}}function Fg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,F,N,H,q){let Q=!1,Y=d(H,N,F);r!==Y&&(r=Y,c(r.object)),Q=f(M,H,N,q),Q&&g(M,H,N,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(M,F,N,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,F,N){let H=N.wireframe===!0,q=i[M.id];q===void 0&&(q={},i[M.id]=q);let Q=q[F.id];Q===void 0&&(Q={},q[F.id]=Q);let Y=Q[H];return Y===void 0&&(Y=u(l()),Q[H]=Y),Y}function u(M){let F=[],N=[],H=[];for(let q=0;q<e;q++)F[q]=0,N[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,F,N,H){let q=r.attributes,Q=F.attributes,Y=0,it=N.getAttributes();for(let W in it)if(it[W].location>=0){let O=q[W],nt=Q[W];if(nt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),O===void 0||O.attribute!==nt||nt&&O.data!==nt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==H}function g(M,F,N,H){let q={},Q=F.attributes,Y=0,it=N.getAttributes();for(let W in it)if(it[W].location>=0){let O=Q[W];O===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(O=M.instanceColor));let nt={};nt.attribute=O,O&&O.data&&(nt.data=O.data),q[W]=nt,Y++}r.attributes=q,r.attributesNum=Y,r.index=H}function x(){let M=r.newAttributes;for(let F=0,N=M.length;F<N;F++)M[F]=0}function m(M){p(M,0)}function p(M,F){let N=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;N[M]=1,H[M]===0&&(n.enableVertexAttribArray(M),H[M]=1),q[M]!==F&&(n.vertexAttribDivisor(M,F),q[M]=F)}function S(){let M=r.newAttributes,F=r.enabledAttributes;for(let N=0,H=F.length;N<H;N++)F[N]!==M[N]&&(n.disableVertexAttribArray(N),F[N]=0)}function v(M,F,N,H,q,Q,Y){Y===!0?n.vertexAttribIPointer(M,F,N,q,Q):n.vertexAttribPointer(M,F,N,H,q,Q)}function y(M,F,N,H){x();let q=H.attributes,Q=N.getAttributes(),Y=F.defaultAttributeValues;for(let it in Q){let W=Q[it];if(W.location>=0){let ct=q[it];if(ct===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let O=ct.normalized,nt=ct.itemSize,St=t.get(ct);if(St===void 0)continue;let ut=St.buffer,vt=St.type,Vt=St.bytesPerElement,J=vt===n.INT||vt===n.UNSIGNED_INT||ct.gpuType===yo;if(ct.isInterleavedBufferAttribute){let et=ct.data,_t=et.stride,yt=ct.offset;if(et.isInstancedInterleavedBuffer){for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et,et.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Et=0;Et<W.locationSize;Et++)v(W.location+Et,nt/W.locationSize,vt,O,_t*Vt,(yt+nt/W.locationSize*Et)*Vt,J)}else{if(ct.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)p(W.location+et,ct.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let et=0;et<W.locationSize;et++)m(W.location+et);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let et=0;et<W.locationSize;et++)v(W.location+et,nt/W.locationSize,vt,O,nt*Vt,nt/W.locationSize*et*Vt,J)}}else if(Y!==void 0){let O=Y[it];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(W.location,O);break;case 3:n.vertexAttrib3fv(W.location,O);break;case 4:n.vertexAttrib4fv(W.location,O);break;default:n.vertexAttrib1fv(W.location,O)}}}}S()}function A(){I();for(let M in i){let F=i[M];for(let N in F){let H=F[N];for(let q in H)h(H[q].object),delete H[q];delete F[N]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let F=i[M.id];for(let N in F){let H=F[N];for(let q in H)h(H[q].object),delete H[q];delete F[N]}delete i[M.id]}function R(M){for(let F in i){let N=i[F];if(N[M.id]===void 0)continue;let H=N[M.id];for(let q in H)h(H[q].object),delete H[q];delete N[M.id]}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Pg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==gn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==En&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!I)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:A,maxSamples:w}}function Ug(n){let t=this,e=null,i=0,s=!1,r=!1,a=new In,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,v=S*4,y=p.clippingState||null;l.value=y,y=h(g,u,v,f);for(let A=0;A!==v;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)a.copy(d[v]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Bg(n){let t=new WeakMap;function e(a,o){return o===go?a.mapping=$i:o===xo&&(a.mapping=Zi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===go||o===xo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Va(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ls=4,ud=[.125,.215,.35,.446,.526,.582],ts=20,Dc=new Yi,dd=new Gt,Uc=null,Bc=0,Lc=0,Nc=!1,ji=(1+Math.sqrt(5))/2,Bs=1/ji,fd=[new D(-ji,Bs,0),new D(ji,Bs,0),new D(-Bs,0,ji),new D(Bs,0,ji),new D(0,ji,-Bs),new D(0,ji,Bs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Lg=new D,nl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Lg}=r;Uc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uc,Bc,Lc),this._renderer.xr.enabled=Nc,t.scissorTest=!1,tl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Fs,format:gn,colorSpace:Gi,depthBuffer:!1},s=pd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(r)),this._blurMaterial=Og(r,t,e)}return s}_compileMaterial(t){let e=new tn(this._lodPlanes[0],t);this._renderer.compile(e,Dc)}_sceneToCubeUV(t,e,i,s,r){let l=new je(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(dd),d.toneMapping=ei,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Dn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new tn(new _i,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(dd),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let A=this._cubeSize;tl(s,y*A,v>2?A:0,A,A),d.setRenderTarget(s),p&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=S}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===$i||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;tl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Dc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fd[(s-r-1)%fd.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new tn(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let p=[],S=0;for(let R=0;R<ts;++R){let I=R/x,E=Math.exp(-I*I/2);p.push(E),R===0?S+=E:R<m&&(S+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let y=this._sizeLods[s],A=3*y*(s>v-Ls?s-v+Ls:0),w=4*(this._cubeSize-y);tl(e,A,w,3*y,2*y),l.setRenderTarget(e),l.render(d,Dc)}};function Ng(n){let t=[],e=[],i=[],s=n,r=n-Ls+1+ud.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ls?l=ud[a-n+Ls-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,I=w>2?0:-1,E=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(E,x*g*w),v.set(u,m*g*w);let M=[w,w,w,w,w,w];y.set(M,p*g*w)}let A=new Re;A.setAttribute("position",new Be(S,x)),A.setAttribute("uv",new Be(v,m)),A.setAttribute("faceIndex",new Be(y,p)),t.push(A),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function pd(n,t,e){let i=new Pn(n,t,e);return i.texture.mapping=zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Og(n,t,e){let i=new Float32Array(ts),s=new D(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function md(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function gd(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Yc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===go||l===xo,h=l===$i||l===Zi;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new nl(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new nl(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function zg(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let v=0,y=S.length;v<y;v+=3){let A=S[v+0],w=S[v+1],R=S[v+2];u.push(A,w,w,R,R,A)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let A=v+0,w=v+1,R=v+2;u.push(A,w,w,R,R,A)}}else return;let m=new(wc(u)?pr:fr)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Hg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*a,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wg(n,t,e){let i=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let E=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*A*4*d),R=new dr(w,y,A,d);R.type=Nn,R.needsUpdate=!0;let I=v*4;for(let M=0;M<d;M++){let F=m[M],N=p[M],H=S[M],q=y*A*4*M;for(let Q=0;Q<F.count;Q++){let Y=Q*I;f===!0&&(s.fromBufferAttribute(F,Q),w[q+Y+0]=s.x,w[q+Y+1]=s.y,w[q+Y+2]=s.z,w[q+Y+3]=0),g===!0&&(s.fromBufferAttribute(N,Q),w[q+Y+4]=s.x,w[q+Y+5]=s.y,w[q+Y+6]=s.z,w[q+Y+7]=0),x===!0&&(s.fromBufferAttribute(H,Q),w[q+Y+8]=s.x,w[q+Y+9]=s.y,w[q+Y+10]=s.z,w[q+Y+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new xt(y,A)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Xg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Bd=new on,xd=new vr(1,1),Ld=new dr,Nd=new Oa,Od=new gr,_d=[],yd=[],vd=new Float32Array(16),Md=new Float32Array(9),Sd=new Float32Array(4);function Os(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sl(n,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function Kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ie(e,i))return;Sd.set(i),n.uniformMatrix2fv(this.addr,!1,Sd),Fe(e,i)}}function Jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ie(e,i))return;Md.set(i),n.uniformMatrix3fv(this.addr,!1,Md),Fe(e,i)}}function Qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ie(e,i))return;vd.set(i),n.uniformMatrix4fv(this.addr,!1,vd),Fe(e,i)}}function jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function t1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function e1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function n1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function i1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function o1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xd.compareFunction=Cc,r=xd):r=Bd,e.setTexture2D(t||r,s)}function l1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nd,s)}function c1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Od,s)}function h1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ld,s)}function u1(n){switch(n){case 5126:return qg;case 35664:return Yg;case 35665:return $g;case 35666:return Zg;case 35674:return Kg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function d1(n,t){n.uniform1fv(this.addr,t)}function f1(n,t){let e=Os(t,this.size,2);n.uniform2fv(this.addr,e)}function p1(n,t){let e=Os(t,this.size,3);n.uniform3fv(this.addr,e)}function m1(n,t){let e=Os(t,this.size,4);n.uniform4fv(this.addr,e)}function g1(n,t){let e=Os(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function x1(n,t){let e=Os(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _1(n,t){let e=Os(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function y1(n,t){n.uniform1iv(this.addr,t)}function v1(n,t){n.uniform2iv(this.addr,t)}function M1(n,t){n.uniform3iv(this.addr,t)}function S1(n,t){n.uniform4iv(this.addr,t)}function E1(n,t){n.uniform1uiv(this.addr,t)}function b1(n,t){n.uniform2uiv(this.addr,t)}function C1(n,t){n.uniform3uiv(this.addr,t)}function T1(n,t){n.uniform4uiv(this.addr,t)}function w1(n,t,e){let i=this.cache,s=t.length,r=sl(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Bd,r[a])}function A1(n,t,e){let i=this.cache,s=t.length,r=sl(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nd,r[a])}function R1(n,t,e){let i=this.cache,s=t.length,r=sl(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Od,r[a])}function I1(n,t,e){let i=this.cache,s=t.length,r=sl(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ld,r[a])}function F1(n){switch(n){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return E1;case 36294:return b1;case 36295:return C1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return I1}}var kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}},Vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F1(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Ed(n,t){n.seq.push(t),n.map[t.id]=t}function P1(n,t,e){let i=n.name,s=i.length;for(Oc.lastIndex=0;;){let r=Oc.exec(i),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ed(e,c===void 0?new kc(o,n,t):new Vc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new zc(o),Ed(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);P1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function bd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var D1=37297,U1=0;function B1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Cd=new $t;function L1(n){se._getMatrix(Cd,se.workingColorSpace,n);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case cr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Td(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+B1(n.getShaderSource(t),o)}else return r}function N1(n,t){let e=L1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O1(n,t){let e;switch(t){case Ou:e="Linear";break;case ku:e="Reinhard";break;case Vu:e="Cineon";break;case zu:e="ACESFilmic";break;case Gu:e="AgX";break;case Wu:e="Neutral";break;case Hu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new D;function k1(){se.getLuminanceCoefficients(el);let n=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function z1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function H1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Yr(n){return n!==""}function wd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ad(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(G1,X1)}var W1=new Map;function X1(n,t){let e=Jt[t];if(e===void 0){let i=W1.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(n){return n.replace(q1,Y1)}function Y1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Id(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function Z1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $i:case Zi:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zi&&(t="ENVMAP_MODE_REFRACTION"),t}function J1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Nu:t="ENVMAP_BLENDING_ADD";break}return t}function Q1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function j1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$1(e),c=Z1(e),h=K1(e),d=J1(e),u=Q1(e),f=V1(e),g=z1(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(m=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ei?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),k1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Hc(a),a=wd(a,e),a=Ad(a,e),o=Hc(o),o=wd(o,e),o=Ad(o,e),a=Rd(a),o=Rd(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+a,y=S+p+o,A=bd(s,s.VERTEX_SHADER,v),w=bd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(F){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(A)||"",q=s.getShaderInfoLog(w)||"",Q=N.trim(),Y=H.trim(),it=q.trim(),W=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,w);else{let O=Td(s,A,"vertex"),nt=Td(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Q+`
`+O+`
`+nt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(Y===""||it==="")&&(ct=!1);ct&&(F.diagnostics={runnable:W,programLog:Q,vertexShader:{log:Y,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(A),s.deleteShader(w),I=new Ns(s,x),E=H1(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,D1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var tx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wc(t),e.set(t,i)),i}},Wc=class{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}};function ex(n,t,e,i,s,r,a){let o=new Ss,l=new Gc,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,F,N,H){let q=N.fog,Q=H.geometry,Y=E.isMeshStandardMaterial?N.environment:null,it=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),W=it&&it.mapping===zr?it.image.height:null,ct=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let O=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,nt=O!==void 0?O.length:0,St=0;Q.morphAttributes.position!==void 0&&(St=1),Q.morphAttributes.normal!==void 0&&(St=2),Q.morphAttributes.color!==void 0&&(St=3);let ut,vt,Vt,J;if(ct){let le=On[ct];ut=le.vertexShader,vt=le.fragmentShader}else ut=E.vertexShader,vt=E.fragmentShader,l.update(E),Vt=l.getVertexShaderID(E),J=l.getFragmentShaderID(E);let et=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),yt=H.isInstancedMesh===!0,Et=H.isBatchedMesh===!0,P=!!E.map,Z=!!E.matcap,T=!!it,j=!!E.aoMap,U=!!E.lightMap,k=!!E.bumpMap,G=!!E.normalMap,ht=!!E.displacementMap,ot=!!E.emissiveMap,lt=!!E.metalnessMap,Bt=!!E.roughnessMap,Nt=E.anisotropy>0,C=E.clearcoat>0,_=E.dispersion>0,L=E.iridescence>0,X=E.sheen>0,st=E.transmission>0,tt=Nt&&!!E.anisotropyMap,Ut=C&&!!E.clearcoatMap,gt=C&&!!E.clearcoatNormalMap,Ft=C&&!!E.clearcoatRoughnessMap,Pt=L&&!!E.iridescenceMap,dt=L&&!!E.iridescenceThicknessMap,wt=X&&!!E.sheenColorMap,Ht=X&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,Ct=!!E.specularColorMap,Zt=!!E.specularIntensityMap,B=st&&!!E.transmissionMap,mt=st&&!!E.thicknessMap,Mt=!!E.gradientMap,Rt=!!E.alphaMap,ft=E.alphaTest>0,at=!!E.alphaHash,Dt=!!E.extensions,Yt=ei;E.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let pe={shaderID:ct,shaderType:E.type,shaderName:E.name,vertexShader:ut,fragmentShader:vt,defines:E.defines,customVertexShaderID:Vt,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Et,batchingColor:Et&&H._colorsTexture!==null,instancing:yt,instancingColor:yt&&H.instanceColor!==null,instancingMorph:yt&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Gi,alphaToCoverage:!!E.alphaToCoverage,map:P,matcap:Z,envMap:T,envMapMode:T&&it.mapping,envMapCubeUVHeight:W,aoMap:j,lightMap:U,bumpMap:k,normalMap:G,displacementMap:u&&ht,emissiveMap:ot,normalMapObjectSpace:G&&E.normalMapType===$u,normalMapTangentSpace:G&&E.normalMapType===bc,metalnessMap:lt,roughnessMap:Bt,anisotropy:Nt,anisotropyMap:tt,clearcoat:C,clearcoatMap:Ut,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ft,dispersion:_,iridescence:L,iridescenceMap:Pt,iridescenceThicknessMap:dt,sheen:X,sheenColorMap:wt,sheenRoughnessMap:Ht,specularMap:Lt,specularColorMap:Ct,specularIntensityMap:Zt,transmission:st,transmissionMap:B,thicknessMap:mt,gradientMap:Mt,opaque:E.transparent===!1&&E.blending===zi&&E.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ft,alphaHash:at,combine:E.combine,mapUv:P&&x(E.map.channel),aoMapUv:j&&x(E.aoMap.channel),lightMapUv:U&&x(E.lightMap.channel),bumpMapUv:k&&x(E.bumpMap.channel),normalMapUv:G&&x(E.normalMap.channel),displacementMapUv:ht&&x(E.displacementMap.channel),emissiveMapUv:ot&&x(E.emissiveMap.channel),metalnessMapUv:lt&&x(E.metalnessMap.channel),roughnessMapUv:Bt&&x(E.roughnessMap.channel),anisotropyMapUv:tt&&x(E.anisotropyMap.channel),clearcoatMapUv:Ut&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(E.sheenRoughnessMap.channel),specularMapUv:Lt&&x(E.specularMap.channel),specularColorMapUv:Ct&&x(E.specularColorMap.channel),specularIntensityMapUv:Zt&&x(E.specularIntensityMap.channel),transmissionMapUv:B&&x(E.transmissionMap.channel),thicknessMapUv:mt&&x(E.thicknessMap.channel),alphaMapUv:Rt&&x(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(G||Nt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(P||Rt),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:St,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:P&&E.map.isVideoTexture===!0&&se.getTransfer(E.map.colorSpace)===ce,decodeVideoTextureEmissive:ot&&E.emissiveMap.isVideoTexture===!0&&se.getTransfer(E.emissiveMap.colorSpace)===ce,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===hn,flipSided:E.side===$e,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Dt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&E.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let F in E.defines)M.push(F),M.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(S(M,E),v(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function S(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function v(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){let M=g[E.type],F;if(M){let N=On[M];F=rd.clone(N.uniforms)}else F=E.uniforms;return F}function A(E,M){let F;for(let N=0,H=h.length;N<H;N++){let q=h[N];if(q.cacheKey===M){F=q,++F.usedTimes;break}}return F===void 0&&(F=new j1(n,M,E,r),h.push(F)),F}function w(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:I}}function nx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ix(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,f,g,x,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function o(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||ix),i.length>1&&i.sort(u||Fd),s.length>1&&s.sort(u||Fd)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function sx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Pd,n.set(i,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function rx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Gt};break;case"SpotLight":e={position:new D,direction:new D,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ox=0;function lx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cx(n){let t=new rx,e=ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ve,a=new ve;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,v=0,y=0,A=0,w=0,R=0;c.sort(lx);for(let E=0,M=c.length;E<M;E++){let F=c[E],N=F.color,H=F.intensity,q=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=N.r*H,d+=N.g*H,u+=N.b*H;else if(F.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(F.sh.coefficients[Y],H);R++}else if(F.isDirectionalLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let it=F.shadow,W=e.get(F);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=F.shadow.matrix,S++}i.directional[f]=Y,f++}else if(F.isSpotLight){let Y=t.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(N).multiplyScalar(H),Y.distance=q,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,i.spot[x]=Y;let it=F.shadow;if(F.map&&(i.spotLightMap[A]=F.map,A++,it.updateMatrices(F),F.castShadow&&w++),i.spotLightMatrix[x]=it.matrix,F.castShadow){let W=e.get(F);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=Q,y++}x++}else if(F.isRectAreaLight){let Y=t.get(F);Y.color.copy(N).multiplyScalar(H),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),i.rectArea[m]=Y,m++}else if(F.isPointLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let it=F.shadow,W=e.get(F);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,W.shadowCameraNear=it.camera.near,W.shadowCameraFar=it.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=F.shadow.matrix,v++}i.point[g]=Y,g++}else if(F.isHemisphereLight){let Y=t.get(F);Y.skyColor.copy(F.color).multiplyScalar(H),Y.groundColor.copy(F.groundColor).multiplyScalar(H),i.hemi[p]=Y,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==v||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=v,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=R,i.version=ox++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Dd(n){let t=new cx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function hx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Dd(n),t.set(s,[o])):r>=a.length?(o=new Dd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function fx(n,t,e){let i=new bs,s=new xt,r=new xt,a=new _e,o=new Ka({depthPacking:Yu}),l=new Ja,c={},h=e.maxTextureSize,d={[Kn]:$e,[$e]:Kn,[hn]:hn},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let p=this.type;this.render=function(w,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),M=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ti),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==Ln&&this.type===Ln,q=p===Ln&&this.type!==Ln;for(let Q=0,Y=w.length;Q<Y;Q++){let it=w[Q],W=it.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ct=W.getFrameExtents();if(s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y)),W.map===null||H===!0||q===!0){let nt=this.type!==Ln?{minFilter:mn,magFilter:mn}:{};W.map!==null&&W.map.dispose(),W.map=new Pn(s.x,s.y,nt),W.map.texture.name=it.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let O=W.getViewportCount();for(let nt=0;nt<O;nt++){let St=W.getViewport(nt);a.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),N.viewport(a),W.updateMatrices(it,nt),i=W.getFrustum(),y(R,I,W.camera,it,this.type)}W.isPointLightShadow!==!0&&this.type===Ln&&S(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,M,F)};function S(w,R){let I=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Pn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,I,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,I,f,x,null)}function v(w,R,I,E){let M=null,F=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)M=F;else if(M=I.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=M.uuid,H=R.uuid,q=c[N];q===void 0&&(q={},c[N]=q);let Q=q[H];Q===void 0&&(Q=M.clone(),q[H]=Q,R.addEventListener("dispose",A)),M=Q}if(M.visible=R.visible,M.wireframe=R.wireframe,E===Ln?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=I}return M}function y(w,R,I,E,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ln)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let H=t.update(w),q=w.material;if(Array.isArray(q)){let Q=H.groups;for(let Y=0,it=Q.length;Y<it;Y++){let W=Q[Y],ct=q[W.materialIndex];if(ct&&ct.visible){let O=v(w,ct,E,M);w.onBeforeShadow(n,w,R,I,H,O,W),n.renderBufferDirect(I,null,H,O,w,W),w.onAfterShadow(n,w,R,I,H,O,W)}}}else if(q.visible){let Q=v(w,q,E,M);w.onBeforeShadow(n,w,R,I,H,Q,null),n.renderBufferDirect(I,null,H,Q,w,null),w.onAfterShadow(n,w,R,I,H,Q,null)}}let N=w.children;for(let H=0,q=N.length;H<q;H++)y(N[H],R,I,E,M)}function A(w){w.target.removeEventListener("dispose",A);for(let I in c){let E=c[I],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var px={[lo]:co,[ho]:po,[uo]:mo,[Hi]:fo,[co]:lo,[po]:ho,[mo]:uo,[fo]:Hi};function mx(n,t){function e(){let B=!1,mt=new _e,Mt=null,Rt=new _e(0,0,0,0);return{setMask:function(ft){Mt!==ft&&!B&&(n.colorMask(ft,ft,ft,ft),Mt=ft)},setLocked:function(ft){B=ft},setClear:function(ft,at,Dt,Yt,pe){pe===!0&&(ft*=Yt,at*=Yt,Dt*=Yt),mt.set(ft,at,Dt,Yt),Rt.equals(mt)===!1&&(n.clearColor(ft,at,Dt,Yt),Rt.copy(mt))},reset:function(){B=!1,Mt=null,Rt.set(-1,0,0,0)}}}function i(){let B=!1,mt=!1,Mt=null,Rt=null,ft=null;return{setReversed:function(at){if(mt!==at){let Dt=t.get("EXT_clip_control");at?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),mt=at;let Yt=ft;ft=null,this.setClear(Yt)}},getReversed:function(){return mt},setTest:function(at){at?et(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(at){Mt!==at&&!B&&(n.depthMask(at),Mt=at)},setFunc:function(at){if(mt&&(at=px[at]),Rt!==at){switch(at){case lo:n.depthFunc(n.NEVER);break;case co:n.depthFunc(n.ALWAYS);break;case ho:n.depthFunc(n.LESS);break;case Hi:n.depthFunc(n.LEQUAL);break;case uo:n.depthFunc(n.EQUAL);break;case fo:n.depthFunc(n.GEQUAL);break;case po:n.depthFunc(n.GREATER);break;case mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=at}},setLocked:function(at){B=at},setClear:function(at){ft!==at&&(mt&&(at=1-at),n.clearDepth(at),ft=at)},reset:function(){B=!1,Mt=null,Rt=null,ft=null,mt=!1}}}function s(){let B=!1,mt=null,Mt=null,Rt=null,ft=null,at=null,Dt=null,Yt=null,pe=null;return{setTest:function(le){B||(le?et(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(le){mt!==le&&!B&&(n.stencilMask(le),mt=le)},setFunc:function(le,Vn,wn){(Mt!==le||Rt!==Vn||ft!==wn)&&(n.stencilFunc(le,Vn,wn),Mt=le,Rt=Vn,ft=wn)},setOp:function(le,Vn,wn){(at!==le||Dt!==Vn||Yt!==wn)&&(n.stencilOp(le,Vn,wn),at=le,Dt=Vn,Yt=wn)},setLocked:function(le){B=le},setClear:function(le){pe!==le&&(n.clearStencil(le),pe=le)},reset:function(){B=!1,mt=null,Mt=null,Rt=null,ft=null,at=null,Dt=null,Yt=null,pe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,A=null,w=null,R=new Gt(0,0,0),I=0,E=!1,M=null,F=null,N=null,H=null,q=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,it=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=it>=2);let ct=null,O={},nt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),ut=new _e().fromArray(nt),vt=new _e().fromArray(St);function Vt(B,mt,Mt,Rt){let ft=new Uint8Array(4),at=n.createTexture();n.bindTexture(B,at),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<Mt;Dt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(mt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return at}let J={};J[n.TEXTURE_2D]=Vt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(n.DEPTH_TEST),a.setFunc(Hi),k(!1),G(cc),et(n.CULL_FACE),j(ti);function et(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function _t(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function yt(B,mt){return d[B]!==mt?(n.bindFramebuffer(B,mt),d[B]=mt,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=mt),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Et(B,mt){let Mt=f,Rt=!1;if(B){Mt=u.get(mt),Mt===void 0&&(Mt=[],u.set(mt,Mt));let ft=B.textures;if(Mt.length!==ft.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Dt=ft.length;at<Dt;at++)Mt[at]=n.COLOR_ATTACHMENT0+at;Mt.length=ft.length,Rt=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(Mt)}function P(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Z={[gi]:n.FUNC_ADD,[yu]:n.FUNC_SUBTRACT,[vu]:n.FUNC_REVERSE_SUBTRACT};Z[Mu]=n.MIN,Z[Su]=n.MAX;let T={[Eu]:n.ZERO,[bu]:n.ONE,[Cu]:n.SRC_COLOR,[Ia]:n.SRC_ALPHA,[Fu]:n.SRC_ALPHA_SATURATE,[Ru]:n.DST_COLOR,[wu]:n.DST_ALPHA,[Tu]:n.ONE_MINUS_SRC_COLOR,[Fa]:n.ONE_MINUS_SRC_ALPHA,[Iu]:n.ONE_MINUS_DST_COLOR,[Au]:n.ONE_MINUS_DST_ALPHA,[Pu]:n.CONSTANT_COLOR,[Du]:n.ONE_MINUS_CONSTANT_COLOR,[Uu]:n.CONSTANT_ALPHA,[Bu]:n.ONE_MINUS_CONSTANT_ALPHA};function j(B,mt,Mt,Rt,ft,at,Dt,Yt,pe,le){if(B===ti){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(et(n.BLEND),x=!0),B!==_u){if(B!==m||le!==E){if((p!==gi||y!==gi)&&(n.blendEquation(n.FUNC_ADD),p=gi,y=gi),le)switch(B){case zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFunc(n.ONE,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,v=null,A=null,w=null,R.set(0,0,0),I=0,m=B,E=le}return}ft=ft||mt,at=at||Mt,Dt=Dt||Rt,(mt!==p||ft!==y)&&(n.blendEquationSeparate(Z[mt],Z[ft]),p=mt,y=ft),(Mt!==S||Rt!==v||at!==A||Dt!==w)&&(n.blendFuncSeparate(T[Mt],T[Rt],T[at],T[Dt]),S=Mt,v=Rt,A=at,w=Dt),(Yt.equals(R)===!1||pe!==I)&&(n.blendColor(Yt.r,Yt.g,Yt.b,pe),R.copy(Yt),I=pe),m=B,E=!1}function U(B,mt){B.side===hn?_t(n.CULL_FACE):et(n.CULL_FACE);let Mt=B.side===$e;mt&&(Mt=!Mt),k(Mt),B.blending===zi&&B.transparent===!1?j(ti):j(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Rt=B.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ot(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function k(B){M!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),M=B)}function G(B){B!==mu?(et(n.CULL_FACE),B!==F&&(B===cc?n.cullFace(n.BACK):B===gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),F=B}function ht(B){B!==N&&(Y&&n.lineWidth(B),N=B)}function ot(B,mt,Mt){B?(et(n.POLYGON_OFFSET_FILL),(H!==mt||q!==Mt)&&(n.polygonOffset(mt,Mt),H=mt,q=Mt)):_t(n.POLYGON_OFFSET_FILL)}function lt(B){B?et(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function Bt(B){B===void 0&&(B=n.TEXTURE0+Q-1),ct!==B&&(n.activeTexture(B),ct=B)}function Nt(B,mt,Mt){Mt===void 0&&(ct===null?Mt=n.TEXTURE0+Q-1:Mt=ct);let Rt=O[Mt];Rt===void 0&&(Rt={type:void 0,texture:void 0},O[Mt]=Rt),(Rt.type!==B||Rt.texture!==mt)&&(ct!==Mt&&(n.activeTexture(Mt),ct=Mt),n.bindTexture(B,mt||J[B]),Rt.type=B,Rt.texture=mt)}function C(){let B=O[ct];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(B){ut.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ut.copy(B))}function Ht(B){vt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),vt.copy(B))}function Lt(B,mt){let Mt=c.get(mt);Mt===void 0&&(Mt=new WeakMap,c.set(mt,Mt));let Rt=Mt.get(B);Rt===void 0&&(Rt=n.getUniformBlockIndex(mt,B.name),Mt.set(B,Rt))}function Ct(B,mt){let Rt=c.get(mt).get(B);l.get(mt)!==Rt&&(n.uniformBlockBinding(mt,Rt,B.__bindingPointIndex),l.set(mt,Rt))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,O={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,A=null,w=null,R=new Gt(0,0,0),I=0,E=!1,M=null,F=null,N=null,H=null,q=null,ut.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:_t,bindFramebuffer:yt,drawBuffers:Et,useProgram:P,setBlending:j,setMaterial:U,setFlipSided:k,setCullFace:G,setLineWidth:ht,setPolygonOffset:ot,setScissorTest:lt,activeTexture:Bt,bindTexture:Nt,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:L,texImage2D:Pt,texImage3D:dt,updateUBOMapping:Lt,uniformBlockBinding:Ct,texStorage2D:gt,texStorage3D:Ft,texSubImage2D:X,texSubImage3D:st,compressedTexSubImage2D:tt,compressedTexSubImage3D:Ut,scissor:wt,viewport:Ht,reset:Zt}}function gx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return f?new OffscreenCanvas(C,_):ur("canvas")}function x(C,_,L){let X=1,st=Nt(C);if((st.width>L||st.height>L)&&(X=L/Math.max(st.width,st.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let tt=Math.floor(X*st.width),Ut=Math.floor(X*st.height);d===void 0&&(d=g(tt,Ut));let gt=_?g(tt,Ut):d;return gt.width=tt,gt.height=Ut,gt.getContext("2d").drawImage(C,0,0,tt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+Ut+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,_,L,X,st=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=_;if(_===n.RED&&(L===n.FLOAT&&(tt=n.R32F),L===n.HALF_FLOAT&&(tt=n.R16F),L===n.UNSIGNED_BYTE&&(tt=n.R8)),_===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(tt=n.R8UI),L===n.UNSIGNED_SHORT&&(tt=n.R16UI),L===n.UNSIGNED_INT&&(tt=n.R32UI),L===n.BYTE&&(tt=n.R8I),L===n.SHORT&&(tt=n.R16I),L===n.INT&&(tt=n.R32I)),_===n.RG&&(L===n.FLOAT&&(tt=n.RG32F),L===n.HALF_FLOAT&&(tt=n.RG16F),L===n.UNSIGNED_BYTE&&(tt=n.RG8)),_===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(tt=n.RG8UI),L===n.UNSIGNED_SHORT&&(tt=n.RG16UI),L===n.UNSIGNED_INT&&(tt=n.RG32UI),L===n.BYTE&&(tt=n.RG8I),L===n.SHORT&&(tt=n.RG16I),L===n.INT&&(tt=n.RG32I)),_===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),L===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),L===n.UNSIGNED_INT&&(tt=n.RGB32UI),L===n.BYTE&&(tt=n.RGB8I),L===n.SHORT&&(tt=n.RGB16I),L===n.INT&&(tt=n.RGB32I)),_===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),L===n.UNSIGNED_INT&&(tt=n.RGBA32UI),L===n.BYTE&&(tt=n.RGBA8I),L===n.SHORT&&(tt=n.RGBA16I),L===n.INT&&(tt=n.RGBA32I)),_===n.RGB&&(L===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),_===n.RGBA){let Ut=st?cr:se.getTransfer(X);L===n.FLOAT&&(tt=n.RGBA32F),L===n.HALF_FLOAT&&(tt=n.RGBA16F),L===n.UNSIGNED_BYTE&&(tt=Ut===ce?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(C,_){let L;return C?_===null||_===bi||_===Ps?L=n.DEPTH24_STENCIL8:_===Nn?L=n.DEPTH32F_STENCIL8:_===Is&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===bi||_===Ps?L=n.DEPTH_COMPONENT24:_===Nn?L=n.DEPTH_COMPONENT32F:_===Is&&(L=n.DEPTH_COMPONENT16),L}function A(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==Mn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function w(C){let _=C.target;_.removeEventListener("dispose",w),I(_),_.isVideoTexture&&h.delete(_)}function R(C){let _=C.target;_.removeEventListener("dispose",R),M(_)}function I(C){let _=i.get(C);if(_.__webglInit===void 0)return;let L=C.source,X=u.get(L);if(X){let st=X[_.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(C),Object.keys(X).length===0&&u.delete(L)}i.remove(C)}function E(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let L=C.source,X=u.get(L);delete X[_.__cacheKey],a.memory.textures--}function M(C){let _=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let st=0;st<_.__webglFramebuffer[X].length;st++)n.deleteFramebuffer(_.__webglFramebuffer[X][st]);else n.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)n.deleteFramebuffer(_.__webglFramebuffer[X]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let L=C.textures;for(let X=0,st=L.length;X<st;X++){let tt=i.get(L[X]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),a.memory.textures--),i.remove(L[X])}i.remove(C)}let F=0;function N(){F=0}function H(){let C=F;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function q(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function Q(C,_){let L=i.get(C);if(C.isVideoTexture&&lt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&L.__version!==C.version){let X=C.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(L,C,_);return}}else C.isExternalTexture&&(L.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+_)}function Y(C,_){let L=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&L.__version!==C.version){J(L,C,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+_)}function it(C,_){let L=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&L.__version!==C.version){J(L,C,_);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+_)}function W(C,_){let L=i.get(C);if(C.version>0&&L.__version!==C.version){et(L,C,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+_)}let ct={[Pa]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},O={[mn]:n.NEAREST,[Xu]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[_o]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},nt={[Zu]:n.NEVER,[ed]:n.ALWAYS,[Ku]:n.LESS,[Cc]:n.LEQUAL,[Ju]:n.EQUAL,[td]:n.GEQUAL,[Qu]:n.GREATER,[ju]:n.NOTEQUAL};function St(C,_){if(_.type===Nn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Mn||_.magFilter===_o||_.magFilter===Hr||_.magFilter===Ei||_.minFilter===Mn||_.minFilter===_o||_.minFilter===Hr||_.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ct[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ct[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ct[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,O[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,O[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,nt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===mn||_.minFilter!==Hr&&_.minFilter!==Ei||_.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ut(C,_){let L=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",w));let X=_.source,st=u.get(X);st===void 0&&(st={},u.set(X,st));let tt=q(_);if(tt!==C.__cacheKey){st[tt]===void 0&&(st[tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,L=!0),st[tt].usedTimes++;let Ut=st[C.__cacheKey];Ut!==void 0&&(st[C.__cacheKey].usedTimes--,Ut.usedTimes===0&&E(_)),C.__cacheKey=tt,C.__webglTexture=st[tt].texture}return L}function vt(C,_,L){return Math.floor(Math.floor(C/L)/_)}function Vt(C,_,L,X){let tt=C.updateRanges;if(tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,L,X,_.data);else{tt.sort((dt,wt)=>dt.start-wt.start);let Ut=0;for(let dt=1;dt<tt.length;dt++){let wt=tt[Ut],Ht=tt[dt],Lt=wt.start+wt.count,Ct=vt(Ht.start,_.width,4),Zt=vt(wt.start,_.width,4);Ht.start<=Lt+1&&Ct===Zt&&vt(Ht.start+Ht.count-1,_.width,4)===Ct?wt.count=Math.max(wt.count,Ht.start+Ht.count-wt.start):(++Ut,tt[Ut]=Ht)}tt.length=Ut+1;let gt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let dt=0,wt=tt.length;dt<wt;dt++){let Ht=tt[dt],Lt=Math.floor(Ht.start/4),Ct=Math.ceil(Ht.count/4),Zt=Lt%_.width,B=Math.floor(Lt/_.width),mt=Ct,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Zt,B,mt,Mt,L,X,_.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function J(C,_,L){let X=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=n.TEXTURE_3D);let st=ut(C,_),tt=_.source;e.bindTexture(X,C.__webglTexture,n.TEXTURE0+L);let Ut=i.get(tt);if(tt.version!==Ut.__version||st===!0){e.activeTexture(n.TEXTURE0+L);let gt=se.getPrimaries(se.workingColorSpace),Ft=_.colorSpace===ni?null:se.getPrimaries(_.colorSpace),Pt=_.colorSpace===ni||gt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let dt=x(_.image,!1,s.maxTextureSize);dt=Bt(_,dt);let wt=r.convert(_.format,_.colorSpace),Ht=r.convert(_.type),Lt=v(_.internalFormat,wt,Ht,_.colorSpace,_.isVideoTexture);St(X,_);let Ct,Zt=_.mipmaps,B=_.isVideoTexture!==!0,mt=Ut.__version===void 0||st===!0,Mt=tt.dataReady,Rt=A(_,dt);if(_.isDepthTexture)Lt=y(_.format===Ds,_.type),mt&&(B?e.texStorage2D(n.TEXTURE_2D,1,Lt,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,dt.width,dt.height,0,wt,Ht,null));else if(_.isDataTexture)if(Zt.length>0){B&&mt&&e.texStorage2D(n.TEXTURE_2D,Rt,Lt,Zt[0].width,Zt[0].height);for(let ft=0,at=Zt.length;ft<at;ft++)Ct=Zt[ft],B?Mt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,wt,Ht,Ct.data):e.texImage2D(n.TEXTURE_2D,ft,Lt,Ct.width,Ct.height,0,wt,Ht,Ct.data);_.generateMipmaps=!1}else B?(mt&&e.texStorage2D(n.TEXTURE_2D,Rt,Lt,dt.width,dt.height),Mt&&Vt(_,dt,wt,Ht)):e.texImage2D(n.TEXTURE_2D,0,Lt,dt.width,dt.height,0,wt,Ht,dt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){B&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Lt,Zt[0].width,Zt[0].height,dt.depth);for(let ft=0,at=Zt.length;ft<at;ft++)if(Ct=Zt[ft],_.format!==gn)if(wt!==null)if(B){if(Mt)if(_.layerUpdates.size>0){let Dt=Pc(Ct.width,Ct.height,_.format,_.type);for(let Yt of _.layerUpdates){let pe=Ct.data.subarray(Yt*Dt/Ct.data.BYTES_PER_ELEMENT,(Yt+1)*Dt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Yt,Ct.width,Ct.height,1,wt,pe)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,dt.depth,wt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Lt,Ct.width,Ct.height,dt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,dt.depth,wt,Ht,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Lt,Ct.width,Ct.height,dt.depth,0,wt,Ht,Ct.data)}else{B&&mt&&e.texStorage2D(n.TEXTURE_2D,Rt,Lt,Zt[0].width,Zt[0].height);for(let ft=0,at=Zt.length;ft<at;ft++)Ct=Zt[ft],_.format!==gn?wt!==null?B?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,wt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Lt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Mt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,wt,Ht,Ct.data):e.texImage2D(n.TEXTURE_2D,ft,Lt,Ct.width,Ct.height,0,wt,Ht,Ct.data)}else if(_.isDataArrayTexture)if(B){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Lt,dt.width,dt.height,dt.depth),Mt)if(_.layerUpdates.size>0){let ft=Pc(dt.width,dt.height,_.format,_.type);for(let at of _.layerUpdates){let Dt=dt.data.subarray(at*ft/dt.data.BYTES_PER_ELEMENT,(at+1)*ft/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,dt.width,dt.height,1,wt,Ht,Dt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,wt,Ht,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,dt.width,dt.height,dt.depth,0,wt,Ht,dt.data);else if(_.isData3DTexture)B?(mt&&e.texStorage3D(n.TEXTURE_3D,Rt,Lt,dt.width,dt.height,dt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,wt,Ht,dt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,dt.width,dt.height,dt.depth,0,wt,Ht,dt.data);else if(_.isFramebufferTexture){if(mt)if(B)e.texStorage2D(n.TEXTURE_2D,Rt,Lt,dt.width,dt.height);else{let ft=dt.width,at=dt.height;for(let Dt=0;Dt<Rt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Lt,ft,at,0,wt,Ht,null),ft>>=1,at>>=1}}else if(Zt.length>0){if(B&&mt){let ft=Nt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Rt,Lt,ft.width,ft.height)}for(let ft=0,at=Zt.length;ft<at;ft++)Ct=Zt[ft],B?Mt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt,Ht,Ct):e.texImage2D(n.TEXTURE_2D,ft,Lt,wt,Ht,Ct);_.generateMipmaps=!1}else if(B){if(mt){let ft=Nt(dt);e.texStorage2D(n.TEXTURE_2D,Rt,Lt,ft.width,ft.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Ht,dt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,wt,Ht,dt);m(_)&&p(X),Ut.__version=tt.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function et(C,_,L){if(_.image.length!==6)return;let X=ut(C,_),st=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+L);let tt=i.get(st);if(st.version!==tt.__version||X===!0){e.activeTexture(n.TEXTURE0+L);let Ut=se.getPrimaries(se.workingColorSpace),gt=_.colorSpace===ni?null:se.getPrimaries(_.colorSpace),Ft=_.colorSpace===ni||Ut===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Pt=_.isCompressedTexture||_.image[0].isCompressedTexture,dt=_.image[0]&&_.image[0].isDataTexture,wt=[];for(let at=0;at<6;at++)!Pt&&!dt?wt[at]=x(_.image[at],!0,s.maxCubemapSize):wt[at]=dt?_.image[at].image:_.image[at],wt[at]=Bt(_,wt[at]);let Ht=wt[0],Lt=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),Zt=v(_.internalFormat,Lt,Ct,_.colorSpace),B=_.isVideoTexture!==!0,mt=tt.__version===void 0||X===!0,Mt=st.dataReady,Rt=A(_,Ht);St(n.TEXTURE_CUBE_MAP,_);let ft;if(Pt){B&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Zt,Ht.width,Ht.height);for(let at=0;at<6;at++){ft=wt[at].mipmaps;for(let Dt=0;Dt<ft.length;Dt++){let Yt=ft[Dt];_.format!==gn?Lt!==null?B?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt,0,0,Yt.width,Yt.height,Lt,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt,Zt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt,0,0,Yt.width,Yt.height,Lt,Ct,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt,Zt,Yt.width,Yt.height,0,Lt,Ct,Yt.data)}}}else{if(ft=_.mipmaps,B&&mt){ft.length>0&&Rt++;let at=Nt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Zt,at.width,at.height)}for(let at=0;at<6;at++)if(dt){B?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,wt[at].width,wt[at].height,Lt,Ct,wt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Zt,wt[at].width,wt[at].height,0,Lt,Ct,wt[at].data);for(let Dt=0;Dt<ft.length;Dt++){let pe=ft[Dt].image[at].image;B?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt+1,0,0,pe.width,pe.height,Lt,Ct,pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt+1,Zt,pe.width,pe.height,0,Lt,Ct,pe.data)}}else{B?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Lt,Ct,wt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Zt,Lt,Ct,wt[at]);for(let Dt=0;Dt<ft.length;Dt++){let Yt=ft[Dt];B?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt+1,0,0,Lt,Ct,Yt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Dt+1,Zt,Lt,Ct,Yt.image[at])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),tt.__version=st.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function _t(C,_,L,X,st,tt){let Ut=r.convert(L.format,L.colorSpace),gt=r.convert(L.type),Ft=v(L.internalFormat,Ut,gt,L.colorSpace),Pt=i.get(_),dt=i.get(L);if(dt.__renderTarget=_,!Pt.__hasExternalTextures){let wt=Math.max(1,_.width>>tt),Ht=Math.max(1,_.height>>tt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,Ft,wt,Ht,_.depth,0,Ut,gt,null):e.texImage2D(st,tt,Ft,wt,Ht,0,Ut,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ot(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,st,dt.__webglTexture,0,ht(_)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,st,dt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(C,_,L){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let X=_.depthTexture,st=X&&X.isDepthTexture?X.type:null,tt=y(_.stencilBuffer,st),Ut=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=ht(_);ot(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,tt,_.width,_.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,tt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,tt,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,C)}else{let X=_.textures;for(let st=0;st<X.length;st++){let tt=X[st],Ut=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),Ft=v(tt.internalFormat,Ut,gt,tt.colorSpace),Pt=ht(_);L&&ot(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,Ft,_.width,_.height):ot(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,Ft,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(_.depthTexture);X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Q(_.depthTexture,0);let st=X.__webglTexture,tt=ht(_);if(_.depthTexture.format===_s)ot(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(_.depthTexture.format===Ds)ot(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function P(C){let _=i.get(C),L=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let X=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){let st=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",st)};X.addEventListener("dispose",st),_.__depthDisposeCallback=st}_.__boundDepthTexture=X}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let X=C.texture.mipmaps;X&&X.length>0?Et(_.__webglFramebuffer[0],C):Et(_.__webglFramebuffer,C)}else if(L){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=n.createRenderbuffer(),yt(_.__webglDepthbuffer[X],C,!1);else{let st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,tt)}}else{let X=C.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),yt(_.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(C,_,L){let X=i.get(C);_!==void 0&&_t(X.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&P(C)}function T(C){let _=C.texture,L=i.get(C),X=i.get(_);C.addEventListener("dispose",R);let st=C.textures,tt=C.isWebGLCubeRenderTarget===!0,Ut=st.length>1;if(Ut||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=_.version,a.memory.textures++),tt){L.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer[gt]=[];for(let Ft=0;Ft<_.mipmaps.length;Ft++)L.__webglFramebuffer[gt][Ft]=n.createFramebuffer()}else L.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer=[];for(let gt=0;gt<_.mipmaps.length;gt++)L.__webglFramebuffer[gt]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let gt=0,Ft=st.length;gt<Ft;gt++){let Pt=i.get(st[gt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){let Ft=st[gt];L.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[gt]);let Pt=r.convert(Ft.format,Ft.colorSpace),dt=r.convert(Ft.type),wt=v(Ft.internalFormat,Pt,dt,Ft.colorSpace,C.isXRRenderTarget===!0),Ht=ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,wt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,L.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(L.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),St(n.TEXTURE_CUBE_MAP,_);for(let gt=0;gt<6;gt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ft=0;Ft<_.mipmaps.length;Ft++)_t(L.__webglFramebuffer[gt][Ft],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft);else _t(L.__webglFramebuffer[gt],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(_)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let gt=0,Ft=st.length;gt<Ft;gt++){let Pt=st[gt],dt=i.get(Pt),wt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(wt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,dt.__webglTexture),St(wt,Pt),_t(L.__webglFramebuffer,C,Pt,n.COLOR_ATTACHMENT0+gt,wt,0),m(Pt)&&p(wt)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,X.__webglTexture),St(gt,_),_.mipmaps&&_.mipmaps.length>0)for(let Ft=0;Ft<_.mipmaps.length;Ft++)_t(L.__webglFramebuffer[Ft],C,_,n.COLOR_ATTACHMENT0,gt,Ft);else _t(L.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,gt,0);m(_)&&p(gt),e.unbindTexture()}C.depthBuffer&&P(C)}function j(C){let _=C.textures;for(let L=0,X=_.length;L<X;L++){let st=_[L];if(m(st)){let tt=S(C),Ut=i.get(st).__webglTexture;e.bindTexture(tt,Ut),p(tt),e.unbindTexture()}}}let U=[],k=[];function G(C){if(C.samples>0){if(ot(C)===!1){let _=C.textures,L=C.width,X=C.height,st=n.COLOR_BUFFER_BIT,tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(C),gt=_.length>1;if(gt)for(let Pt=0;Pt<_.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Ft=C.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<_.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let dt=i.get(_[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,L,X,0,0,L,X,st,n.NEAREST),l===!0&&(U.length=0,k.length=0,U.push(n.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(U.push(tt),k.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Pt=0;Pt<_.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let dt=i.get(_[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let _=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function lt(C){let _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function Bt(C,_){let L=C.colorSpace,X=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||L!==Gi&&L!==ni&&(se.getTransfer(L)===ce?(X!==gn||st!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),_}function Nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=it,this.setTextureCube=W,this.rebindTextures=Z,this.setupRenderTarget=T,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ot}function xx(n,t){function e(i,s=ni){let r,a=se.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_c)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gc)return n.BYTE;if(i===xc)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===yo)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===vc)return n.ALPHA;if(i===Mc)return n.RGB;if(i===gn)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Sc)return n.RED;if(i===So)return n.RED_INTEGER;if(i===Ec)return n.RG;if(i===Eo)return n.RG_INTEGER;if(i===bo)return n.RGBA_INTEGER;if(i===Gr||i===Wr||i===Xr||i===qr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Co||i===To||i===wo||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Io||i===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Io)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Po||i===Do||i===Uo||i===Bo||i===Lo||i===No||i===Oo||i===ko||i===Vo||i===zo||i===Ho||i===Go||i===Wo||i===Xo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Po)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Do)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ko)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ho)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Go)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qo||i===Yo||i===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qo)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zo||i===Ko||i===Jo||i===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new He({vertexShader:_x,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Jn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Xc,p={},S=e.getContextAttributes(),v=null,y=null,A=[],w=[],R=new xt,I=null,E=new je;E.viewport=new _e;let M=new je;M.viewport=new _e;let F=[E,M],N=new oo,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let et=A[J];return et===void 0&&(et=new Es,A[J]=et),et.getTargetRaySpace()},this.getControllerGrip=function(J){let et=A[J];return et===void 0&&(et=new Es,A[J]=et),et.getGripSpace()},this.getHand=function(J){let et=A[J];return et===void 0&&(et=new Es,A[J]=et),et.getHandSpace()};function Q(J){let et=w.indexOf(J.inputSource);if(et===-1)return;let _t=A[et];_t!==void 0&&(_t.update(J.inputSource,J.frame,c||a),_t.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",it);for(let J=0;J<A.length;J++){let et=w[J];et!==null&&(w[J]=null,A[J].disconnect(et))}H=null,q=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(v),f=null,u=null,d=null,s=null,y=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",it),S.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,yt=null,Et=null;S.depth&&(Et=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=S.stencil?Ds:_s,yt=S.stencil?Ps:bi);let P={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(P),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Pn(u.textureWidth,u.textureHeight,{format:gn,type:En,depthTexture:new vr(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Pn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(J){for(let et=0;et<J.removed.length;et++){let _t=J.removed[et],yt=w.indexOf(_t);yt>=0&&(w[yt]=null,A[yt].disconnect(_t))}for(let et=0;et<J.added.length;et++){let _t=J.added[et],yt=w.indexOf(_t);if(yt===-1){for(let P=0;P<A.length;P++)if(P>=w.length){w.push(_t),yt=P;break}else if(w[P]===null){w[P]=_t,yt=P;break}if(yt===-1)break}let Et=A[yt];Et&&Et.connect(_t)}}let W=new D,ct=new D;function O(J,et,_t){W.setFromMatrixPosition(et.matrixWorld),ct.setFromMatrixPosition(_t.matrixWorld);let yt=W.distanceTo(ct),Et=et.projectionMatrix.elements,P=_t.projectionMatrix.elements,Z=Et[14]/(Et[10]-1),T=Et[14]/(Et[10]+1),j=(Et[9]+1)/Et[5],U=(Et[9]-1)/Et[5],k=(Et[8]-1)/Et[0],G=(P[8]+1)/P[0],ht=Z*k,ot=Z*G,lt=yt/(-k+G),Bt=lt*-k;if(et.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Bt),J.translateZ(lt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Et[10]===-1)J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Nt=Z+lt,C=T+lt,_=ht-Bt,L=ot+(yt-Bt),X=j*T/C*Nt,st=U*T/C*Nt;J.projectionMatrix.makePerspective(_,L,X,st,Nt,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function nt(J,et){et===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(et.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let et=J.near,_t=J.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),N.near=M.near=E.near=et,N.far=M.far=E.far=_t,(H!==N.near||q!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,q=N.far),N.layers.mask=J.layers.mask|6,E.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let yt=J.parent,Et=N.cameras;nt(N,yt);for(let P=0;P<Et.length;P++)nt(Et[P],yt);Et.length===2?O(N,E,M):N.projectionMatrix.copy(E.projectionMatrix),St(J,N,yt)};function St(J,et,_t){_t===null?J.matrix.copy(et.matrixWorld):(J.matrix.copy(_t.matrixWorld),J.matrix.invert(),J.matrix.multiply(et.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ba*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let ut=null;function vt(J,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let yt=!1;_t.length!==N.cameras.length&&(N.cameras.length=0,yt=!0);for(let T=0;T<_t.length;T++){let j=_t[T],U=null;if(f!==null)U=f.getViewport(j);else{let G=d.getViewSubImage(u,j);U=G.viewport,T===0&&(t.setRenderTargetTextures(y,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(y))}let k=F[T];k===void 0&&(k=new je,k.layers.enable(T),k.viewport=new _e,F[T]=k),k.matrix.fromArray(j.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(j.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(U.x,U.y,U.width,U.height),T===0&&(N.matrix.copy(k.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),yt===!0&&N.cameras.push(k)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let T=d.getDepthInformation(_t[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let T=0;T<_t.length;T++){let j=_t[T].camera;if(j){let U=p[j];U||(U=new Mr,p[j]=U);let k=d.getCameraImage(j);U.sourceTexture=k}}}}for(let _t=0;_t<A.length;_t++){let yt=w[_t],Et=A[_t];yt!==null&&Et!==void 0&&Et.update(yt,et,c||a)}ut&&ut(J,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let Vt=new Ud;Vt.setAnimationLoop(vt),this.setAnimationLoop=function(J){ut=J},this.dispose=function(){}}},Qi=new Sn,vx=new ve;function Mx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ac(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,Qi.copy(y),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Qi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sx(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let y=v.program;i.uniformBlockBinding(S,y)}function c(S,v){let y=s[S.id];y===void 0&&(g(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(S,A);let w=t.render.frame;r[S.id]!==w&&(u(S),r[S.id]=w)}function h(S){let v=d();S.__bindingPointIndex=v;let y=n.createBuffer(),A=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=s[S.id],y=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,R=y.length;w<R;w++){let I=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,M=I.length;E<M;E++){let F=I[E];if(f(F,w,E,A)===!0){let N=F.__offset,H=Array.isArray(F.value)?F.value:[F.value],q=0;for(let Q=0;Q<H.length;Q++){let Y=H[Q],it=x(Y);typeof Y=="number"||typeof Y=="boolean"?(F.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,N+q,F.__data)):Y.isMatrix3?(F.__data[0]=Y.elements[0],F.__data[1]=Y.elements[1],F.__data[2]=Y.elements[2],F.__data[3]=0,F.__data[4]=Y.elements[3],F.__data[5]=Y.elements[4],F.__data[6]=Y.elements[5],F.__data[7]=0,F.__data[8]=Y.elements[6],F.__data[9]=Y.elements[7],F.__data[10]=Y.elements[8],F.__data[11]=0):(Y.toArray(F.__data,q),q+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,v,y,A){let w=S.value,R=v+"_"+y;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{let I=A[R];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return A[R]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(S){let v=S.uniforms,y=0,A=16;for(let R=0,I=v.length;R<I;R++){let E=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,F=E.length;M<F;M++){let N=E[M],H=Array.isArray(N.value)?N.value:[N.value];for(let q=0,Q=H.length;q<Q;q++){let Y=H[q],it=x(Y),W=y%A,ct=W%it.boundary,O=W+ct;y+=ct,O!==0&&A-O<it.storage&&(y+=A-O),N.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=it.storage}}}let w=y%A;return w>0&&(y+=A-w),S.__size=y,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var il=class{constructor(t={}){let{canvas:e=nd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=an;let w=0,R=0,I=null,E=-1,M=null,F=new _e,N=new _e,H=null,q=new Gt(0),Q=0,Y=e.width,it=e.height,W=1,ct=null,O=null,nt=new _e(0,0,Y,it),St=new _e(0,0,Y,it),ut=!1,vt=new bs,Vt=!1,J=!1,et=new ve,_t=new D,yt=new _e,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function Z(){return I===null?W:1}let T=i;function j(b,V){return e.getContext(b,V)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),T===null){let V="webgl2";if(T=j(V,b),T===null)throw j(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let U,k,G,ht,ot,lt,Bt,Nt,C,_,L,X,st,tt,Ut,gt,Ft,Pt,dt,wt,Ht,Lt,Ct,Zt;function B(){U=new Vg(T),U.init(),Lt=new xx(T,U),k=new Dg(T,U,t,Lt),G=new mx(T,U),k.reversedDepthBuffer&&u&&G.buffers.depth.setReversed(!0),ht=new Gg(T),ot=new nx,lt=new gx(T,U,G,ot,k,Lt,ht),Bt=new Bg(y),Nt=new kg(y),C=new Zp(T),Ct=new Fg(T,C),_=new zg(T,C,ht,Ct),L=new Xg(T,_,C,ht),dt=new Wg(T,k,lt),gt=new Ug(ot),X=new ex(y,Bt,Nt,U,k,Ct,gt),st=new Mx(y,ot),tt=new sx,Ut=new hx(U),Pt=new Ig(y,Bt,Nt,G,L,f,l),Ft=new fx(y,L,k),Zt=new Sx(T,ht,k,G),wt=new Pg(T,U,ht),Ht=new Hg(T,U,ht),ht.programs=X.programs,y.capabilities=k,y.extensions=U,y.properties=ot,y.renderLists=tt,y.shadowMap=Ft,y.state=G,y.info=ht}B();let mt=new qc(y,T);this.xr=mt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let b=U.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=U.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(Y,it,!1))},this.getSize=function(b){return b.set(Y,it)},this.setSize=function(b,V,$=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,it=V,e.width=Math.floor(b*W),e.height=Math.floor(V*W),$===!0&&(e.style.width=b+"px",e.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Y*W,it*W).floor()},this.setDrawingBufferSize=function(b,V,$){Y=b,it=V,W=$,e.width=Math.floor(b*$),e.height=Math.floor(V*$),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(F)},this.getViewport=function(b){return b.copy(nt)},this.setViewport=function(b,V,$,K){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,V,$,K),G.viewport(F.copy(nt).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(St)},this.setScissor=function(b,V,$,K){b.isVector4?St.set(b.x,b.y,b.z,b.w):St.set(b,V,$,K),G.scissor(N.copy(St).multiplyScalar(W).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(b){G.setScissorTest(ut=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){O=b},this.getClearColor=function(b){return b.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,$=!0){let K=0;if(b){let z=!1;if(I!==null){let pt=I.texture.format;z=pt===bo||pt===Eo||pt===So}if(z){let pt=I.texture.type,Tt=pt===En||pt===bi||pt===Is||pt===Ps||pt===vo||pt===Mo,It=Pt.getClearColor(),At=Pt.getClearAlpha(),zt=It.r,Wt=It.g,Ot=It.b;Tt?(g[0]=zt,g[1]=Wt,g[2]=Ot,g[3]=At,T.clearBufferuiv(T.COLOR,0,g)):(x[0]=zt,x[1]=Wt,x[2]=Ot,x[3]=At,T.clearBufferiv(T.COLOR,0,x))}else K|=T.COLOR_BUFFER_BIT}V&&(K|=T.DEPTH_BUFFER_BIT),$&&(K|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Pt.dispose(),tt.dispose(),Ut.dispose(),ot.dispose(),Bt.dispose(),Nt.dispose(),L.dispose(),Ct.dispose(),Zt.dispose(),X.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",wn),mt.removeEventListener("sessionend",ch),Ri.stop()};function Mt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=ht.autoReset,V=Ft.enabled,$=Ft.autoUpdate,K=Ft.needsUpdate,z=Ft.type;B(),ht.autoReset=b,Ft.enabled=V,Ft.autoUpdate=$,Ft.needsUpdate=K,Ft.type=z}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){let V=b.target;V.removeEventListener("dispose",at),Dt(V)}function Dt(b){Yt(b),ot.remove(b)}function Yt(b){let V=ot.get(b).programs;V!==void 0&&(V.forEach(function($){X.releaseProgram($)}),b.isShaderMaterial&&X.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,$,K,z,pt){V===null&&(V=Et);let Tt=z.isMesh&&z.matrixWorld.determinant()<0,It=ef(b,V,$,K,z);G.setMaterial(K,Tt);let At=$.index,zt=1;if(K.wireframe===!0){if(At=_.getWireframeAttribute($),At===void 0)return;zt=2}let Wt=$.drawRange,Ot=$.attributes.position,te=Wt.start*zt,he=(Wt.start+Wt.count)*zt;pt!==null&&(te=Math.max(te,pt.start*zt),he=Math.min(he,(pt.start+pt.count)*zt)),At!==null?(te=Math.max(te,0),he=Math.min(he,At.count)):Ot!=null&&(te=Math.max(te,0),he=Math.min(he,Ot.count));let we=he-te;if(we<0||we===1/0)return;Ct.setup(z,K,It,$,At);let ge,fe=wt;if(At!==null&&(ge=C.get(At),fe=Ht,fe.setIndex(ge)),z.isMesh)K.wireframe===!0?(G.setLineWidth(K.wireframeLinewidth*Z()),fe.setMode(T.LINES)):fe.setMode(T.TRIANGLES);else if(z.isLine){let kt=K.linewidth;kt===void 0&&(kt=1),G.setLineWidth(kt*Z()),z.isLineSegments?fe.setMode(T.LINES):z.isLineLoop?fe.setMode(T.LINE_LOOP):fe.setMode(T.LINE_STRIP)}else z.isPoints?fe.setMode(T.POINTS):z.isSprite&&fe.setMode(T.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let kt=z._multiDrawStarts,Me=z._multiDrawCounts,ae=z._multiDrawCount,en=At?C.get(At).bytesPerElement:1,ns=ot.get(K).currentProgram.getUniforms();for(let nn=0;nn<ae;nn++)ns.setValue(T,"_gl_DrawID",nn),fe.render(kt[nn]/en,Me[nn])}else if(z.isInstancedMesh)fe.renderInstances(te,we,z.count);else if($.isInstancedBufferGeometry){let kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Me=Math.min($.instanceCount,kt);fe.renderInstances(te,we,Me)}else fe.render(te,we)};function pe(b,V,$){b.transparent===!0&&b.side===hn&&b.forceSinglePass===!1?(b.side=$e,b.needsUpdate=!0,ea(b,V,$),b.side=Kn,b.needsUpdate=!0,ea(b,V,$),b.side=hn):ea(b,V,$)}this.compile=function(b,V,$=null){$===null&&($=b),p=Ut.get($),p.init(V),v.push(p),$.traverseVisible(function(z){z.isLight&&z.layers.test(V.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==$&&b.traverseVisible(function(z){z.isLight&&z.layers.test(V.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let K=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pt=z.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){let It=pt[Tt];pe(It,$,z),K.add(It)}else pe(pt,$,z),K.add(pt)}),p=v.pop(),K},this.compileAsync=function(b,V,$=null){let K=this.compile(b,V,$);return new Promise(z=>{function pt(){if(K.forEach(function(Tt){ot.get(Tt).currentProgram.isReady()&&K.delete(Tt)}),K.size===0){z(b);return}setTimeout(pt,10)}U.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let le=null;function Vn(b){le&&le(b)}function wn(){Ri.stop()}function ch(){Ri.start()}let Ri=new Ud;Ri.setAnimationLoop(Vn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(b){le=b,mt.setAnimationLoop(b),b===null?Ri.stop():Ri.start()},mt.addEventListener("sessionstart",wn),mt.addEventListener("sessionend",ch),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,V,I),p=Ut.get(b,v.length),p.init(V),v.push(p),et.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),vt.setFromProjectionMatrix(et,vn,V.reversedDepth),J=this.localClippingEnabled,Vt=gt.init(this.clippingPlanes,J),m=tt.get(b,S.length),m.init(),S.push(m),mt.enabled===!0&&mt.isPresenting===!0){let pt=y.xr.getDepthSensingMesh();pt!==null&&dl(pt,V,-1/0,y.sortObjects)}dl(b,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ct,O),P=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,P&&Pt.addToRenderList(m,b),this.info.render.frame++,Vt===!0&&gt.beginShadows();let $=p.state.shadowsArray;Ft.render($,b,V),Vt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,z=m.transmissive;if(p.setupLights(),V.isArrayCamera){let pt=V.cameras;if(z.length>0)for(let Tt=0,It=pt.length;Tt<It;Tt++){let At=pt[Tt];uh(K,z,b,At)}P&&Pt.render(b);for(let Tt=0,It=pt.length;Tt<It;Tt++){let At=pt[Tt];hh(m,b,At,At.viewport)}}else z.length>0&&uh(K,z,b,V),P&&Pt.render(b),hh(m,b,V);I!==null&&R===0&&(lt.updateMultisampleRenderTarget(I),lt.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(y,b,V),Ct.resetDefaultState(),E=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Vt===!0&&gt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function dl(b,V,$,K){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||vt.intersectsSprite(b)){K&&yt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(et);let Tt=L.update(b),It=b.material;It.visible&&m.push(b,Tt,It,$,yt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||vt.intersectsObject(b))){let Tt=L.update(b),It=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),yt.copy(b.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),yt.copy(Tt.boundingSphere.center)),yt.applyMatrix4(b.matrixWorld).applyMatrix4(et)),Array.isArray(It)){let At=Tt.groups;for(let zt=0,Wt=At.length;zt<Wt;zt++){let Ot=At[zt],te=It[Ot.materialIndex];te&&te.visible&&m.push(b,Tt,te,$,yt.z,Ot)}}else It.visible&&m.push(b,Tt,It,$,yt.z,null)}}let pt=b.children;for(let Tt=0,It=pt.length;Tt<It;Tt++)dl(pt[Tt],V,$,K)}function hh(b,V,$,K){let z=b.opaque,pt=b.transmissive,Tt=b.transparent;p.setupLightsView($),Vt===!0&&gt.setGlobalState(y.clippingPlanes,$),K&&G.viewport(F.copy(K)),z.length>0&&ta(z,V,$),pt.length>0&&ta(pt,V,$),Tt.length>0&&ta(Tt,V,$),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function uh(b,V,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?Fs:En,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let pt=p.state.transmissionRenderTarget[K.id],Tt=K.viewport||F;pt.setSize(Tt.z*y.transmissionResolutionScale,Tt.w*y.transmissionResolutionScale);let It=y.getRenderTarget(),At=y.getActiveCubeFace(),zt=y.getActiveMipmapLevel();y.setRenderTarget(pt),y.getClearColor(q),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),P&&Pt.render($);let Wt=y.toneMapping;y.toneMapping=ei;let Ot=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),Vt===!0&&gt.setGlobalState(y.clippingPlanes,K),ta(b,$,K),lt.updateMultisampleRenderTarget(pt),lt.updateRenderTargetMipmap(pt),U.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let he=0,we=V.length;he<we;he++){let ge=V[he],fe=ge.object,kt=ge.geometry,Me=ge.material,ae=ge.group;if(Me.side===hn&&fe.layers.test(K.layers)){let en=Me.side;Me.side=$e,Me.needsUpdate=!0,dh(fe,$,K,kt,Me,ae),Me.side=en,Me.needsUpdate=!0,te=!0}}te===!0&&(lt.updateMultisampleRenderTarget(pt),lt.updateRenderTargetMipmap(pt))}y.setRenderTarget(It,At,zt),y.setClearColor(q,Q),Ot!==void 0&&(K.viewport=Ot),y.toneMapping=Wt}function ta(b,V,$){let K=V.isScene===!0?V.overrideMaterial:null;for(let z=0,pt=b.length;z<pt;z++){let Tt=b[z],It=Tt.object,At=Tt.geometry,zt=Tt.group,Wt=Tt.material;Wt.allowOverride===!0&&K!==null&&(Wt=K),It.layers.test($.layers)&&dh(It,V,$,At,Wt,zt)}}function dh(b,V,$,K,z,pt){b.onBeforeRender(y,V,$,K,z,pt),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(y,V,$,K,b,pt),z.transparent===!0&&z.side===hn&&z.forceSinglePass===!1?(z.side=$e,z.needsUpdate=!0,y.renderBufferDirect($,V,K,z,b,pt),z.side=Kn,z.needsUpdate=!0,y.renderBufferDirect($,V,K,z,b,pt),z.side=hn):y.renderBufferDirect($,V,K,z,b,pt),b.onAfterRender(y,V,$,K,z,pt)}function ea(b,V,$){V.isScene!==!0&&(V=Et);let K=ot.get(b),z=p.state.lights,pt=p.state.shadowsArray,Tt=z.state.version,It=X.getParameters(b,z.state,pt,V,$),At=X.getProgramCacheKey(It),zt=K.programs;K.environment=b.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(b.isMeshStandardMaterial?Nt:Bt).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,zt===void 0&&(b.addEventListener("dispose",at),zt=new Map,K.programs=zt);let Wt=zt.get(At);if(Wt!==void 0){if(K.currentProgram===Wt&&K.lightsStateVersion===Tt)return ph(b,It),Wt}else It.uniforms=X.getUniforms(b),b.onBeforeCompile(It,y),Wt=X.acquireProgram(It,At),zt.set(At,Wt),K.uniforms=It.uniforms;let Ot=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ot.clippingPlanes=gt.uniform),ph(b,It),K.needsLights=sf(b),K.lightsStateVersion=Tt,K.needsLights&&(Ot.ambientLightColor.value=z.state.ambient,Ot.lightProbe.value=z.state.probe,Ot.directionalLights.value=z.state.directional,Ot.directionalLightShadows.value=z.state.directionalShadow,Ot.spotLights.value=z.state.spot,Ot.spotLightShadows.value=z.state.spotShadow,Ot.rectAreaLights.value=z.state.rectArea,Ot.ltc_1.value=z.state.rectAreaLTC1,Ot.ltc_2.value=z.state.rectAreaLTC2,Ot.pointLights.value=z.state.point,Ot.pointLightShadows.value=z.state.pointShadow,Ot.hemisphereLights.value=z.state.hemi,Ot.directionalShadowMap.value=z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ot.spotShadowMap.value=z.state.spotShadowMap,Ot.spotLightMatrix.value=z.state.spotLightMatrix,Ot.spotLightMap.value=z.state.spotLightMap,Ot.pointShadowMap.value=z.state.pointShadowMap,Ot.pointShadowMatrix.value=z.state.pointShadowMatrix),K.currentProgram=Wt,K.uniformsList=null,Wt}function fh(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=Ns.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function ph(b,V){let $=ot.get(b);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function ef(b,V,$,K,z){V.isScene!==!0&&(V=Et),lt.resetTextureUnits();let pt=V.fog,Tt=K.isMeshStandardMaterial?V.environment:null,It=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gi,At=(K.isMeshStandardMaterial?Nt:Bt).get(K.envMap||Tt),zt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Wt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ot=!!$.morphAttributes.position,te=!!$.morphAttributes.normal,he=!!$.morphAttributes.color,we=ei;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(we=y.toneMapping);let ge=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fe=ge!==void 0?ge.length:0,kt=ot.get(K),Me=p.state.lights;if(Vt===!0&&(J===!0||b!==M)){let qe=b===M&&K.id===E;gt.setState(K,b,qe)}let ae=!1;K.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Me.state.version||kt.outputColorSpace!==It||z.isBatchedMesh&&kt.batching===!1||!z.isBatchedMesh&&kt.batching===!0||z.isBatchedMesh&&kt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&kt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&kt.instancing===!1||!z.isInstancedMesh&&kt.instancing===!0||z.isSkinnedMesh&&kt.skinning===!1||!z.isSkinnedMesh&&kt.skinning===!0||z.isInstancedMesh&&kt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&kt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&kt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&kt.instancingMorph===!1&&z.morphTexture!==null||kt.envMap!==At||K.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==zt||kt.vertexTangents!==Wt||kt.morphTargets!==Ot||kt.morphNormals!==te||kt.morphColors!==he||kt.toneMapping!==we||kt.morphTargetsCount!==fe)&&(ae=!0):(ae=!0,kt.__version=K.version);let en=kt.currentProgram;ae===!0&&(en=ea(K,V,z));let ns=!1,nn=!1,Ws=!1,Se=en.getUniforms(),dn=kt.uniforms;if(G.useProgram(en.program)&&(ns=!0,nn=!0,Ws=!0),K.id!==E&&(E=K.id,nn=!0),ns||M!==b){G.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Se.setValue(T,"projectionMatrix",b.projectionMatrix),Se.setValue(T,"viewMatrix",b.matrixWorldInverse);let Je=Se.map.cameraPosition;Je!==void 0&&Je.setValue(T,_t.setFromMatrixPosition(b.matrixWorld)),k.logarithmicDepthBuffer&&Se.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Se.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,nn=!0,Ws=!0)}if(z.isSkinnedMesh){Se.setOptional(T,z,"bindMatrix"),Se.setOptional(T,z,"bindMatrixInverse");let qe=z.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Se.setValue(T,"boneTexture",qe.boneTexture,lt))}z.isBatchedMesh&&(Se.setOptional(T,z,"batchingTexture"),Se.setValue(T,"batchingTexture",z._matricesTexture,lt),Se.setOptional(T,z,"batchingIdTexture"),Se.setValue(T,"batchingIdTexture",z._indirectTexture,lt),Se.setOptional(T,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(T,"batchingColorTexture",z._colorsTexture,lt));let fn=$.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&dt.update(z,$,en),(nn||kt.receiveShadow!==z.receiveShadow)&&(kt.receiveShadow=z.receiveShadow,Se.setValue(T,"receiveShadow",z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(dn.envMap.value=At,dn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(dn.envMapIntensity.value=V.environmentIntensity),nn&&(Se.setValue(T,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&nf(dn,Ws),pt&&K.fog===!0&&st.refreshFogUniforms(dn,pt),st.refreshMaterialUniforms(dn,K,W,it,p.state.transmissionRenderTarget[b.id]),Ns.upload(T,fh(kt),dn,lt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ns.upload(T,fh(kt),dn,lt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Se.setValue(T,"center",z.center),Se.setValue(T,"modelViewMatrix",z.modelViewMatrix),Se.setValue(T,"normalMatrix",z.normalMatrix),Se.setValue(T,"modelMatrix",z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let qe=K.uniformsGroups;for(let Je=0,fl=qe.length;Je<fl;Je++){let Ii=qe[Je];Zt.update(Ii,en),Zt.bind(Ii,en)}}return en}function nf(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function sf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,V,$){let K=ot.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ot.get(b.texture).__webglTexture=V,ot.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let $=ot.get(b);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let rf=T.createFramebuffer();this.setRenderTarget=function(b,V=0,$=0){I=b,w=V,R=$;let K=!0,z=null,pt=!1,Tt=!1;if(b){let At=ot.get(b);if(At.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(T.FRAMEBUFFER,null),K=!1;else if(At.__webglFramebuffer===void 0)lt.setupRenderTarget(b);else if(At.__hasExternalTextures)lt.rebindTextures(b,ot.get(b.texture).__webglTexture,ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ot=b.depthTexture;if(At.__boundDepthTexture!==Ot){if(Ot!==null&&ot.has(Ot)&&(b.width!==Ot.image.width||b.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(b)}}let zt=b.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Tt=!0);let Wt=ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?z=Wt[V][$]:z=Wt[V],pt=!0):b.samples>0&&lt.useMultisampledRTT(b)===!1?z=ot.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[$]:z=Wt,F.copy(b.viewport),N.copy(b.scissor),H=b.scissorTest}else F.copy(nt).multiplyScalar(W).floor(),N.copy(St).multiplyScalar(W).floor(),H=ut;if($!==0&&(z=rf),G.bindFramebuffer(T.FRAMEBUFFER,z)&&K&&G.drawBuffers(b,z),G.viewport(F),G.scissor(N),G.setScissorTest(H),pt){let At=ot.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,$)}else if(Tt){let At=V;for(let zt=0;zt<b.textures.length;zt++){let Wt=ot.get(b.textures[zt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,$,At)}}else if(b!==null&&$!==0){let At=ot.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,At.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(b,V,$,K,z,pt,Tt,It=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At){G.bindFramebuffer(T.FRAMEBUFFER,At);try{let zt=b.textures[It],Wt=zt.format,Ot=zt.type;if(!k.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-K&&$>=0&&$<=b.height-z&&(b.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+It),T.readPixels(V,$,K,z,Lt.convert(Wt),Lt.convert(Ot),pt))}finally{let zt=I!==null?ot.get(I).__webglFramebuffer:null;G.bindFramebuffer(T.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(b,V,$,K,z,pt,Tt,It=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At)if(V>=0&&V<=b.width-K&&$>=0&&$<=b.height-z){G.bindFramebuffer(T.FRAMEBUFFER,At);let zt=b.textures[It],Wt=zt.format,Ot=zt.type;if(!k.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,te),T.bufferData(T.PIXEL_PACK_BUFFER,pt.byteLength,T.STREAM_READ),b.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+It),T.readPixels(V,$,K,z,Lt.convert(Wt),Lt.convert(Ot),0);let he=I!==null?ot.get(I).__webglFramebuffer:null;G.bindFramebuffer(T.FRAMEBUFFER,he);let we=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await id(T,we,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,te),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,pt),T.deleteBuffer(te),T.deleteSync(we),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,$=0){let K=Math.pow(2,-$),z=Math.floor(b.image.width*K),pt=Math.floor(b.image.height*K),Tt=V!==null?V.x:0,It=V!==null?V.y:0;lt.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,$,0,0,Tt,It,z,pt),G.unbindTexture()};let af=T.createFramebuffer(),of=T.createFramebuffer();this.copyTextureToTexture=function(b,V,$=null,K=null,z=0,pt=null){pt===null&&(z!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=z,z=0):pt=0);let Tt,It,At,zt,Wt,Ot,te,he,we,ge=b.isCompressedTexture?b.mipmaps[pt]:b.image;if($!==null)Tt=$.max.x-$.min.x,It=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,Wt=$.min.y,Ot=$.isBox3?$.min.z:0;else{let fn=Math.pow(2,-z);Tt=Math.floor(ge.width*fn),It=Math.floor(ge.height*fn),b.isDataArrayTexture?At=ge.depth:b.isData3DTexture?At=Math.floor(ge.depth*fn):At=1,zt=0,Wt=0,Ot=0}K!==null?(te=K.x,he=K.y,we=K.z):(te=0,he=0,we=0);let fe=Lt.convert(V.format),kt=Lt.convert(V.type),Me;V.isData3DTexture?(lt.setTexture3D(V,0),Me=T.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(lt.setTexture2DArray(V,0),Me=T.TEXTURE_2D_ARRAY):(lt.setTexture2D(V,0),Me=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,V.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,V.unpackAlignment);let ae=T.getParameter(T.UNPACK_ROW_LENGTH),en=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ns=T.getParameter(T.UNPACK_SKIP_PIXELS),nn=T.getParameter(T.UNPACK_SKIP_ROWS),Ws=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ge.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ge.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,zt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Wt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ot);let Se=b.isDataArrayTexture||b.isData3DTexture,dn=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let fn=ot.get(b),qe=ot.get(V),Je=ot.get(fn.__renderTarget),fl=ot.get(qe.__renderTarget);G.bindFramebuffer(T.READ_FRAMEBUFFER,Je.__webglFramebuffer),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,fl.__webglFramebuffer);for(let Ii=0;Ii<At;Ii++)Se&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ot.get(b).__webglTexture,z,Ot+Ii),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ot.get(V).__webglTexture,pt,we+Ii)),T.blitFramebuffer(zt,Wt,Tt,It,te,he,Tt,It,T.DEPTH_BUFFER_BIT,T.NEAREST);G.bindFramebuffer(T.READ_FRAMEBUFFER,null),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||ot.has(b)){let fn=ot.get(b),qe=ot.get(V);G.bindFramebuffer(T.READ_FRAMEBUFFER,af),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,of);for(let Je=0;Je<At;Je++)Se?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,fn.__webglTexture,z,Ot+Je):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,fn.__webglTexture,z),dn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,qe.__webglTexture,pt,we+Je):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,qe.__webglTexture,pt),z!==0?T.blitFramebuffer(zt,Wt,Tt,It,te,he,Tt,It,T.COLOR_BUFFER_BIT,T.NEAREST):dn?T.copyTexSubImage3D(Me,pt,te,he,we+Je,zt,Wt,Tt,It):T.copyTexSubImage2D(Me,pt,te,he,zt,Wt,Tt,It);G.bindFramebuffer(T.READ_FRAMEBUFFER,null),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else dn?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(Me,pt,te,he,we,Tt,It,At,fe,kt,ge.data):V.isCompressedArrayTexture?T.compressedTexSubImage3D(Me,pt,te,he,we,Tt,It,At,fe,ge.data):T.texSubImage3D(Me,pt,te,he,we,Tt,It,At,fe,kt,ge):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,pt,te,he,Tt,It,fe,kt,ge.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,pt,te,he,ge.width,ge.height,fe,ge.data):T.texSubImage2D(T.TEXTURE_2D,pt,te,he,Tt,It,fe,kt,ge);T.pixelStorei(T.UNPACK_ROW_LENGTH,ae),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,en),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ns),T.pixelStorei(T.UNPACK_SKIP_ROWS,nn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ws),pt===0&&V.generateMipmaps&&T.generateMipmap(Me),G.unbindTexture()},this.initRenderTarget=function(b){ot.get(b).__webglFramebuffer===void 0&&lt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?lt.setTextureCube(b,0):b.isData3DTexture?lt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?lt.setTexture2DArray(b,0):lt.setTexture2D(b,0),G.unbindTexture()},this.resetState=function(){w=0,R=0,I=null,G.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};function Vd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Re,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=kd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let g=kd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function kd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Be(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){let x=h.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var bn=Math.PI,Ti=bn*2,be=16775391,ye=2110551,Ci=15679543,rl=16757545,zd=721,ne=()=>(zd=zd*16807%2147483647)/2147483647;function Qt(n,t=0,e=0,i=0){let s=new $n;return n.add(s),s.position.set(t,e,i),s}var $c=new Map;function bx(n){return typeof n=="object"?n:($c.has(n)||$c.set(n,new vi({color:n,roughness:.84,flatShading:!0})),$c.get(n))}var es=n=>new Dn({color:n});function Oe(n,t,e,i=0,s=0,r=0){let a=new tn(t,bx(e));return n.add(a),a.position.set(i,s,r),a}function ie(n,t,e,i,s,r,a,o){return Oe(n,new _i(s,r,a),o,t,e,i)}function Xt(n,t,e,i,s,r,a,o,l=1){let c=Oe(n,new Dr(1,l),o,t,e,i);return c.scale.set(s,r,a),c}var oe=(n,t,e,i,s,r,a,o,l=20)=>Oe(n,new Ts(s,r,a,l),o,t,e,i);function Ze(n,t,e,i){let s=new As(t.map(r=>new D(...r)));return Oe(n,new Br(s,Math.max(5,t.length*5),e,6,!1),i)}function $r(n,t,e,i,s,r,a){let o=Oe(n,new Ur(s,r,5,36),a,t,e,i);return o.rotation.x=bn/2,o}function Zr(n,t,e,i,s,r,a=1057591,o=.17){let l=Oe(n,new Sr(1,40),new Dn({color:a,transparent:!0,opacity:o,depthWrite:!1}),t,e,i);return l.rotation.x=-bn/2,l.scale.set(s,r,1),l}function We(n){let t=[];n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert();n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(e.clone().multiply(i.matrixWorld)),s.deleteAttribute("uv");let r=i.material.color,a=new Float32Array(s.attributes.position.count*3);for(let o=0;o<a.length;o+=3)r.toArray(a,o);s.setAttribute("color",new Be(a,3)),t.push(s)}),n.clear(),t.length&&Oe(n,Vd(t),new vi({vertexColors:!0,flatShading:!0})),t.forEach(i=>i.dispose())}function Cx(n,t,e,i,s){let r=Qt(n,t,e,i);r.scale.setScalar(s),oe(r,0,.23,0,.09,.12,.56,6636342,8);for(let a=0;a<3;a++)oe(r,0,.68+a*.34,0,.01,.5-a*.09,.92,[1078367,1476714,2598503][a],8)}function Tx(n){let t=Qt(n,-1.28,.77,.48);t.rotation.y=.38,ie(t,0,.51,0,1.58,1.02,1.12,be);for(let e of[-1,1]){ie(t,0,1.2,e*.36,1.88,.14,.93,Ci).rotation.x=e*.58;for(let i of[-.53,.53])ie(t,i,.62,.578,.29,.4,.06,ye),ie(t,i,.62,.613,.19,.3,.02,16765524),ie(t,i,.62,.63,.03,.32,.018,be)}ie(t,.55,1.49,-.15,.22,.74,.22,be),ie(t,.55,1.87,-.15,.29,.09,.29,ye),ie(t,0,.39,.584,.37,.78,.09,2583459)}function wx(n){let t={dusk:{value:0},storm:{value:0},clock:{value:0},aspect:{value:1},frame:{value:new _e(0,0,1,1)}},e=Oe(n,new Bn(2,2),new He({depthWrite:!1,uniforms:t,vertexShader:`varying vec2 coord;
   void main(){coord=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 coord;
   uniform float dusk,storm,clock,aspect;
   uniform vec4 frame;
   void main(){
    vec2 p=(coord-frame.xy)/frame.zw;
    float y=smoothstep(-.25,.49,p.y);
    float afterglow=4.*dusk*(1.-dusk);
    vec3 day=mix(vec3(.42,.82,1.),vec3(.77,.95,1.),y);
    vec3 evening=mix(vec3(.30,.23,.66),vec3(1.,.61,.39),y);
    vec3 dark=mix(vec3(.032,.073,.245),vec3(.34,.42,.75),y);
    vec3 color=mix(mix(day,dark,dusk),evening,afterglow);
    color=mix(color,mix(vec3(.35,.43,.64),vec3(.73,.84,.91),y)*(1.-.66*dusk),storm*.79);
    vec2 scale=vec2(max(1.,aspect),max(1.,1./aspect));
    if(dusk>.42){
     vec2 cell=p*scale*12.;
     float seed=fract(sin(dot(floor(cell),vec2(42.95,83.21)))*43758.);
     vec2 d=abs(fract(cell)-vec2(.16+seed*.68,.23+fract(seed*47.)*.54));
     float blink=.73+.27*sin(4.*clock+seed*72.);
     float star=1.-smoothstep(.01,.063,length(d)+min(d.x,d.y)*2.);
     color+=vec3(.95,.96,1.)*star*blink*smoothstep(.42,.94,dusk)*(1.-.75*storm);
    }
    vec2 disc=(p-vec2(.178,.15+.46*afterglow))*scale;
    float r=length(disc);
    vec3 light=mix(vec3(1.,.93,.56),vec3(1.,.99,.865),dusk);
    color+=light*(.31*exp(-r*10.)+.2*exp(-r*26.))*(1.-storm*.86);
    float face=1.-smoothstep(.060,.063,r);
    float shade=1.-smoothstep(.009,.013,length(disc-vec2(-.022,.015)));
    shade+=1.-smoothstep(.004,.008,length(disc-vec2(-.006,.034)));
    gl_FragColor=vec4(mix(color,light-vec3(.10,.065,.013)*shade*dusk,face*(1.-storm*.75)),1.);
   }`}));return e.frustumCulled=!1,e.renderOrder=-100,{sky:e,uniforms:t}}function Ax(n,t){let e=Qt(n,-1.56,0,0),i=Qt(e);for(let O=0;O<36;O++){let nt=O*Ti/36,St=2.15+ne()*.48,ut=.3+ne()*.48,vt=Xt(i,St*Math.sin(nt),.01,St*Math.cos(nt)*.75,.46+ne()*.48,ut,.54+ne()*.36,[6518422,8491173,4610424,5663107][O%4],0);vt.rotation.y=nt,vt.rotation.z=ne()*.65}oe(i,0,.26,0,2.18,2.52,.83,12813910,15).scale.z=.85,oe(i,0,.71,0,2.23,2.32,.22,9227848,18).scale.z=.84;for(let O=0;O<24;O++){let nt=O*2.4;Xt(i,Math.sin(nt)*2,.74,Math.cos(nt)*1.52,.28,.16,.29,9227336,0)}for(let O of[[-1.98,.77,-.4,1.28],[-1.3,.8,-1,1.5],[1.66,.71,-.64,.86],[1.97,.68,0,.62]])Cx(i,...O);Tx(i);let s=Qt(i,.32,.79,.12);s.rotation.y=.26,oe(s,0,.13,0,1,1.08,.28,5465221);for(let O=0;O<5;O++)if(oe(s,0,.61+.7*O,0,.9-(O+1)*.066,.9-O*.066,.7,O%2?Ci:be,32),O>0){let nt=Qt(s);nt.rotation.y=O%2?-.8:.3;let St=.89-O*.066;ie(nt,0,.61+.7*O,St,.25,.39,.08,ye),ie(nt,0,.61+.7*O,St+.048,.15,.28,.024,16764774),ie(nt,0,.4+.7*O,St,.33,.06,.14,be)}ie(s,0,.64,.89,.51,.84,.11,ye),ie(s,0,.63,.956,.39,.74,.04,2588083),Xt(s,.13,.62,.99,.055,.055,.05,rl);for(let O=0;O<3;O++)ie(s,0,.17-O*.08,1.07+.18*O,.73,.16,.32,13682100);oe(s,0,3.79,0,.96,.74,.22,ye,32),oe(s,0,3.96,0,.62,.62,.18,Ci);for(let O=0;O<18;O++){let nt=O*Ti/18;oe(s,.9*Math.sin(nt),4.08,.9*Math.cos(nt),.022,.022,.4,ye,6),O%3===0&&oe(s,.56*Math.sin(nt),4.45,.56*Math.cos(nt),.044,.044,.97,ye,8)}for(let O of[4.12,4.29])$r(s,0,O,0,.905,.025,ye);oe(s,0,4.99,0,.75,.78,.12,ye,32),oe(s,0,5.27,0,.08,.79,.51,Ci,24),Xt(s,0,5.56,0,.11,.13,.11,rl),oe(s,0,5.8,0,.019,.027,.53,ye,7);for(let O=0;O<13;O++){let nt=(O/12-.5)*1.47;oe(i,1.68*Math.cos(nt),1.04,1.49*Math.sin(nt),.045,.06,.53,be,6)}Ze(i,Array.from({length:7},(O,nt)=>[1.68*Math.cos((nt/6-.5)*1.47),1.16,1.49*Math.sin((nt/6-.5)*1.47)]),.032,be),We(i);let r={value:0},a={value:0},o=i.children[0].material;o.onBeforeCompile=O=>{O.uniforms.dusk=r,O.fragmentShader=`uniform float dusk;
`+O.fragmentShader.replace("#include <emissivemap_fragment>",`
   float pane=step(.94,vColor.r)*step(.56,vColor.g)*step(vColor.b,.15);
   totalEmissiveRadiance+=pane*dusk*vec3(.76,.41,.068);`)},o.customProgramCacheKey=()=>"island",Zr(e,.45,.838,0,1.17,1);let l=es(16775063);t.lamp=oe(e,.32,5.28,.12,.545,.545,.84,l,24);let c=Qt(e,.32,5.3,.12),h=Oe(c,new Ts(.16,1.38,9,36,1,!0),new He({transparent:!0,side:hn,depthWrite:!1,vertexShader:"varying float weight;void main(){weight=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float weight;void main(){gl_FragColor=vec4(1.,.965,.57,.39*weight*weight);}"}),4.5,0,0);h.rotation.z=bn/2;let d=Oe(e,new Bn(2.6,2.6),new He({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(1.,.94,.33,.75*pow(max(0.,1.-length(v-.5)*2.),2.));}"}),.32,5.48,.82),u=Qt(e,.32,6.75,.12),f=new Un;f.moveTo(0,0),f.lineTo(.76,-.14),f.lineTo(0,-.32),Oe(u,new yi(f),new Dn({color:Ci,side:hn}));let g=Qt(n,3.58,0,1.58),x=Qt(g),m=oe(x,0,.49,0,.86,.59,.98,rl,20);m.scale.x=1.9,oe(x,0,.21,0,.674,.61,.19,15683641,20).scale.x=1.92,oe(x,0,1,0,.86,.86,.085,ye,20).scale.x=1.92,ie(x,-.08,1.43,0,1.47,.81,1.12,be);for(let O of[-.42,.26])ie(x,O,1.46,.57,.385,.5,.06,ye),ie(x,O,1.46,.61,.31,.415,.035,4296686),ie(x,O-.055,1.52,.633,.05,.18,.012,11726847).rotation.z=-.37;ie(x,.662,1.46,0,.04,.47,.78,2190245),ie(x,-.08,1.86,0,1.72,.172,1.29,16734780),oe(x,.95,1.55,0,.18,.22,1.02,Ci,10),oe(x,.95,2.08,0,.2,.2,.14,ye,10),oe(x,-.24,2.29,0,.03,.03,.74,ye,6),Xt(x,-.24,2.66,0,.075,.075,.075,Ci),Oe(x,new yi(f),16730417,-.24,2.61,0).scale.set(.86,.92,1);for(let O of[-1.37,1.18])oe(x,O,.86,0,.065,.072,.26,ye,8),oe(x,O,1,0,.105,.105,.054,ye,8);for(let O of[-1.19,1.19]){let nt=$r(x,O,.94,.59,.17,.067,ye);nt.rotation.x=0}We(x);let p=Qt(g,0,.722,.814),S=Qt(p);t.boat=p;for(let O of[-1,1])Xt(S,O*.434,0,-.034,.087,.128,.06,1122881),Xt(S,O*.415,.048,.018,.031,.038,.023,be),Xt(p,O*.594,-.108,-.098,.111,.057,.045,16738641);We(S);let v=Ze(p,[[-.164,0,.02],[0,-.102,.022],[.164,0,.02]],.043,1518408);Zr(g,0,.047,0,1.88,1.02,28320,.41);let y=Array.from({length:3},()=>Xt(g,0,0,0,1,1,1,new Dn({color:16775662,transparent:!0,depthWrite:!1}),1)),A=new Bn(64,40,128,88);A.rotateX(-bn/2),A.translate(0,0,7.5);let w=Oe(n,A,new vi({flatShading:!0,roughness:.42,metalness:.03})),R=Qt(n);for(let O=0;O<180;O++)Xt(R,ne()*36-18,0,ne()*22-12,.12+ne()*.48,.028,.053,13303807,0);for(let O=0;O<92;O++){let nt=O*Ti/92;Xt(R,-1.56+3.12*Math.cos(nt),.01,2.52*Math.sin(nt),.12+ne()*.22,.09,.18,14811135,0)}We(R);let I={value:0},E={value:.09};for(let O of[w,R.children[0]]){let nt=O===w;O.material.onBeforeCompile=St=>{St.uniforms.waveTime=I,St.uniforms.waveHeight=E,St.vertexShader=`uniform float waveTime, waveHeight; varying float crest; varying vec2 bay;
`+St.vertexShader.replace("#include <begin_vertex>",`
     vec3 transformed=position;
     bay=position.xz;
     crest=.78*sin(dot(bay,vec2(1.46,2.55))+waveTime*2.42)
          +.49*cos(dot(bay,vec2(.8,3.75))+waveTime*3.)
          +.32*sin(dot(bay,vec2(-1.76,1.4))+waveTime*1.8);
     transformed.y+=waveHeight*crest+${nt?"0.0":".041"};`),nt&&(St.uniforms.dusk=r,St.uniforms.beacon=a,St.fragmentShader=`varying float crest; varying vec2 bay; uniform float dusk, beacon;
`+St.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb*=mix(vec3(.64,.66,1.),vec3(1.,1.18,.93),smoothstep(-1.4,1.25,crest));
      diffuseColor.rgb+=vec3(.055,.2,.18)*smoothstep(1.16,1.49,crest);`).replace("#include <emissivemap_fragment>",`
      float glint=smoothstep(.38,1.3,crest)*smoothstep(1.8,3.5,bay.y);
      float streak=1.-smoothstep(.06,1.5,abs(bay.x+1.24+.31*crest));
      totalEmissiveRadiance+=glint*dusk*(vec3(.05,.13,.25)+streak*beacon*vec3(1.,.6,.12));`))},O.material.customProgramCacheKey=()=>nt?"water":"foam",O.raycast=()=>{}}g.name="boat",e.name="tower";let M=[];for(let O=0;O<5;O++){let nt=Qt(n);for(let St of[-1,1])Xt(nt,.17*St,0,0,.22,.043,.097,be,0).rotation.z=.43*St;M.push(nt)}let F=new Re,N=new Float32Array(360*6);for(let O=0;O<N.length;O+=6)N[O]=ne()*25-12,N[O+1]=ne()*14-2,N[O+2]=ne()*15-7;F.setAttribute("position",new Be(N,3));let H=new yr(F,new Cs({color:13104127,transparent:!0,opacity:.54}));n.add(H);let q=new Gt(1096415),Q=new Gt(2189459),Y=new Gt(2385326),it=0,W=0,ct=0;return(O,nt,St,ut,vt,Vt)=>{let J=Math.min(.12,O-W);W=O,it=J?it+(nt.weather/2-it)*(1-Math.exp(-J*3)):nt.weather/2;let et=(Z,T)=>(.09+.225*it)*(.78*Math.sin(Z*1.46+T*2.55+O*2.42)+.49*Math.cos(T*3.75+Z*.8+O*3)+.32*Math.sin(T*1.4-Z*1.76+O*1.8));I.value=O,E.value=.09+.225*it,r.value=St,a.value=+!!nt.lamp,w.material.color.copy(q).lerp(Q,it).lerp(Y,St*.81);let _t=ut===3,yt=_t?1:Math.max(0,ut)*.193;ct+=(yt-ct)*(1-Math.exp(-Vt*2.9));let Et=_t?Math.sin(Math.min(1,vt/1.65)*bn):0,P=Et*Math.abs(Math.sin(vt*7.8));if(g.position.x=3.55+Math.sin(O*.56)*.24-2.62*ct,g.position.z=1.58+1.86*ct,g.position.y=.11+et(g.position.x,g.position.z)+P*.43,g.rotation.set(.065*Math.cos(O*2),-.23+.09*Math.sin(O)+Et*Math.cos(vt*5)*.49,(.064+it*.145)*Math.sin(2.38*O)+Et*Math.sin(vt*9)*.28),S.scale.y=1-.9*Math.max(0,1-Math.abs(O%4.8-3.6)*9),v.scale.y=ut===0?-1:1+P*.48,v.position.y=ut===0?-.163:-.061,y.forEach((Z,T)=>{let j=(O*.61+T/3+(_t?Math.min(2,vt)*1.5:0))%1;Z.position.set(.95+.81*j*j,2.2+j*(1.38+Et),0),Z.scale.setScalar((.085+.19*j)*(1+Et*.66)),Z.material.opacity=.85*(1-j),Z.material.color.setHex(Et>.1?[16760616,16742263,16515046][T]:16775662)}),c.visible=d.visible=nt.lamp,l.color.setHex(nt.lamp?16775612:2314346),d.scale.setScalar(1+St*.8),c.rotation.y=-.06-.36*Math.sin(O*.97),u.rotation.y=.38*Math.sin(O*5),M.forEach((Z,T)=>{Z.position.set(2.46+T*.65+Math.sin(O*.59+T)*1.2,4.9+Math.sin(T*2)*.48+.32*Math.cos(O*1.7+T),-3-T*.4),Z.rotation.z=.22*Math.sin(3*O+T)}),H.visible=nt.weather===2,H.visible){for(let Z=0;Z<N.length;Z+=6)N[Z+1]-=J*11,N[Z]-=J*3,N[Z+1]<-2&&(N[Z+1]=12,N[Z]=ne()*25-10),N[Z+3]=N[Z]+.054,N[Z+4]=N[Z+1]+.22,N[Z+5]=N[Z+2];F.attributes.position.needsUpdate=!0}}}function Rx(n,t){let e=Qt(n),i=Qt(e,4.48,-.48,-8.1);i.rotation.y=-.33,ie(i,0,1.45,0,5.5,2.9,3.5,7721928);for(let P of[-1,1]){ie(i,0,3.45,P*.89,5.58,.12,2.23,9233107).rotation.x=P*.59;for(let Z=-3;Z<=3;Z++)ie(i,Z*.91,1.48,P*1.8,.082,2.96,.083,be),ie(i,Z*.91,3.53,P*.9,.082,.12,2.31,be).rotation.x=P*.59;for(let Z of[1.15,2.91])ie(i,0,Z,P*1.81,5.6,.092,.08,be)}for(let P=-6;P<=6;P++)Xt(e,P*4.5,-2,-14,5.6,3.5+ne()*2,5,P%2?6797442:6008737),Xt(e,P*2.51,-1,-5.75,2.68,1.76+ne()*.96,2,P%2?5222257:6600782);function s(P,Z,T,j,U){let k=Qt(e,P,Z,T);k.scale.setScalar(j);for(let G=0;G<5;G++)Xt(k,.21*Math.sin(G*Ti/5),.21*Math.cos(G*Ti/5),0,.17,.17,.12,U,0);Xt(k,0,0,.13,.147,.147,.08,rl)}for(let P of[-1,1]){Ze(e,[[8*P,-1,-4],[7.65*P,3,-4.6],[6.5*P,6.8,-5],[3.3*P,8.9,-5]],.47,7030580);for(let Z=0;Z<15;Z++){let T=P*((P<0?3.33:2.55)+ne()*6.1);Xt(e,T,7.7+ne()*1.8,-3-ne()*2,1.6,1.41,1.43,[1607003,2649928,6598206][Z%3])}for(let Z=0;Z<8;Z++){let T=P*(4.83+.52*Z),j=-1.3-ne()*2;Xt(e,T,.28,j,1.14,1.36+ne()*.48,1.08,[817497,2132568,5610803][Z%3]),s(T+.23,1.52+ne()*.35,j+.64,.84,Z%2?be:16744085)}for(let Z=0;Z<25;Z++){let T=Xt(e,P*(5.15+ne()*2.7),.16,ne()*6-2,.32,.8+ne()*.7,.44,[2197334,4761911,1273691][Z%3]);T.rotation.z=P*(ne()-.24)*1.8}for(let Z=0;Z<5;Z++){let T=P*(2.51+Z*.81),j=7.15-ne()*1.07;Ze(e,[[T,8.9,-3.2],[T-.18,j+.56,-3.2],[T,j,-3.2]],.035,2650950);for(let U=0;U<5;U++)Xt(e,T+(U%2?.11:-.19),j+U*.32,-3.15,.18,.37,.119,U%2?8309304:3708991).rotation.z=U%2?-.72:.64}}ie(e,0,-1.22,0,82,.22,78,3578205);for(let P=0;P<24;P++){let Z=(P-12)*.65;Xt(e,Z,-.99,4.55+Math.cos(P)*.44,.98,.28+.4*Math.sin(P)**2,.84,[2391121,3906119,6336314][P%3]),P%3===1&&s(Z,-.49,4.79,.78,P%2?be:16745365)}oe(e,0,-.54,0,6.18,6.36,1,9261099,42).scale.z=.68,oe(e,0,-.12,0,6.04,6.17,.21,15711349,42).scale.z=.68;for(let P=1;P<=8;P++)$r(e,-.45,.002,0,P*.68,.018,14588513).scale.y=.64;for(let P=0;P<16;P++){let Z=P*Ti/16;Xt(e,Math.cos(Z)*5.87,-.045,Math.sin(Z)*4,.65,.17,.41,P%2?8304184:6465333)}for(let P=-7;P<8;P++)Math.abs(P)>2&&s(P*.703,.44,-2.76,1.05,[16730752,be,16749657][Math.abs(P)%3]);We(e);let r=Oe(n,new Bn(24,18),new He({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
   vec2 p=(v-vec2(.422,.833))*vec2(1.333,1.);
   float r=length(p);
   float slope=p.x+.36*p.y;
   float rays=.1*exp(-abs(slope)*34.)+.09*exp(-abs(slope-.073)*83.)+.09*exp(-abs(slope+.061)*46.);
   gl_FragColor=vec4(1.,.96,.68,min(.96,.76*exp(-r*8.)+rays+.52*(1.-smoothstep(.042,.046,r)))*smoothstep(0.,.13,1.-v.y));
  }`}),0,1,-5.7);r.raycast=()=>{};let a=Qt(n,-.25,0,0),o=Qt(a);a.name="probe",Zr(a,0,.025,0,3.67,1.95,6700328,.28);let l=(P,Z,T,j,U,k,G,ht,ot)=>{let lt=new Un,Bt=U/2-ht,Nt=k/2-ht;return lt.moveTo(-Bt,-k/2),lt.lineTo(Bt,-k/2),lt.quadraticCurveTo(U/2,-k/2,U/2,-Nt),lt.lineTo(U/2,Nt),lt.quadraticCurveTo(U/2,k/2,Bt,k/2),lt.lineTo(-Bt,k/2),lt.quadraticCurveTo(-U/2,k/2,-U/2,Nt),lt.lineTo(-U/2,-Nt),lt.quadraticCurveTo(-U/2,-k/2,-Bt,-k/2),Oe(P,new Pr(lt,{depth:G,curveSegments:4,bevelThickness:.039,bevelSize:.04,bevelSegments:2}),ot,Z,T,j)};l(o,0,1.48,-1.35,5.9,2.75,2.52,.45,15225397),l(o,0,1.48,1.16,5.57,2.43,.09,.31,16762486),l(o,0,2.827,-1.46,6.11,.236,2.76,.095,16749408);for(let P of[-1,1]){oe(o,P*2.24,.16,.12,.38,.32,.31,ye);for(let Z=0;Z<2;Z++)Xt(o,P*2.83,.58+Z*1.68,1.194,.075,.075,.03,be)}let c=new vi({roughness:1});l(a,0,1.48,1.27,5.31,2.16,.025,.25,c),ie(a,0,2.94,-.02,5.65,.14,2.36,c);for(let P=0;P<165;P++){let Z=ne()*5-2.5,T=.54+ne()*1.87,j=1.35,U=[13073222,8405542,5450014,11495993][P%4],k=.023+.064*ne();Xt(o,Z,T,j,k,k*.73,.031,U,0),P%2&&Xt(o,Z*1.06,3.012,ne()*2.2-1.14,k*1.8,k*1.29,k*1.6,U,0)}for(let P=0;P<22;P++)Xt(o,(P-10.5)*.227,.559+ne()*.11,1.37,.151,.105,.063,P%2?6567980:8999736,0);for(let P=0;P<5;P++){let Z=.19+(P-2)*.77,T=.59+.124*Math.abs(P-2);Ze(o,[[.12,2.68,1.38],[.2+(P-2)*.2,2.2,1.4],[Z*.73,1.65,1.4],[Z-.165,1.2,1.4],[Z,T,1.4]],.046,16768923);for(let j=0;j<3;j++){let U=j%2?1:-1,k=1.66-j*.239;Ze(o,[[Z*.74-.08,k,1.39],[Z+U*.22,k-.11,1.39],[Z+U*.34,k-.32,1.39]],.021,16772279)}}let h=Qt(a,-1.94,3.53,1.43),d=Qt(h);for(let P of[-1,1])ie(d,P*.21,-1.33,0,.16,2.12,.119,12903660),ie(d,P*.21,-1.31,.069,.064,1.91,.025,16449535),oe(d,P*.21,-2.44,0,.094,.018,.18,12903660,5);l(d,0,0,-.102,1.04,.88,.22,.16,ye);for(let P=0;P<3;P++)ie(d,-.244+P*.244,.078,.14,.13,.42,.056,16772242);ie(d,0,-.268,.154,.65,.056,.036,8175082),We(d),t.probe=h;let u=Qt(a,-4.03,1.44,.7);l(u,0,0,-.32,1.46,2.51,.56,.24,1524085),l(u,0,0,.26,1.33,2.34,.08,.2,1669052),$r(u,0,.43,.37,.444,.065,be).rotation.x=0;let f=es(2752406);t.sensor=Xt(a,-4.03,1.87,1.13,.378,.378,.139,f,2);for(let P=0;P<4;P++)ie(u,-.39+P*.26,-1.23,.19,.136,.34,.136,16765820);let g=[];for(let P=0;P<3;P++)ie(u,-.37+P*.37,-.485,.396,.31,.56,.056,ye),g.push(ie(a,-4.4+P*.37,.954,1.155,.219,.459,.061,es(be)));We(u),We(o);let x=Qt(a,-4,2.68,.98);for(let P of[-1,1])Ze(x,[[0,P*.051,0],[.09,1.28+P*.159,0],[.77,1.76+P*.16,.12],[1.76,1.63+P*.15,.34],[2.04,.93+P*.13,.44]],.061,P===1?Ci:ye);We(x);let m=Qt(a,.14,3,0);m.name="plant",Ze(m,[[0,0,0],[.15,.83,0],[-.16,1.88,0],[.18,3.15,0]],.138,4229157);let p=[];for(let P=0;P<4;P++){let Z=P%2?1:-1,T=Qt(m,.08*Math.cos(P),.39+.296*P,.068),j=Qt(T);Xt(j,.91,0,0,1.02,.326,.61,P<2?4172081:7981858,2),Ze(j,[[0,0,.041],[.6,.128,.45],[1.12,.113,.55],[1.8,.02,.23]],.037,13826407);for(let U=0;U<3;U++)Ze(j,[[.42+.33*U,.132,.43],[.65+.33*U,.043,.556],[.72+.33*U,-.128,.549]],.018,12052056);We(j),j.scale.set(Z*(1-P*.051),1,1),T.rotation.y=.32*Math.sin(P*3.5),p.push(T)}let S=Qt(m,.18,3.08,.16),v=Qt(S),y=Qt(S,0,.063,.435);for(let P=0;P<24;P++){let Z=P*Ti/24,T=P%2?.85:1;Xt(v,T*Math.sin(Z),T*Math.cos(Z),P%2?.02:-.144,.322,.675,.243,P%2?16768299:16746262,2).rotation.z=-Z,P%2&&(Xt(v,.89*Math.sin(Z),.89*Math.cos(Z),.24,.111,.21,.034,16757800).rotation.z=-Z)}Xt(v,0,0,.16,.805,.805,.332,12147243,3);for(let P of[-1,1]){Xt(v,.483*P,-.122,.425,.151,.077,.041,16750203),Xt(y,.286*P,0,.054,.105,.153,.062,1578538,2),Xt(y,.266*P,.062,.111,.038,.044,.023,be),Xt(y,.322*P,-.033,.109,.017,.018,.011,be);for(let Z=0;Z<4;Z++)Xt(v,P*(.191+Z*.116),.591-.082*Z,.385,.045,.053,.043,16297304)}We(v),We(y);let A=Ze(S,[[-.204,-.127,.51],[0,-.264,.514],[.204,-.127,.51]],.041,2627885),w=Qt(n),R=Qt(w);Xt(R,0,0,0,.563,.408,.368,16759836,2);for(let P of[-.045,.207])Xt(R,P,0,.018,.109,.401-Math.abs(P)*.219,.371-Math.abs(P)*.161,4861746);Xt(R,-.38,0,.07,.357,.351,.346,16763425,2);for(let P of[-1,1])Xt(R,-.43+P*.141,.036,.39,.046,.077,.04,ye),Ze(R,[[-.39+P*.109,.246,.12],[-.38+P*.183,.44,.135],[-.4+P*.232,.502,.119]],.024,ye),Xt(R,-.4+P*.232,.502,.119,.055,.055,.055,ye);Ze(R,[[-.49,-.073,.402],[-.422,-.112,.405],[-.355,-.073,.402]],.018,ye),We(R);let I=[-1,1].map(P=>Xt(w,.059+P*.131,.42,-.16,.193,.402,.126,13761535,2)),E=Qt(n,3.74,2,1.25),M=Qt(E);oe(M,0,0,0,.78,.83,1.56,1420476,24),oe(M,0,.79,0,.78,.8,.1,27535,24),oe(M,0,.85,0,.65,.66,.06,1006455,24),$r(M,0,-.7,0,.82,.065,560029),Xt(M,0,-.07,.806,.19,.207,.038,be),oe(M,0,.132,.806,.008,.19,.34,be,12).scale.z=.19,Ze(M,[[.51,.61,0],[1.24,.7,0],[1.52,.16,0],[1.29,-.46,0],[.5,-.52,0]],.119,554128),Ze(M,[[-.46,-.46,0],[-1,.13,0],[-1.82,.94,0]],.175,1682620),oe(M,-1.91,1.04,0,.38,.16,.42,16759073,16).rotation.z=.82,We(M),t.can=M,t.flower=S,Zr(n,3.96,.025,1.24,1.3,.85),M.name="can";let F=es(5824511),N=Array.from({length:12},()=>Xt(n,0,0,0,.082,.148,.081,F,1)),H=new Un;H.moveTo(0,.17),H.bezierCurveTo(.033,.087,.125,.014,.125,-.061),H.bezierCurveTo(.125,-.215,-.125,-.215,-.125,-.061),H.bezierCurveTo(-.125,.024,-.045,.078,0,.17);let q=Qt(a),Q=[],Y=es(2535423),it=new yi(H);for(let P=0;P<19;P++){let Z=Oe(q,it,P%2?F:Y,0,0,1.526);Q.push(Z)}let W=Zr(a,1.39,3.1,.14,1.02,.86,4902911,.82),ct=.5,O=0,nt=0,St=1,ut=9,vt=0,Vt=new Gt(3875101),J=new Un;for(let P=0;P<8;P++){let Z=P*bn/4,T=P%2?.31:1;P?J.lineTo(T*Math.sin(Z),T*Math.cos(Z)):J.moveTo(0,1)}let et=new yi(J),_t=es(16771923),yt=es(16777204),Et=Array.from({length:10},(P,Z)=>Oe(n,et,Z%2?_t:yt));return(P,Z,T,j,U)=>{Et.forEach((_,L)=>{if(_.visible=j===3,!_.visible)return;let X=L*Ti/10+P*.33,st=(U*.86+L*.27)%1,tt=1.49+st*.95;_.position.set(Math.cos(X)*(tt+.55),6.08+Math.sin(X)*(tt+.38)*.89,1.04),_.scale.setScalar((.11+.12*(L%2))*Math.sin(st*bn)),_.rotation.z=.28*Math.sin(P*3+L)});let k=Math.max(0,Math.min(.12,P-nt));nt=P;let G=Z.sample??1;St!==G&&(St=G,ut=0),ut+=k;let ht=Math.sin(Math.min(1,ut/.93)*bn)**2;h.position.y=3.53+ht*1.91,h.rotation.z=ht*.209*Math.cos(ut*6.8),x.scale.y=1+ht*1.48,a.position.x=-.25+Math.sin(ut*8.4)*ht*.48,a.rotation.y=.117*ht,g.forEach((_,L)=>_.material.color.setHex(L===St?[16756262,5898131,2546426][L]:4347762)),ut>.29&&(ct+=((Z.position??Z.score)/100-ct)*(1-Math.exp(-k*6.3))),O+=((Z.pouring?1:0)-O)*(1-Math.exp(-k*8)),vt=Z.pouring?1:Math.max(0,vt-k*.81),c.color.setHex(14655329).lerp(Vt,ct),W.visible=ct>.67,W.scale.setScalar(Math.max(.001,(ct-.67)*3.67)),Q.forEach((_,L)=>{let X=(L*.619+P*(.063+.22*vt))%1;_.visible=L<ct*18+vt*4,_.position.x=-2.34+L*1.742%4.78+.055*Math.sin(15*X+L),_.position.y=2.42-X*1.66,_.scale.setScalar((.78+.24*Math.cos(L))*(.44+.56*Math.sin(bn*X)))});let ot=1-Math.abs(ct-.5)*2;f.color.setHex(Z.green?3800963:Z.red?16722197:3359827),m.rotation.z=.046*Math.sin(1.65*P)-(.96-ot)*.18,m.scale.y=.825+ot*.175,S.rotation.x=-.24+.34*(1-ot),S.rotation.z=Math.sin(1.27*P)*.1,S.scale.setScalar(.934+.093*ot+.031*Math.sin(P*2.2)+ht*.094),y.scale.y=1-.92*Math.max(0,1-Math.abs(P%3.8-3.5)*9);let lt=Z.score<Z.low||Z.score>Z.upper;if(A.rotation.z=lt?bn:0,A.position.y=lt?-.386:0,p.forEach((_,L)=>_.rotation.z=(L%2?1:-1)*(-.22+.7*ot+.072*Math.sin(P*2+L))),w.position.set(2.79+.472*Math.sin(P*1.07)-O*4.82,5.98+.554*Math.sin(P*1.83)+Math.sin(O*2.45)*1.99,.94+.212*Math.cos(P)),w.rotation.z=.135*Math.cos(P*2),I.forEach((_,L)=>_.rotation.z=(L?1:-1)*(.66+.55*Math.sin(P*19))),E.rotation.z=.18+O*.885,E.position.y=1.69+O*4.31+.09*Math.sin(P*2),E.position.x=3.96-O*.65,O<=.69){if(N[0].visible)for(let _ of N)_.visible=!1;return}let Bt=E.rotation.z,Nt=E.position.x-2.05*Math.cos(Bt)-1.18*Math.sin(Bt),C=E.position.y-2.05*Math.sin(Bt)+1.18*Math.cos(Bt);for(let _=0;_<N.length;_++){let L=N[_],X=(P*2+_*.0625)%1;L.visible=!0,L.position.set(Nt+.16*Math.sin(_*37)-X*.25,C-(C-3.1)*X*X,1.23+Math.cos(_)*.16)}}}function Hd(n){let t=new il({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(1.75,devicePixelRatio));let e=new _r,i=new Yi(-8,8,6,-6,.1,150),s=new Or(16776179,11916799,2.02);e.add(s);let r=new kr(16772555,2.17);r.position.set(-7,12,6),e.add(r);let a=Qt(e);for(let U=-9;U<=9;U++){let k=1.7+ne()*2.02;Xt(a,U*3.45,-1.65,-15-ne()*3,3.92,k,3.71,U%2?6598345:7320525,1)}We(a);let o=[];for(let U=0;U<12;U++){let k=Qt(e,(U%6-2.5)*4.58,2.61+Math.floor(U/6)*2.23+ne()*1.2,-8-ne()*3.4);for(let G=-2;G<=2;G++)Xt(k,G*.43,-Math.abs(G)*.098,0,.68,.23+(2-Math.abs(G))*.21,.49,16776434,1);We(k),o.push(k)}let{sky:l,uniforms:c}=wx(e),h=[{},{}],d=[Qt(e),Qt(e)],u=[Ax(d[0],h[0]),Rx(d[1],h[1])],f=new xr(12447743,25,41);e.fog=f;let g=0,x=.28,m=1,p,S,v,y,A,w=null,R=!1,I=.28,E=!0;function M(){if(E=!0,p=n.clientWidth,S=n.clientHeight,!p||!S)return;t.setSize(p,S,!1);let U=document.querySelector("#playArea").getBoundingClientRect(),k=n.getBoundingClientRect();c.frame.value.set((U.x-k.x)/p,(U.y-k.y)/S,U.width/p,U.height/S),c.aspect.value=U.width/U.height,y=U.x+U.width*.5-k.x-p*.5,A=U.y+U.height*.5-k.y-S*.5,v=Math.max(11.92*p/U.width,9.03*p/U.height)}let F=new ResizeObserver(M);F.observe(document.querySelector("#playArea")),F.observe(n);function N(){g=0,x=I,m=1,M()}function H(U){m=Math.max(.72,Math.min(1.65,m*U)),E=!0}let q=new Map,Q=([U,k])=>Math.max(1,Math.hypot(U.clientX-k.clientX,U.clientY-k.clientY)),Y=1;n.style.touchAction="none",n.onpointerdown=U=>{U.button!==0||q.size>=2||(q.set(U.pointerId,U),n.setPointerCapture(U.pointerId),R=q.size===2,R?Y=Q(q.values()):w=[U.clientX,U.clientY,g,x])},n.onpointermove=U=>{if(!q.has(U.pointerId))return;if(q.set(U.pointerId,U),q.size===2){let ht=Q(q.values());H(ht/Y),Y=ht;return}let k=U.clientX-w[0],G=U.clientY-w[1];Math.abs(k)+Math.abs(G)>5&&(R=!0),R&&(E=!0,g=Math.max(-.54,Math.min(.54,w[2]-k*.005)),x=Math.max(.14,Math.min(.65,w[3]+G*.003)))},n.onpointercancel=n.onlostpointercapture=n.onpointerup=U=>{if(q.delete(U.pointerId)){if(q.size){let k=q.values().next().value;w=[k.clientX,k.clientY,g,x];return}if(it>=0&&w&&!R&&U.type==="pointerup"){let k=new Vr,G=n.getBoundingClientRect();k.setFromCamera(new xt((U.clientX-G.x)/p*2-1,1-2*(U.clientY-G.y)/S),i);let ht=k.intersectObject(d[it]);for(let ot of ht){let lt=ot.object;for(;lt&&!lt.name;)lt=lt.parent;if(lt){n.dispatchEvent(new CustomEvent("tapworld",{detail:lt.name}));break}}}w=null}};let it=-1,W=0,ct=-1,O,nt,St=new Gt(7898026),ut=new Gt(4675733),vt=new Gt(16756342),Vt=new Gt(11128575),J=new Gt(4740481),et=new Gt(16756108),_t=0,yt=0,Et=-1,P=0,Z=new D;function T(U){let k=h[it]?.[U];return!k||!p||!S?null:(Z.setFromMatrixPosition(k.matrixWorld).project(i),{x:(Z.x+1)*p*.5,y:(1-Z.y)*S*.5})}function j(U,k){let G=k.soil?1:0;if(it!==G&&(I=G?.244:.28,N(),it=G,Et=-1,yt=+!!(!G&&k.night)),!p||!S)return;let ht=+!!(!G&&k.night),ot=k.mission??-1,lt=performance.now()*.001,Bt=Math.min(.08,lt-_t);if(_t=lt,ot!==Et?(Et=ot,P=0,E=!0):P+=Bt,!E&&!G&&yt===ht&&P>2.1&&U===ct&&k.weather===O&&k.lamp===nt)return;yt+=Math.sign(ht-yt)*Math.min(Math.abs(ht-yt),Bt*.72);let Nt=4*yt*(1-yt);ct===U&&(W=G?0:k.weather/2),E=!1,ct=U,O=k.weather,nt=k.lamp,d[0].visible=!G,d[1].visible=!!G,a.visible=!G;let C=G?3.59:2.91,_=(G?v*1.043:v)/m,L=_/p;i.left=-_/2-y*L,i.right=i.left+_,i.top=S*L/2+A*L,i.bottom=i.top-S*L,i.position.set(22*Math.sin(g)*Math.cos(x),C+22*Math.sin(x),22*Math.cos(g)*Math.cos(x)),i.lookAt(0,C,0),i.updateProjectionMatrix(),W+=((G?0:k.weather/2)-W)*.074,l.visible=!G,c.dusk.value=yt,c.storm.value=W,c.clock.value=U,s.intensity=(2.02-W*.76)*(1-yt*.46),r.intensity=(2.15-W*1.25)*(1-yt*.43),s.color.setHex(16776179).lerp(Vt,yt),r.color.setHex(16772555).lerp(Vt,yt).lerp(vt,Nt),f.color.setHex(G?16773821:12315900).lerp(St,W).lerp(ut,yt).lerp(et,Nt*.78),o.forEach((X,st)=>{X.visible=!G&&st!==2&&st!==7&&st!==8,X.position.x=(st%6-2.5)*4.58+Math.sin(U*.22+st)*1.13,X.children[0].material.color.setScalar(1-W*.57).lerp(J,yt*.86).lerp(et,Nt*.66)}),u[G](U,k,yt,Et,P,Bt),t.render(e,i)}return{reset:N,resize:M,zoom:H,render:j,project:T}}var Gd=`(()=>{function q(t,e){let s=t.dataView.getUint16(93,!0);t.data[s]=t.pc&255,t.data[s-1]=t.pc>>8&255,t.pc22Bits&&(t.data[s-2]=t.pc>>16&255),t.dataView.setUint16(93,s-(t.pc22Bits?3:2),!0),t.data[95]&=127,t.cycles+=2,t.pc=e}var Rt=256,St=128,b=class{constructor(e,s=8192){this.progMem=e,this.sramBytes=s,this.data=new Uint8Array(this.sramBytes+Rt),this.data16=new Uint16Array(this.data.buffer),this.dataView=new DataView(this.data.buffer),this.progBytes=new Uint8Array(this.progMem.buffer),this.readHooks=[],this.writeHooks=[],this.pendingInterrupts=new Array(St),this.nextClockEvent=null,this.clockEventPool=[],this.pc22Bits=this.progBytes.length>131072,this.gpioPorts=new Set,this.gpioByPort=[],this.onWatchdogReset=()=>{},this.pc=0,this.cycles=0,this.nextInterrupt=-1,this.maxInterrupt=0,this.reset()}reset(){this.SP=this.data.length-1,this.pc=0,this.pendingInterrupts.fill(null),this.nextInterrupt=-1,this.nextClockEvent=null}readData(e){return e>=32&&this.readHooks[e]?this.readHooks[e](e):this.data[e]}writeData(e,s,i=255){let a=this.writeHooks[e];a&&a(s,this.data[e],e,i)||(this.data[e]=s)}get SP(){return this.dataView.getUint16(93,!0)}set SP(e){this.dataView.setUint16(93,e,!0)}get SREG(){return this.data[95]}get interruptsEnabled(){return!!(this.SREG&128)}setInterruptFlag(e){let{flagRegister:s,flagMask:i,enableRegister:a,enableMask:n}=e;e.inverseFlag?this.data[s]&=~i:this.data[s]|=i,this.data[a]&n&&this.queueInterrupt(e)}updateInterruptEnable(e,s){let{enableMask:i,flagRegister:a,flagMask:n,inverseFlag:r}=e;if(s&i){let o=this.data[a]&n;(r?!o:o)&&this.queueInterrupt(e)}else this.clearInterrupt(e,!1)}queueInterrupt(e){let{address:s}=e;this.pendingInterrupts[s]=e,(this.nextInterrupt===-1||this.nextInterrupt>s)&&(this.nextInterrupt=s),s>this.maxInterrupt&&(this.maxInterrupt=s)}clearInterrupt({address:e,flagRegister:s,flagMask:i},a=!0){a&&(this.data[s]&=~i);let{pendingInterrupts:n,maxInterrupt:r}=this;if(n[e]&&(n[e]=null,this.nextInterrupt===e)){this.nextInterrupt=-1;for(let o=e+1;o<=r;o++)if(n[o]){this.nextInterrupt=o;break}}}clearInterruptByFlag(e,s){let{flagRegister:i,flagMask:a}=e;s&a&&(this.data[i]&=~a,this.clearInterrupt(e))}addClockEvent(e,s){let{clockEventPool:i}=this;s=this.cycles+Math.max(1,s);let a=i.pop(),n=a??{cycles:s,callback:e,next:null};n.cycles=s,n.callback=e;let{nextClockEvent:r}=this,o=null;for(;r&&r.cycles<s;)o=r,r=r.next;return o?(o.next=n,n.next=r):(this.nextClockEvent=n,n.next=r),e}updateClockEvent(e,s){return this.clearClockEvent(e)?(this.addClockEvent(e,s),!0):!1}clearClockEvent(e){let{nextClockEvent:s}=this;if(!s)return!1;let{clockEventPool:i}=this,a=null;for(;s;){if(s.callback===e)return a?a.next=s.next:this.nextClockEvent=s.next,i.length<10&&i.push(s),!0;a=s,s=s.next}return!1}tick(){let{nextClockEvent:e}=this;e&&e.cycles<=this.cycles&&(e.callback(),this.nextClockEvent=e.next,this.clockEventPool.length<10&&this.clockEventPool.push(e));let{nextInterrupt:s}=this;if(this.interruptsEnabled&&s>=0){let i=this.pendingInterrupts[s];q(this,i.address),i.constant||this.clearInterrupt(i)}}};function M(t){return(t&65039)===36864||(t&65039)===37376||(t&65038)===37902||(t&65038)===37900}function z(t){let e=t.progMem[t.pc];if((e&64512)===7168){let s=t.data[(e&496)>>4],i=t.data[e&15|(e&512)>>5],a=s+i+(t.data[95]&1),n=a&255;t.data[(e&496)>>4]=n;let r=t.data[95]&192;r|=n?0:2,r|=128&n?4:0,r|=(n^i)&(s^n)&128?8:0,r|=r>>2&1^r>>3&1?16:0,r|=a&256?1:0,r|=1&(s&i|i&~n|~n&s)?32:0,t.data[95]=r}else if((e&64512)===3072){let s=t.data[(e&496)>>4],i=t.data[e&15|(e&512)>>5],a=s+i&255;t.data[(e&496)>>4]=a;let n=t.data[95]&192;n|=a?0:2,n|=128&a?4:0,n|=(a^i)&(a^s)&128?8:0,n|=n>>2&1^n>>3&1?16:0,n|=s+i&256?1:0,n|=1&(s&i|i&~a|~a&s)?32:0,t.data[95]=n}else if((e&65280)===38400){let s=2*((e&48)>>4)+24,i=t.dataView.getUint16(s,!0),a=i+(e&15|(e&192)>>2)&65535;t.dataView.setUint16(s,a,!0);let n=t.data[95]&224;n|=a?0:2,n|=32768&a?4:0,n|=~i&a&32768?8:0,n|=n>>2&1^n>>3&1?16:0,n|=~a&i&32768?1:0,t.data[95]=n,t.cycles++}else if((e&64512)===8192){let s=t.data[(e&496)>>4]&t.data[e&15|(e&512)>>5];t.data[(e&496)>>4]=s;let i=t.data[95]&225;i|=s?0:2,i|=128&s?4:0,i|=i>>2&1^i>>3&1?16:0,t.data[95]=i}else if((e&61440)===28672){let s=t.data[((e&240)>>4)+16]&(e&15|(e&3840)>>4);t.data[((e&240)>>4)+16]=s;let i=t.data[95]&225;i|=s?0:2,i|=128&s?4:0,i|=i>>2&1^i>>3&1?16:0,t.data[95]=i}else if((e&65039)===37893){let s=t.data[(e&496)>>4],i=s>>>1|128&s;t.data[(e&496)>>4]=i;let a=t.data[95]&224;a|=i?0:2,a|=128&i?4:0,a|=s&1,a|=a>>2&1^a&1?8:0,a|=a>>2&1^a>>3&1?16:0,t.data[95]=a}else if((e&65423)===38024)t.data[95]&=~(1<<((e&112)>>4));else if((e&65032)===63488){let s=e&7,i=(e&496)>>4;t.data[i]=~(1<<s)&t.data[i]|(t.data[95]>>6&1)<<s}else if((e&64512)===62464)t.data[95]&1<<(e&7)||(t.pc=t.pc+(((e&504)>>3)-(e&512?64:0)),t.cycles++);else if((e&64512)===61440)t.data[95]&1<<(e&7)&&(t.pc=t.pc+(((e&504)>>3)-(e&512?64:0)),t.cycles++);else if((e&65423)===37896)t.data[95]|=1<<((e&112)>>4);else if((e&65032)===64e3){let s=t.data[(e&496)>>4],i=e&7;t.data[95]=t.data[95]&191|(s>>i&1?64:0)}else if((e&65038)===37902){let s=t.progMem[t.pc+1]|(e&1)<<16|(e&496)<<13,i=t.pc+2,a=t.dataView.getUint16(93,!0),{pc22Bits:n}=t;t.data[a]=255&i,t.data[a-1]=i>>8&255,n&&(t.data[a-2]=i>>16&255),t.dataView.setUint16(93,a-(n?3:2),!0),t.pc=s-1,t.cycles+=n?4:3}else if((e&65280)===38912){let s=e&248,i=e&7,a=t.readData((s>>3)+32),n=1<<i;t.writeData((s>>3)+32,a&~n,n)}else if((e&65039)===37888){let s=(e&496)>>4,i=255-t.data[s];t.data[s]=i;let a=t.data[95]&225|1;a|=i?0:2,a|=128&i?4:0,a|=a>>2&1^a>>3&1?16:0,t.data[95]=a}else if((e&64512)===5120){let s=t.data[(e&496)>>4],i=t.data[e&15|(e&512)>>5],a=s-i,n=t.data[95]&192;n|=a?0:2,n|=128&a?4:0,n|=((s^i)&(s^a)&128)!==0?8:0,n|=n>>2&1^n>>3&1?16:0,n|=i>s?1:0,n|=1&(~s&i|i&a|a&~s)?32:0,t.data[95]=n}else if((e&64512)===1024){let s=t.data[(e&496)>>4],i=t.data[e&15|(e&512)>>5],a=t.data[95],n=s-i-(a&1);a=a&192|(!n&&a>>1&1?2:0)|(i+(a&1)>s?1:0),a|=128&n?4:0,a|=(s^i)&(s^n)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=1&(~s&i|i&n|n&~s)?32:0,t.data[95]=a}else if((e&61440)===12288){let s=t.data[((e&240)>>4)+16],i=e&15|(e&3840)>>4,a=s-i,n=t.data[95]&192;n|=a?0:2,n|=128&a?4:0,n|=(s^i)&(s^a)&128?8:0,n|=n>>2&1^n>>3&1?16:0,n|=i>s?1:0,n|=1&(~s&i|i&a|a&~s)?32:0,t.data[95]=n}else if((e&64512)===4096){if(t.data[(e&496)>>4]===t.data[e&15|(e&512)>>5]){let s=t.progMem[t.pc+1],i=M(s)?2:1;t.pc+=i,t.cycles+=i}}else if((e&65039)===37898){let s=t.data[(e&496)>>4],i=s-1;t.data[(e&496)>>4]=i;let a=t.data[95]&225;a|=i?0:2,a|=128&i?4:0,a|=s===128?8:0,a|=a>>2&1^a>>3&1?16:0,t.data[95]=a}else if(e===38169){let s=t.pc+1,i=t.dataView.getUint16(93,!0),a=t.data[92];t.data[i]=s&255,t.data[i-1]=s>>8&255,t.data[i-2]=s>>16&255,t.dataView.setUint16(93,i-3,!0),t.pc=(a<<16|t.dataView.getUint16(30,!0))-1,t.cycles+=3}else if(e===37913){let s=t.data[92];t.pc=(s<<16|t.dataView.getUint16(30,!0))-1,t.cycles++}else if(e===38360){let s=t.data[91];t.data[0]=t.progBytes[s<<16|t.dataView.getUint16(30,!0)],t.cycles+=2}else if((e&65039)===36870){let s=t.data[91];t.data[(e&496)>>4]=t.progBytes[s<<16|t.dataView.getUint16(30,!0)],t.cycles+=2}else if((e&65039)===36871){let s=t.data[91],i=t.dataView.getUint16(30,!0);t.data[(e&496)>>4]=t.progBytes[s<<16|i],t.dataView.setUint16(30,i+1,!0),i===65535&&(t.data[91]=(s+1)%(t.progBytes.length>>16)),t.cycles+=2}else if((e&64512)===9216){let s=t.data[(e&496)>>4]^t.data[e&15|(e&512)>>5];t.data[(e&496)>>4]=s;let i=t.data[95]&225;i|=s?0:2,i|=128&s?4:0,i|=i>>2&1^i>>3&1?16:0,t.data[95]=i}else if((e&65416)===776){let s=t.data[((e&112)>>4)+16],i=t.data[(e&7)+16],a=s*i<<1;t.dataView.setUint16(0,a,!0),t.data[95]=t.data[95]&252|(65535&a?0:2)|(s*i&32768?1:0),t.cycles++}else if((e&65416)===896){let s=t.dataView.getInt8(((e&112)>>4)+16),i=t.dataView.getInt8((e&7)+16),a=s*i<<1;t.dataView.setInt16(0,a,!0),t.data[95]=t.data[95]&252|(65535&a?0:2)|(s*i&32768?1:0),t.cycles++}else if((e&65416)===904){let s=t.dataView.getInt8(((e&112)>>4)+16),i=t.data[(e&7)+16],a=s*i<<1;t.dataView.setInt16(0,a,!0),t.data[95]=t.data[95]&252|(65535&a?2:0)|(s*i&32768?1:0),t.cycles++}else if(e===38153){let s=t.pc+1,i=t.dataView.getUint16(93,!0),{pc22Bits:a}=t;t.data[i]=s&255,t.data[i-1]=s>>8&255,a&&(t.data[i-2]=s>>16&255),t.dataView.setUint16(93,i-(a?3:2),!0),t.pc=t.dataView.getUint16(30,!0)-1,t.cycles+=a?3:2}else if(e===37897)t.pc=t.dataView.getUint16(30,!0)-1,t.cycles++;else if((e&63488)===45056){let s=t.readData((e&15|(e&1536)>>5)+32);t.data[(e&496)>>4]=s}else if((e&65039)===37891){let s=t.data[(e&496)>>4],i=s+1&255;t.data[(e&496)>>4]=i;let a=t.data[95]&225;a|=i?0:2,a|=128&i?4:0,a|=s===127?8:0,a|=a>>2&1^a>>3&1?16:0,t.data[95]=a}else if((e&65038)===37900)t.pc=(t.progMem[t.pc+1]|(e&1)<<16|(e&496)<<13)-1,t.cycles+=2;else if((e&65039)===37382){let s=(e&496)>>4,i=t.data[s],a=t.readData(t.dataView.getUint16(30,!0));t.writeData(t.dataView.getUint16(30,!0),a&255-i),t.data[s]=a}else if((e&65039)===37381){let s=(e&496)>>4,i=t.data[s],a=t.readData(t.dataView.getUint16(30,!0));t.writeData(t.dataView.getUint16(30,!0),a|i),t.data[s]=a}else if((e&65039)===37383){let s=t.data[(e&496)>>4],i=t.readData(t.dataView.getUint16(30,!0));t.writeData(t.dataView.getUint16(30,!0),s^i),t.data[(e&496)>>4]=i}else if((e&61440)===57344)t.data[((e&240)>>4)+16]=e&15|(e&3840)>>4;else if((e&65039)===36864){t.cycles++;let s=t.readData(t.progMem[t.pc+1]);t.data[(e&496)>>4]=s,t.pc++}else if((e&65039)===36876)t.cycles++,t.data[(e&496)>>4]=t.readData(t.dataView.getUint16(26,!0));else if((e&65039)===36877){let s=t.dataView.getUint16(26,!0);t.cycles++,t.data[(e&496)>>4]=t.readData(s),t.dataView.setUint16(26,s+1,!0)}else if((e&65039)===36878){let s=t.dataView.getUint16(26,!0)-1;t.dataView.setUint16(26,s,!0),t.cycles++,t.data[(e&496)>>4]=t.readData(s)}else if((e&65039)===32776)t.cycles++,t.data[(e&496)>>4]=t.readData(t.dataView.getUint16(28,!0));else if((e&65039)===36873){let s=t.dataView.getUint16(28,!0);t.cycles++,t.data[(e&496)>>4]=t.readData(s),t.dataView.setUint16(28,s+1,!0)}else if((e&65039)===36874){let s=t.dataView.getUint16(28,!0)-1;t.dataView.setUint16(28,s,!0),t.cycles++,t.data[(e&496)>>4]=t.readData(s)}else if((e&53768)===32776&&e&7|(e&3072)>>7|(e&8192)>>8)t.cycles++,t.data[(e&496)>>4]=t.readData(t.dataView.getUint16(28,!0)+(e&7|(e&3072)>>7|(e&8192)>>8));else if((e&65039)===32768)t.cycles++,t.data[(e&496)>>4]=t.readData(t.dataView.getUint16(30,!0));else if((e&65039)===36865){let s=t.dataView.getUint16(30,!0);t.cycles++,t.data[(e&496)>>4]=t.readData(s),t.dataView.setUint16(30,s+1,!0)}else if((e&65039)===36866){let s=t.dataView.getUint16(30,!0)-1;t.dataView.setUint16(30,s,!0),t.cycles++,t.data[(e&496)>>4]=t.readData(s)}else if((e&53768)===32768&&e&7|(e&3072)>>7|(e&8192)>>8)t.cycles++,t.data[(e&496)>>4]=t.readData(t.dataView.getUint16(30,!0)+(e&7|(e&3072)>>7|(e&8192)>>8));else if(e===38344)t.data[0]=t.progBytes[t.dataView.getUint16(30,!0)],t.cycles+=2;else if((e&65039)===36868)t.data[(e&496)>>4]=t.progBytes[t.dataView.getUint16(30,!0)],t.cycles+=2;else if((e&65039)===36869){let s=t.dataView.getUint16(30,!0);t.data[(e&496)>>4]=t.progBytes[s],t.dataView.setUint16(30,s+1,!0),t.cycles+=2}else if((e&65039)===37894){let s=t.data[(e&496)>>4],i=s>>>1;t.data[(e&496)>>4]=i;let a=t.data[95]&224;a|=i?0:2,a|=s&1,a|=a>>2&1^a&1?8:0,a|=a>>2&1^a>>3&1?16:0,t.data[95]=a}else if((e&64512)===11264)t.data[(e&496)>>4]=t.data[e&15|(e&512)>>5];else if((e&65280)===256){let s=2*(e&15),i=2*((e&240)>>4);t.data[i]=t.data[s],t.data[i+1]=t.data[s+1]}else if((e&64512)===39936){let s=t.data[(e&496)>>4]*t.data[e&15|(e&512)>>5];t.dataView.setUint16(0,s,!0),t.data[95]=t.data[95]&252|(65535&s?0:2)|(32768&s?1:0),t.cycles++}else if((e&65280)===512){let s=t.dataView.getInt8(((e&240)>>4)+16)*t.dataView.getInt8((e&15)+16);t.dataView.setInt16(0,s,!0),t.data[95]=t.data[95]&252|(65535&s?0:2)|(32768&s?1:0),t.cycles++}else if((e&65416)===768){let s=t.dataView.getInt8(((e&112)>>4)+16)*t.data[(e&7)+16];t.dataView.setInt16(0,s,!0),t.data[95]=t.data[95]&252|(65535&s?0:2)|(32768&s?1:0),t.cycles++}else if((e&65039)===37889){let s=(e&496)>>4,i=t.data[s],a=0-i;t.data[s]=a;let n=t.data[95]&192;n|=a?0:2,n|=128&a?4:0,n|=a===128?8:0,n|=n>>2&1^n>>3&1?16:0,n|=a?1:0,n|=1&(a|i)?32:0,t.data[95]=n}else if(e!==0){if((e&64512)===10240){let s=t.data[(e&496)>>4]|t.data[e&15|(e&512)>>5];t.data[(e&496)>>4]=s;let i=t.data[95]&225;i|=s?0:2,i|=128&s?4:0,i|=i>>2&1^i>>3&1?16:0,t.data[95]=i}else if((e&61440)===24576){let s=t.data[((e&240)>>4)+16]|(e&15|(e&3840)>>4);t.data[((e&240)>>4)+16]=s;let i=t.data[95]&225;i|=s?0:2,i|=128&s?4:0,i|=i>>2&1^i>>3&1?16:0,t.data[95]=i}else if((e&63488)===47104)t.writeData((e&15|(e&1536)>>5)+32,t.data[(e&496)>>4]);else if((e&65039)===36879){let s=t.dataView.getUint16(93,!0)+1;t.dataView.setUint16(93,s,!0),t.data[(e&496)>>4]=t.data[s],t.cycles++}else if((e&65039)===37391){let s=t.dataView.getUint16(93,!0);t.data[s]=t.data[(e&496)>>4],t.dataView.setUint16(93,s-1,!0),t.cycles++}else if((e&61440)===53248){let s=(e&2047)-(e&2048?2048:0),i=t.pc+1,a=t.dataView.getUint16(93,!0),{pc22Bits:n}=t;t.data[a]=255&i,t.data[a-1]=i>>8&255,n&&(t.data[a-2]=i>>16&255),t.dataView.setUint16(93,a-(n?3:2),!0),t.pc+=s,t.cycles+=n?3:2}else if(e===38152){let{pc22Bits:s}=t,i=t.dataView.getUint16(93,!0)+(s?3:2);t.dataView.setUint16(93,i,!0),t.pc=(t.data[i-1]<<8)+t.data[i]-1,s&&(t.pc|=t.data[i-2]<<16),t.cycles+=s?4:3}else if(e===38168){let{pc22Bits:s}=t,i=t.dataView.getUint16(93,!0)+(s?3:2);t.dataView.setUint16(93,i,!0),t.pc=(t.data[i-1]<<8)+t.data[i]-1,s&&(t.pc|=t.data[i-2]<<16),t.cycles+=s?4:3,t.data[95]|=128}else if((e&61440)===49152)t.pc=t.pc+((e&2047)-(e&2048?2048:0)),t.cycles++;else if((e&65039)===37895){let s=t.data[(e&496)>>4],i=s>>>1|(t.data[95]&1)<<7;t.data[(e&496)>>4]=i;let a=t.data[95]&224;a|=i?0:2,a|=128&i?4:0,a|=1&s?1:0,a|=a>>2&1^a&1?8:0,a|=a>>2&1^a>>3&1?16:0,t.data[95]=a}else if((e&64512)===2048){let s=t.data[(e&496)>>4],i=t.data[e&15|(e&512)>>5],a=t.data[95],n=s-i-(a&1);t.data[(e&496)>>4]=n,a=a&192|(!n&&a>>1&1?2:0)|(i+(a&1)>s?1:0),a|=128&n?4:0,a|=(s^i)&(s^n)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=1&(~s&i|i&n|n&~s)?32:0,t.data[95]=a}else if((e&61440)===16384){let s=t.data[((e&240)>>4)+16],i=e&15|(e&3840)>>4,a=t.data[95],n=s-i-(a&1);t.data[((e&240)>>4)+16]=n,a=a&192|(!n&&a>>1&1?2:0)|(i+(a&1)>s?1:0),a|=128&n?4:0,a|=(s^i)&(s^n)&128?8:0,a|=a>>2&1^a>>3&1?16:0,a|=1&(~s&i|i&n|n&~s)?32:0,t.data[95]=a}else if((e&65280)===39424){let s=((e&248)>>3)+32,i=1<<(e&7);t.writeData(s,t.readData(s)|i,i),t.cycles++}else if((e&65280)===39168){if(!(t.readData(((e&248)>>3)+32)&1<<(e&7))){let i=t.progMem[t.pc+1],a=M(i)?2:1;t.cycles+=a,t.pc+=a}}else if((e&65280)===39680){if(t.readData(((e&248)>>3)+32)&1<<(e&7)){let i=t.progMem[t.pc+1],a=M(i)?2:1;t.cycles+=a,t.pc+=a}}else if((e&65280)===38656){let s=2*((e&48)>>4)+24,i=t.dataView.getUint16(s,!0),a=e&15|(e&192)>>2,n=i-a;t.dataView.setUint16(s,n,!0);let r=t.data[95]&192;r|=n?0:2,r|=32768&n?4:0,r|=i&~n&32768?8:0,r|=r>>2&1^r>>3&1?16:0,r|=a>i?1:0,r|=1&(~i&a|a&n|n&~i)?32:0,t.data[95]=r,t.cycles++}else if((e&65032)===64512){if(!(t.data[(e&496)>>4]&1<<(e&7))){let s=t.progMem[t.pc+1],i=M(s)?2:1;t.cycles+=i,t.pc+=i}}else if((e&65032)===65024){if(t.data[(e&496)>>4]&1<<(e&7)){let s=t.progMem[t.pc+1],i=M(s)?2:1;t.cycles+=i,t.pc+=i}}else if(e!==38280){if(e!==38376){if(e!==38392){if((e&65039)===37376){let s=t.data[(e&496)>>4],i=t.progMem[t.pc+1];t.writeData(i,s),t.pc++,t.cycles++}else if((e&65039)===37388)t.writeData(t.dataView.getUint16(26,!0),t.data[(e&496)>>4]),t.cycles++;else if((e&65039)===37389){let s=t.dataView.getUint16(26,!0);t.writeData(s,t.data[(e&496)>>4]),t.dataView.setUint16(26,s+1,!0),t.cycles++}else if((e&65039)===37390){let s=t.data[(e&496)>>4],i=t.dataView.getUint16(26,!0)-1;t.dataView.setUint16(26,i,!0),t.writeData(i,s),t.cycles++}else if((e&65039)===33288)t.writeData(t.dataView.getUint16(28,!0),t.data[(e&496)>>4]),t.cycles++;else if((e&65039)===37385){let s=t.data[(e&496)>>4],i=t.dataView.getUint16(28,!0);t.writeData(i,s),t.dataView.setUint16(28,i+1,!0),t.cycles++}else if((e&65039)===37386){let s=t.data[(e&496)>>4],i=t.dataView.getUint16(28,!0)-1;t.dataView.setUint16(28,i,!0),t.writeData(i,s),t.cycles++}else if((e&53768)===33288&&e&7|(e&3072)>>7|(e&8192)>>8)t.writeData(t.dataView.getUint16(28,!0)+(e&7|(e&3072)>>7|(e&8192)>>8),t.data[(e&496)>>4]),t.cycles++;else if((e&65039)===33280)t.writeData(t.dataView.getUint16(30,!0),t.data[(e&496)>>4]),t.cycles++;else if((e&65039)===37377){let s=t.dataView.getUint16(30,!0);t.writeData(s,t.data[(e&496)>>4]),t.dataView.setUint16(30,s+1,!0),t.cycles++}else if((e&65039)===37378){let s=t.data[(e&496)>>4],i=t.dataView.getUint16(30,!0)-1;t.dataView.setUint16(30,i,!0),t.writeData(i,s),t.cycles++}else if((e&53768)===33280&&e&7|(e&3072)>>7|(e&8192)>>8)t.writeData(t.dataView.getUint16(30,!0)+(e&7|(e&3072)>>7|(e&8192)>>8),t.data[(e&496)>>4]),t.cycles++;else if((e&64512)===6144){let s=t.data[(e&496)>>4],i=t.data[e&15|(e&512)>>5],a=s-i;t.data[(e&496)>>4]=a;let n=t.data[95]&192;n|=a?0:2,n|=128&a?4:0,n|=(s^i)&(s^a)&128?8:0,n|=n>>2&1^n>>3&1?16:0,n|=i>s?1:0,n|=1&(~s&i|i&a|a&~s)?32:0,t.data[95]=n}else if((e&61440)===20480){let s=t.data[((e&240)>>4)+16],i=e&15|(e&3840)>>4,a=s-i;t.data[((e&240)>>4)+16]=a;let n=t.data[95]&192;n|=a?0:2,n|=128&a?4:0,n|=(s^i)&(s^a)&128?8:0,n|=n>>2&1^n>>3&1?16:0,n|=i>s?1:0,n|=1&(~s&i|i&a|a&~s)?32:0,t.data[95]=n}else if((e&65039)===37890){let s=(e&496)>>4,i=t.data[s];t.data[s]=(15&i)<<4|(240&i)>>>4}else if(e===38312)t.onWatchdogReset();else if((e&65039)===37380){let s=(e&496)>>4,i=t.data[s],a=t.data[t.dataView.getUint16(30,!0)];t.data[t.dataView.getUint16(30,!0)]=i,t.data[s]=a}}}}}t.pc=(t.pc+1)%t.progMem.length,t.cycles++}var S;(function(t){t[t.AVCC=0]="AVCC",t[t.AREF=1]="AREF",t[t.Internal1V1=2]="Internal1V1",t[t.Internal2V56=3]="Internal2V56",t[t.Reserved=4]="Reserved"})(S||(S={}));var F;(function(t){t[t.SingleEnded=0]="SingleEnded",t[t.Differential=1]="Differential",t[t.Constant=2]="Constant",t[t.Temperature=3]="Temperature"})(F||(F={}));var st={0:{type:F.SingleEnded,channel:0},1:{type:F.SingleEnded,channel:1},2:{type:F.SingleEnded,channel:2},3:{type:F.SingleEnded,channel:3},4:{type:F.SingleEnded,channel:4},5:{type:F.SingleEnded,channel:5},6:{type:F.SingleEnded,channel:6},7:{type:F.SingleEnded,channel:7},8:{type:F.Temperature},14:{type:F.Constant,voltage:1.1},15:{type:F.Constant,voltage:0}},At={type:F.Constant,voltage:0},j={ADMUX:124,ADCSRA:122,ADCSRB:123,ADCL:120,ADCH:121,DIDR0:126,adcInterrupt:42,numChannels:8,muxInputMask:15,muxChannels:st,adcReferences:[S.AREF,S.AVCC,S.Reserved,S.Internal1V1]},Bt=7,Tt=8,It=16,et=64,G=128,mt=31,pt=32,Dt=8,ut=8,Pt=3,Ut=6,O=class{constructor(e,s){this.cpu=e,this.config=s,this.channelValues=new Array(this.config.numChannels),this.avcc=5,this.aref=5,this.onADCRead=i=>{var a;let n=0;switch(i.type){case F.Constant:n=i.voltage;break;case F.SingleEnded:n=(a=this.channelValues[i.channel])!==null&&a!==void 0?a:0;break;case F.Differential:n=i.gain*((this.channelValues[i.positiveChannel]||0)-(this.channelValues[i.negativeChannel]||0));break;case F.Temperature:n=.378125;break}let r=n/this.referenceVoltage*1024,o=Math.min(Math.max(Math.floor(r),0),1023);this.cpu.addClockEvent(()=>this.completeADCRead(o),this.sampleCycles)},this.converting=!1,this.conversionCycles=25,this.ADC={address:this.config.adcInterrupt,flagRegister:this.config.ADCSRA,flagMask:It,enableRegister:this.config.ADCSRA,enableMask:Tt},e.writeHooks[s.ADCSRA]=(i,a)=>{var n;if(i&G&&!(a&G)&&(this.conversionCycles=25),e.data[s.ADCSRA]=i,e.updateInterruptEnable(this.ADC,i),!this.converting&&i&et){if(!(i&G))return this.cpu.addClockEvent(()=>this.completeADCRead(0),this.sampleCycles),!0;let r=this.cpu.data[this.config.ADMUX]&mt;e.data[s.ADCSRB]&Dt&&(r|=32),r&=s.muxInputMask;let o=(n=s.muxChannels[r])!==null&&n!==void 0?n:At;return this.converting=!0,this.onADCRead(o),!0}}}completeADCRead(e){let{ADCL:s,ADCH:i,ADMUX:a,ADCSRA:n}=this.config;this.converting=!1,this.conversionCycles=13,this.cpu.data[a]&pt?(this.cpu.data[s]=e<<6&255,this.cpu.data[i]=e>>2):(this.cpu.data[s]=e&255,this.cpu.data[i]=e>>8&3),this.cpu.data[n]&=~et,this.cpu.setInterruptFlag(this.ADC)}get prescaler(){let{ADCSRA:e}=this.config;switch(this.cpu.data[e]&Bt){case 0:case 1:return 2;case 2:return 4;case 3:return 8;case 4:return 16;case 5:return 32;case 6:return 64;default:return 128}}get referenceVoltageType(){var e;let{ADMUX:s,adcReferences:i}=this.config,a=this.cpu.data[s]>>Ut&Pt;return i.length>4&&this.cpu.data[s]&ut&&(a|=4),(e=i[a])!==null&&e!==void 0?e:S.Reserved}get referenceVoltage(){switch(this.referenceVoltageType){case S.AVCC:return this.avcc;case S.AREF:return this.aref;case S.Internal1V1:return 1.1;case S.Internal2V56:return 2.56;default:return this.avcc}}get sampleCycles(){return this.conversionCycles*this.prescaler}};var wt=2,yt=4,kt=8,_t=16,bt=32,n0=wt|yt|kt|_t|bt;var it={EICR:105,EIMSK:61,EIFR:60,index:0,iscOffset:0,interrupt:2},at={EICR:105,EIMSK:61,EIFR:60,index:1,iscOffset:2,interrupt:4},nt={PCIE:0,PCICR:104,PCIFR:59,PCMSK:107,pinChangeInterrupt:6,mask:255,offset:0};var rt={PCIE:2,PCICR:104,PCIFR:59,PCMSK:109,pinChangeInterrupt:10,mask:255,offset:0};var p={PIN:35,DDR:36,PORT:37,pinChange:nt,externalInterrupts:[]};var P={PIN:41,DDR:42,PORT:43,pinChange:rt,externalInterrupts:[null,null,it,at]};var u;(function(t){t[t.Low=0]="Low",t[t.High=1]="High",t[t.Input=2]="Input",t[t.InputPullUp=3]="InputPullUp"})(u||(u={}));var f;(function(t){t[t.None=0]="None",t[t.Enable=1]="Enable",t[t.Set=2]="Set",t[t.Clear=3]="Clear",t[t.Toggle=4]="Toggle"})(f||(f={}));var D;(function(t){t[t.LowLevel=0]="LowLevel",t[t.Change=1]="Change",t[t.FallingEdge=2]="FallingEdge",t[t.RisingEdge=3]="RisingEdge"})(D||(D={}));var W=class{constructor(e,s){var i,a,n,r;this.cpu=e,this.portConfig=s,this.externalClockListeners=[],this.listeners=[],this.pinValue=0,this.overrideMask=255,this.overrideValue=0,this.lastValue=0,this.lastDdr=0,this.lastPin=0,this.openCollector=0,e.gpioPorts.add(this),e.gpioByPort[s.PORT]=this,e.writeHooks[s.DDR]=c=>{let R=e.data[s.PORT];return e.data[s.DDR]=c,this.writeGpio(R,c),this.updatePinRegister(c),!0},e.writeHooks[s.PORT]=c=>{let R=e.data[s.DDR];return e.data[s.PORT]=c,this.writeGpio(c,R),this.updatePinRegister(R),!0},e.writeHooks[s.PIN]=(c,R,A,B)=>{let E=e.data[s.PORT],k=e.data[s.DDR],_=E^c&B;return e.data[s.PORT]=_,this.writeGpio(_,k),this.updatePinRegister(k),!0};let{externalInterrupts:o}=s;this.externalInts=o.map(c=>c?{address:c.interrupt,flagRegister:c.EIFR,flagMask:1<<c.index,enableRegister:c.EIMSK,enableMask:1<<c.index}:null);let g=new Set(o.map(c=>c?.EICR));for(let c of g)this.attachInterruptHook(c||0);let x=(a=(i=o.find(c=>c&&c.EIMSK))===null||i===void 0?void 0:i.EIMSK)!==null&&a!==void 0?a:0;this.attachInterruptHook(x,"mask");let C=(r=(n=o.find(c=>c&&c.EIFR))===null||n===void 0?void 0:n.EIFR)!==null&&r!==void 0?r:0;this.attachInterruptHook(C,"flag");let{pinChange:d}=s;if(this.PCINT=d?{address:d.pinChangeInterrupt,flagRegister:d.PCIFR,flagMask:1<<d.PCIE,enableRegister:d.PCICR,enableMask:1<<d.PCIE}:null,d){let{PCIFR:c,PCMSK:R}=d;e.writeHooks[c]=A=>{for(let B of this.cpu.gpioPorts){let{PCINT:E}=B;E&&e.clearInterruptByFlag(E,A)}return!0},e.writeHooks[R]=A=>{e.data[R]=A;for(let B of this.cpu.gpioPorts){let{PCINT:E}=B;E&&e.updateInterruptEnable(E,A)}return!0}}}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(s=>s!==e)}pinState(e){let s=this.cpu.data[this.portConfig.DDR],i=this.cpu.data[this.portConfig.PORT],a=1<<e,n=i&a?u.InputPullUp:u.Input,r=this.openCollector&a?n:u.High;return s&a?this.lastValue&a?r:u.Low:n}setPin(e,s){let i=1<<e;this.pinValue&=~i,s&&(this.pinValue|=i),this.updatePinRegister(this.cpu.data[this.portConfig.DDR])}timerOverridePin(e,s){let{cpu:i,portConfig:a}=this,n=1<<e;if(s===f.None)this.overrideMask|=n,this.overrideValue&=~n;else switch(this.overrideMask&=~n,s){case f.Enable:this.overrideValue&=~n,this.overrideValue|=i.data[a.PORT]&n;break;case f.Set:this.overrideValue|=n;break;case f.Clear:this.overrideValue&=~n;break;case f.Toggle:this.overrideValue^=n;break}let r=i.data[a.DDR];this.writeGpio(i.data[a.PORT],r),this.updatePinRegister(r)}updatePinRegister(e){var s,i;let a=this.pinValue&~e|this.lastValue&e;if(this.cpu.data[this.portConfig.PIN]=a,this.lastPin!==a){for(let n=0;n<8;n++)if((a&1<<n)!==(this.lastPin&1<<n)){let r=!!(a&1<<n);this.toggleInterrupt(n,r),(i=(s=this.externalClockListeners)[n])===null||i===void 0||i.call(s,r)}this.lastPin=a}}toggleInterrupt(e,s){let{cpu:i,portConfig:a,externalInts:n,PCINT:r}=this,{externalInterrupts:o,pinChange:g}=a,x=o[e],C=n[e];if(C&&x){let{EIMSK:d,index:c,EICR:R,iscOffset:A}=x;if(i.data[d]&1<<c){let B=i.data[R]>>A&3,E=!1;switch(C.constant=!1,B){case D.LowLevel:E=!s,C.constant=!0;break;case D.Change:E=!0;break;case D.FallingEdge:E=!s;break;case D.RisingEdge:E=s;break}E?i.setInterruptFlag(C):C.constant&&i.clearInterrupt(C,!0)}}if(g&&r&&g.mask&1<<e){let{PCMSK:d}=g;i.data[d]&1<<e+g.offset&&i.setInterruptFlag(r)}}attachInterruptHook(e,s="other"){if(!e)return;let{cpu:i}=this;i.writeHooks[e]=a=>{s!=="flag"&&(i.data[e]=a);for(let n of i.gpioPorts){for(let r of n.externalInts)r&&s==="mask"&&i.updateInterruptEnable(r,a),r&&!r.constant&&s==="flag"&&i.clearInterruptByFlag(r,a);n.checkExternalInterrupts()}return!0}}checkExternalInterrupts(){let{cpu:e}=this,{externalInterrupts:s}=this.portConfig;for(let i=0;i<8;i++){let a=s[i];if(!a)continue;let n=!!(this.lastPin&1<<i),{EIFR:r,EIMSK:o,index:g,EICR:x,iscOffset:C,interrupt:d}=a;if(!(e.data[o]&1<<g)||n)continue;(e.data[x]>>C&3)===D.LowLevel&&e.queueInterrupt({address:d,flagRegister:r,flagMask:1<<g,enableRegister:o,enableMask:1<<g,constant:!0})}}writeGpio(e,s){let i=(e&this.overrideMask|this.overrideValue)&s|e&~s,a=this.lastValue;if(i!==a||s!==this.lastDdr){this.lastValue=i,this.lastDdr=s;for(let n of this.listeners)n(i,a)}}};var ht={0:0,1:1,2:8,3:64,4:256,5:1024,6:0,7:0},V;(function(t){t[t.FallingEdge=6]="FallingEdge",t[t.RisingEdge=7]="RisingEdge"})(V||(V={}));var J={TOV:1,OCFA:2,OCFB:4,OCFC:0,TOIE:1,OCIEA:2,OCIEB:4,OCIEC:0},Q=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:28,compBInterrupt:30,compCInterrupt:0,ovfInterrupt:32,TIFR:53,OCRA:71,OCRB:72,OCRC:0,ICR:0,TCNT:70,TCCRA:68,TCCRB:69,TCCRC:0,TIMSK:110,dividers:ht,compPortA:P.PORT,compPinA:6,compPortB:P.PORT,compPinB:5,compPortC:0,compPinC:0,externalClockPort:P.PORT,externalClockPin:4},J),Mt=Object.assign({bits:16,captureInterrupt:20,compAInterrupt:22,compBInterrupt:24,compCInterrupt:0,ovfInterrupt:26,TIFR:54,OCRA:136,OCRB:138,OCRC:0,ICR:134,TCNT:132,TCCRA:128,TCCRB:129,TCCRC:130,TIMSK:111,dividers:ht,compPortA:p.PORT,compPinA:1,compPortB:p.PORT,compPinB:2,compPortC:0,compPinC:0,externalClockPort:P.PORT,externalClockPin:5},J),Ot=Object.assign({bits:8,captureInterrupt:0,compAInterrupt:14,compBInterrupt:16,compCInterrupt:0,ovfInterrupt:18,TIFR:55,OCRA:179,OCRB:180,OCRC:0,ICR:0,TCNT:178,TCCRA:176,TCCRB:177,TCCRC:0,TIMSK:112,dividers:{0:0,1:1,2:8,3:32,4:64,5:128,6:256,7:1024},compPortA:p.PORT,compPinA:3,compPortB:P.PORT,compPinB:3,compPortC:0,compPinC:0,externalClockPort:0,externalClockPin:0},J),y;(function(t){t[t.Normal=0]="Normal",t[t.PWMPhaseCorrect=1]="PWMPhaseCorrect",t[t.CTC=2]="CTC",t[t.FastPWM=3]="FastPWM",t[t.PWMPhaseFrequencyCorrect=4]="PWMPhaseFrequencyCorrect",t[t.Reserved=5]="Reserved"})(y||(y={}));var l;(function(t){t[t.Max=0]="Max",t[t.Top=1]="Top",t[t.Bottom=2]="Bottom"})(l||(l={}));var h;(function(t){t[t.Immediate=0]="Immediate",t[t.Top=1]="Top",t[t.Bottom=2]="Bottom"})(h||(h={}));var m=1,w=2,U=1,{Normal:Y,PWMPhaseCorrect:T,CTC:K,FastPWM:I,Reserved:Z,PWMPhaseFrequencyCorrect:v}=y,Wt=[[Y,255,h.Immediate,l.Max,0],[T,255,h.Top,l.Bottom,0],[K,m,h.Immediate,l.Max,0],[I,255,h.Bottom,l.Max,0],[Z,255,h.Immediate,l.Max,0],[T,m,h.Top,l.Bottom,U],[Z,255,h.Immediate,l.Max,0],[I,m,h.Bottom,l.Top,U]],Vt=[[Y,65535,h.Immediate,l.Max,0],[T,255,h.Top,l.Bottom,0],[T,511,h.Top,l.Bottom,0],[T,1023,h.Top,l.Bottom,0],[K,m,h.Immediate,l.Max,0],[I,255,h.Bottom,l.Top,0],[I,511,h.Bottom,l.Top,0],[I,1023,h.Bottom,l.Top,0],[v,w,h.Bottom,l.Bottom,0],[v,m,h.Bottom,l.Bottom,U],[T,w,h.Top,l.Bottom,0],[T,m,h.Top,l.Bottom,U],[K,w,h.Immediate,l.Max,0],[Z,65535,h.Immediate,l.Max,0],[I,w,h.Bottom,l.Top,U],[I,m,h.Bottom,l.Top,U]];function vt(t){switch(t){case 1:return f.Toggle;case 2:return f.Clear;case 3:return f.Set;default:return f.Enable}}var ot=128,ct=64,Ht=32,H=class{constructor(e,s){if(this.cpu=e,this.config=s,this.MAX=this.config.bits===16?65535:255,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.hasOCRC=this.config.OCRC>0,this.ocrC=0,this.nextOcrC=0,this.ocrUpdateMode=h.Immediate,this.tovUpdateMode=l.Max,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.updateDivider=!1,this.countingUp=!0,this.divider=0,this.externalClockRisingEdge=!1,this.highByteTemp=0,this.OVF={address:this.config.ovfInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.TOV,enableRegister:this.config.TIMSK,enableMask:this.config.TOIE},this.OCFA={address:this.config.compAInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFA,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEA},this.OCFB={address:this.config.compBInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFB,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEB},this.OCFC={address:this.config.compCInterrupt,flagRegister:this.config.TIFR,flagMask:this.config.OCFC,enableRegister:this.config.TIMSK,enableMask:this.config.OCIEC},this.count=(i=!0,a=!1)=>{let{divider:n,lastCycle:r,cpu:o}=this,{cycles:g}=o,x=g-r;if(n&&x>=n||a){let C=a?1:Math.floor(x/n);this.lastCycle+=C*n;let d=this.tcnt,{timerMode:c,TOP:R}=this,A=c===T||c===v,B=A?this.phasePwmCount(d,C):(d+C)%(R+1),E=d+C>R;if(this.tcntUpdated||(this.tcnt=B,A||this.timerUpdated(B,d)),!A){if(c===I&&E){let{compA:k,compB:_}=this;k&&this.updateCompPin(k,"A",!0),_&&this.updateCompPin(_,"B",!0)}this.ocrUpdateMode==h.Bottom&&E&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC),E&&(this.tovUpdateMode==l.Top||R===this.MAX)&&o.setInterruptFlag(this.OVF)}}if(this.tcntUpdated&&(this.tcnt=this.tcntNext,this.tcntUpdated=!1,(this.tcnt===0&&this.ocrUpdateMode===h.Bottom||this.tcnt===this.TOP&&this.ocrUpdateMode===h.Top)&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC)),this.updateDivider){let{CS:C}=this,{externalClockPin:d}=this.config,c=this.config.dividers[C];this.lastCycle=c?this.cpu.cycles:0,this.updateDivider=!1,this.divider=c,this.config.externalClockPort&&!this.externalClockPort&&(this.externalClockPort=this.cpu.gpioByPort[this.config.externalClockPort]),this.externalClockPort&&(this.externalClockPort.externalClockListeners[d]=null),c?o.addClockEvent(this.count,this.lastCycle+c-o.cycles):this.externalClockPort&&(C===V.FallingEdge||C===V.RisingEdge)&&(this.externalClockPort.externalClockListeners[d]=this.externalClockCallback,this.externalClockRisingEdge=C===V.RisingEdge);return}i&&n&&o.addClockEvent(this.count,this.lastCycle+n-o.cycles)},this.externalClockCallback=i=>{i===this.externalClockRisingEdge&&this.count(!1,!0)},this.updateWGMConfig(),this.cpu.readHooks[s.TCNT]=i=>(this.count(!1),this.config.bits===16&&(this.cpu.data[i+1]=this.tcnt>>8),this.cpu.data[i]=this.tcnt&255),this.cpu.writeHooks[s.TCNT]=i=>{this.tcntNext=this.highByteTemp<<8|i,this.countingUp=!0,this.tcntUpdated=!0,this.cpu.updateClockEvent(this.count,0),this.divider&&this.timerUpdated(this.tcntNext,this.tcntNext)},this.cpu.writeHooks[s.OCRA]=i=>{this.nextOcrA=this.highByteTemp<<8|i,this.ocrUpdateMode===h.Immediate&&(this.ocrA=this.nextOcrA)},this.cpu.writeHooks[s.OCRB]=i=>{this.nextOcrB=this.highByteTemp<<8|i,this.ocrUpdateMode===h.Immediate&&(this.ocrB=this.nextOcrB)},this.hasOCRC&&(this.cpu.writeHooks[s.OCRC]=i=>{this.nextOcrC=this.highByteTemp<<8|i,this.ocrUpdateMode===h.Immediate&&(this.ocrC=this.nextOcrC)}),this.config.bits===16){this.cpu.writeHooks[s.ICR]=n=>{this.icr=this.highByteTemp<<8|n};let i=n=>{this.highByteTemp=n},a=(n,r,o)=>(this.highByteTemp=n&this.ocrMask>>8,e.data[o]=this.highByteTemp,!0);this.cpu.writeHooks[s.TCNT+1]=i,this.cpu.writeHooks[s.OCRA+1]=a,this.cpu.writeHooks[s.OCRB+1]=a,this.hasOCRC&&(this.cpu.writeHooks[s.OCRC+1]=a),this.cpu.writeHooks[s.ICR+1]=i}e.writeHooks[s.TCCRA]=i=>(this.cpu.data[s.TCCRA]=i,this.updateWGMConfig(),!0),e.writeHooks[s.TCCRB]=i=>(s.TCCRC||(this.checkForceCompare(i),i&=~(ot|ct)),this.cpu.data[s.TCCRB]=i,this.updateDivider=!0,this.cpu.clearClockEvent(this.count),this.cpu.addClockEvent(this.count,0),this.updateWGMConfig(),!0),s.TCCRC&&(e.writeHooks[s.TCCRC]=i=>{this.checkForceCompare(i)}),e.writeHooks[s.TIFR]=i=>(this.cpu.data[s.TIFR]=i,this.cpu.clearInterruptByFlag(this.OVF,i),this.cpu.clearInterruptByFlag(this.OCFA,i),this.cpu.clearInterruptByFlag(this.OCFB,i),!0),e.writeHooks[s.TIMSK]=i=>{this.cpu.updateInterruptEnable(this.OVF,i),this.cpu.updateInterruptEnable(this.OCFA,i),this.cpu.updateInterruptEnable(this.OCFB,i)}}reset(){this.divider=0,this.lastCycle=0,this.ocrA=0,this.nextOcrA=0,this.ocrB=0,this.nextOcrB=0,this.ocrC=0,this.nextOcrC=0,this.icr=0,this.tcnt=0,this.tcntNext=0,this.tcntUpdated=!1,this.countingUp=!1,this.updateDivider=!0}get TCCRA(){return this.cpu.data[this.config.TCCRA]}get TCCRB(){return this.cpu.data[this.config.TCCRB]}get TIMSK(){return this.cpu.data[this.config.TIMSK]}get CS(){return this.TCCRB&7}get WGM(){let e=this.config.bits===16?24:8;return(this.TCCRB&e)>>1|this.TCCRA&3}get TOP(){switch(this.topValue){case m:return this.ocrA;case w:return this.icr;default:return this.topValue}}get ocrMask(){switch(this.topValue){case m:case w:return 65535;default:return this.topValue}}get debugTCNT(){return this.tcnt}updateWGMConfig(){let{config:e,WGM:s}=this,i=e.bits===16?Vt:Wt,a=this.cpu.data[e.TCCRA],[n,r,o,g,x]=i[s];this.timerMode=n,this.topValue=r,this.ocrUpdateMode=o,this.tovUpdateMode=g;let C=n===I||n===T||n===v,d=this.compA;this.compA=a>>6&3,this.compA===1&&C&&!(x&U)&&(this.compA=0),!!d!=!!this.compA&&this.updateCompA(this.compA?f.Enable:f.None);let c=this.compB;if(this.compB=a>>4&3,this.compB===1&&C&&(this.compB=0),!!c!=!!this.compB&&this.updateCompB(this.compB?f.Enable:f.None),this.hasOCRC){let R=this.compC;this.compC=a>>2&3,this.compC===1&&C&&(this.compC=0),!!R!=!!this.compC&&this.updateCompC(this.compC?f.Enable:f.None)}}phasePwmCount(e,s){let{ocrA:i,ocrB:a,ocrC:n,hasOCRC:r,TOP:o,MAX:g,tcntUpdated:x}=this;for(!e&&!o&&(s=0,this.ocrUpdateMode===h.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC));s>0;)this.countingUp?(e++,e===o&&!x&&(this.countingUp=!1,this.ocrUpdateMode===h.Top&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))):(e--,!e&&!x&&(this.countingUp=!0,this.cpu.setInterruptFlag(this.OVF),this.ocrUpdateMode===h.Bottom&&(this.ocrA=this.nextOcrA,this.ocrB=this.nextOcrB,this.ocrC=this.nextOcrC))),x||(e===i&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),e===a&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),r&&e===n&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))),s--;return e&g}timerUpdated(e,s){let{ocrA:i,ocrB:a,ocrC:n,hasOCRC:r}=this,o=s>e;((s<i||o)&&e>=i||s<i&&o)&&(this.cpu.setInterruptFlag(this.OCFA),this.compA&&this.updateCompPin(this.compA,"A")),((s<a||o)&&e>=a||s<a&&o)&&(this.cpu.setInterruptFlag(this.OCFB),this.compB&&this.updateCompPin(this.compB,"B")),r&&((s<n||o)&&e>=n||s<n&&o)&&(this.cpu.setInterruptFlag(this.OCFC),this.compC&&this.updateCompPin(this.compC,"C"))}checkForceCompare(e){this.timerMode==y.FastPWM||this.timerMode==y.PWMPhaseCorrect||this.timerMode==y.PWMPhaseFrequencyCorrect||(e&ot&&this.updateCompPin(this.compA,"A"),e&ct&&this.updateCompPin(this.compB,"B"),this.config.compPortC&&e&Ht&&this.updateCompPin(this.compC,"C"))}updateCompPin(e,s,i=!1){let a=f.None,n=e===3,r=this.countingUp===n;switch(this.timerMode){case Y:case K:a=vt(e);break;case I:e===1?a=i?f.None:f.Toggle:a=n!==i?f.Set:f.Clear;break;case T:case v:e===1?a=f.Toggle:a=r?f.Set:f.Clear;break}a!==f.None&&(s==="A"?this.updateCompA(a):s==="B"?this.updateCompB(a):this.updateCompC(a))}updateCompA(e){let{compPortA:s,compPinA:i}=this.config,a=this.cpu.gpioByPort[s];a?.timerOverridePin(i,e)}updateCompB(e){let{compPortB:s,compPinB:i}=this.config,a=this.cpu.gpioByPort[s];a?.timerOverridePin(i,e)}updateCompC(e){let{compPortC:s,compPinC:i}=this.config,a=this.cpu.gpioByPort[s];a?.timerOverridePin(i,e)}};var tt={rxCompleteInterrupt:36,dataRegisterEmptyInterrupt:38,txCompleteInterrupt:40,UCSRA:192,UCSRB:193,UCSRC:194,UBRRL:196,UBRRH:197,UDR:198},Nt=128,Kt=64,ft=32;var $=2,Lt=1,lt=$,Xt=128,qt=64,zt=32,L=16,X=8,Ft=4;var Ct=Ft|L|X;var Gt=32,jt=16,Zt=8,dt=4,xt=2;var Jt={5:31,6:63,7:127,8:255,9:255},N=class{constructor(e,s,i){this.cpu=e,this.config=s,this.freqHz=i,this.onByteTransmit=null,this.onLineTransmit=null,this.onRxComplete=null,this.onConfigurationChange=null,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer="",this.RXC={address:this.config.rxCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:Nt,enableRegister:this.config.UCSRB,enableMask:Xt,constant:!0},this.UDRE={address:this.config.dataRegisterEmptyInterrupt,flagRegister:this.config.UCSRA,flagMask:ft,enableRegister:this.config.UCSRB,enableMask:zt},this.TXC={address:this.config.txCompleteInterrupt,flagRegister:this.config.UCSRA,flagMask:Kt,enableRegister:this.config.UCSRB,enableMask:qt},this.reset(),this.cpu.writeHooks[s.UCSRA]=(a,n)=>{var r;return e.data[s.UCSRA]=a&(Lt|$),e.clearInterruptByFlag(this.TXC,a),(a&lt)!==(n&lt)&&((r=this.onConfigurationChange)===null||r===void 0||r.call(this)),!0},this.cpu.writeHooks[s.UCSRB]=(a,n)=>{var r;return e.updateInterruptEnable(this.RXC,a),e.updateInterruptEnable(this.UDRE,a),e.updateInterruptEnable(this.TXC,a),a&L&&n&L&&e.clearInterrupt(this.RXC),a&X&&!(n&X)&&e.setInterruptFlag(this.UDRE),e.data[s.UCSRB]=a,(a&Ct)!==(n&Ct)&&((r=this.onConfigurationChange)===null||r===void 0||r.call(this)),!0},this.cpu.writeHooks[s.UCSRC]=a=>{var n;return e.data[s.UCSRC]=a,(n=this.onConfigurationChange)===null||n===void 0||n.call(this),!0},this.cpu.readHooks[s.UDR]=()=>{var a;let n=(a=Jt[this.bitsPerChar])!==null&&a!==void 0?a:255,r=this.rxByte&n;return this.rxByte=0,this.cpu.clearInterrupt(this.RXC),r},this.cpu.writeHooks[s.UDR]=a=>{if(this.onByteTransmit&&this.onByteTransmit(a),this.onLineTransmit){let n=String.fromCharCode(a);n===\`
\`?(this.onLineTransmit(this.lineBuffer),this.lineBuffer=""):this.lineBuffer+=n}this.cpu.addClockEvent(()=>{e.setInterruptFlag(this.UDRE),e.setInterruptFlag(this.TXC)},this.cyclesPerChar),this.cpu.clearInterrupt(this.TXC),this.cpu.clearInterrupt(this.UDRE)},this.cpu.writeHooks[s.UBRRH]=a=>{var n;return this.cpu.data[s.UBRRH]=a,(n=this.onConfigurationChange)===null||n===void 0||n.call(this),!0},this.cpu.writeHooks[s.UBRRL]=a=>{var n;return this.cpu.data[s.UBRRL]=a,(n=this.onConfigurationChange)===null||n===void 0||n.call(this),!0}}reset(){this.cpu.data[this.config.UCSRA]=ft,this.cpu.data[this.config.UCSRB]=0,this.cpu.data[this.config.UCSRC]=dt|xt,this.rxBusyValue=!1,this.rxByte=0,this.lineBuffer=""}get rxBusy(){return this.rxBusyValue}writeByte(e,s=!1){var i;let{cpu:a}=this;if(this.rxBusyValue||!this.rxEnable)return!1;if(s)this.rxByte=e,a.setInterruptFlag(this.RXC),(i=this.onRxComplete)===null||i===void 0||i.call(this);else return this.rxBusyValue=!0,a.addClockEvent(()=>{this.rxBusyValue=!1,this.writeByte(e,!0)},this.cyclesPerChar),!0}get cyclesPerChar(){let e=1+this.bitsPerChar+this.stopBits+(this.parityEnabled?1:0);return(this.UBRR+1)*this.multiplier*e}get UBRR(){let{UBRRH:e,UBRRL:s}=this.config;return this.cpu.data[e]<<8|this.cpu.data[s]}get multiplier(){return this.cpu.data[this.config.UCSRA]&$?8:16}get rxEnable(){return!!(this.cpu.data[this.config.UCSRB]&L)}get txEnable(){return!!(this.cpu.data[this.config.UCSRB]&X)}get baudRate(){return Math.floor(this.freqHz/(this.multiplier*(1+this.UBRR)))}get bitsPerChar(){switch((this.cpu.data[this.config.UCSRC]&(dt|xt))>>1|this.cpu.data[this.config.UCSRB]&Ft){case 0:return 5;case 1:return 6;case 2:return 7;case 3:return 8;default:case 7:return 9}}get stopBits(){return this.cpu.data[this.config.UCSRC]&Zt?2:1}get parityEnabled(){return!!(this.cpu.data[this.config.UCSRC]&Gt)}get parityOdd(){return!!(this.cpu.data[this.config.UCSRC]&jt)}};var gt=\`:100000000C945D000C9485000C9485000C94850084\\r
:100010000C9485000C9485000C9485000C9485004C\\r
:100020000C9485000C9485000C9485000C9485003C\\r
:100030000C9485000C9485000C9485000C9485002C\\r
:100040000C94A4020C9485000C9414030C94EE02FE\\r
:100050000C9485000C9485000C9485000C9485000C\\r
:100060000C9485000C94850000000008000201003B\\r
:100070000003040700000000000000000000000072\\r
:10008000250028002B0000000000240027002A0083\\r
:10009000040404040404040402020202020203032E\\r
:1000A0000303030301020408102040800102040836\\r
:1000B0001020010204081020810411241FBECFEF7C\\r
:1000C000D8E0DEBFCDBF11E0A0E0B1E0E2E2FAE0AF\\r
:1000D00002C005900D92A234B107D9F721E0A2E445\\r
:1000E000B1E001C01D92A83EB207E1F710E0CDE5F6\\r
:1000F000D0E004C02197FE010E940905CC35D1074C\\r
:10010000C9F70E9446030C940F050C94000090E080\\r
:10011000FC01EC55FF4F249180579F4FFC018491C7\\r
:10012000882399F090E0880F991FFC01EA57FF4F50\\r
:10013000A591B491FC01E458FF4F859194918FB73C\\r
:10014000F894EC91E22BEC938FBF089590E0FC01C2\\r
:10015000E859FF4F2491FC01EC55FF4F3491FC010D\\r
:10016000E057FF4FE491EE23C9F0222339F023300A\\r
:1001700001F1A8F4213019F1223029F1F0E0EE0F5D\\r
:10018000FF1FE458FF4FA591B4918FB7F894EC91FD\\r
:10019000611126C030953E233C938FBF08952730D0\\r
:1001A000A9F02830C9F0243049F7809180008F7D74\\r
:1001B00003C0809180008F7780938000DFCF84B56B\\r
:1001C0008F7784BDDBCF84B58F7DFBCF8091B0006E\\r
:1001D0008F778093B000D2CF8091B0008F7DF9CF20\\r
:1001E0003E2BDACF3FB7F8948091470190914801B8\\r
:1001F000A0914901B0914A0126B5A89B05C02F3FA7\\r
:1002000019F00196A11DB11D3FBFBA2FA92F982F3C\\r
:100210008827BC01CD01620F711D811D911D42E037\\r
:10022000660F771F881F991F4A95D1F70895AF92DF\\r
:10023000BF92CF92DF92EF92FF920F931F93CF93D3\\r
:10024000DF936C017B018B01040F151FEB015E0135\\r
:10025000AE18BF08C017D10759F06991D601ED91CA\\r
:10026000FC910190F081E02DC6010995892B79F769\\r
:10027000C501DF91CF911F910F91FF90EF90DF901B\\r
:10028000CF90BF90AF900895FC01538D448D252FE2\\r
:1002900030E0842F90E0821B930B541710F0CF9620\\r
:1002A000089501970895FC01918D828D981761F052\\r
:1002B000A28DAE0FBF2FB11D5D968C91928D9F5F69\\r
:1002C0009F73928F90E008958FEF9FEF0895FC0148\\r
:1002D000918D828D981731F0828DE80FF11D858DFB\\r
:1002E00090E008958FEF9FEF0895FC01918D228D8E\\r
:1002F000892F90E0805C9F4F821B91098F73992713\\r
:1003000008958BE491E00E94750121E0892B09F4A6\\r
:1003100020E0822F089580E090E0892B29F00E9450\\r
:10032000810181110C9400000895FC01A48DA80F97\\r
:10033000B92FB11DA35ABF4F2C91848D90E0019627\\r
:100340008F739927848FA689B7892C93A089B18947\\r
:100350008C91837080648C93938D848D981306C0E8\\r
:100360000288F389E02D80818F7D80830895EF924C\\r
:10037000FF920F931F93CF93DF93EC0181E0888F5F\\r
:100380009B8D8C8D98131AC0E889F989808185FF2F\\r
:1003900015C09FB7F894EE89FF896083E889F989D1\\r
:1003A00080818370806480839FBF81E090E0DF91D3\\r
:1003B000CF911F910F91FF90EF900895F62E0B8D26\\r
:1003C00010E00F5F1F4F0F731127E02E8C8D8E11E1\\r
:1003D0000CC00FB607FCFACFE889F989808185FF48\\r
:1003E000F5CFCE010E949501F1CFEB8DEC0FFD2FE3\\r
:1003F000F11DE35AFF4FF0829FB7F8940B8FEA8903\\r
:10040000FB8980818062CFCFCF93DF93EC01888D11\\r
:100410008823B9F0AA89BB89E889F9898C9185FD7F\\r
:1004200003C0808186FD0DC00FB607FCF7CF8C910D\\r
:1004300085FFF2CF808185FFEDCFCE010E9495012F\\r
:10044000E9CFDF91CF910895FC0101900020E9F7F9\\r
:100450003197AF01481B590BBC018BE491E00C9420\\r
:1004600017018F929F92AF92BF920F931F93CF93DA\\r
:10047000DF93CDB7DEB7A1970FB6F894DEBF0FBEFE\\r
:10048000CDBF19A2423008F44AE08E010F5D1F4F24\\r
:10049000842E912CB12CA12CA50194010E94D8048A\\r
:1004A000E62FB901CA01EA30F4F4E05DD801EE9319\\r
:1004B0008D01232B242B252B79F790E080E01097DA\\r
:1004C00019F0CD010E942402A1960FB6F894DEBF68\\r
:1004D0000FBECDBFDF91CF911F910F91BF90AF9015\\r
:1004E0009F908F900895E95CE1CFCF92DF92EF92D9\\r
:1004F000FF92CF93DF936B017C016DE28BE491E07F\\r
:100500000E94B701EC0166277727CB016C197D09A2\\r
:100510008E099F094AE00E9431028C0F9D1FDF91D6\\r
:10052000CF91FF90EF90DF90CF900895CF93DF931E\\r
:100530000E942402EC0182E191E00E9424028C0FCF\\r
:100540009D1FDF91CF9108951F920F920FB60F92CA\\r
:1005500011242F933F938F939F93AF93BF938091D9\\r
:10056000430190914401A0914501B0914601309121\\r
:10057000420123E0230F2D3758F50196A11DB11D2F\\r
:10058000209342018093430190934401A09345013D\\r
:10059000B09346018091470190914801A091490193\\r
:1005A000B0914A010196A11DB11D8093470190931E\\r
:1005B0004801A0934901B0934A01BF91AF919F9127\\r
:1005C0008F913F912F910F900FBE0F901F90189514\\r
:1005D00026E8230F0296A11DB11DD2CF1F920F92C4\\r
:1005E0000FB60F9211242F933F934F935F936F9306\\r
:1005F0007F938F939F93AF93BF93EF93FF938BE47E\\r
:1006000091E00E949501FF91EF91BF91AF919F9171\\r
:100610008F917F916F915F914F913F912F910F90AB\\r
:100620000FBE0F901F9018951F920F920FB60F924A\\r
:1006300011242F938F939F93EF93FF93E0915B018E\\r
:10064000F0915C018081E0916101F091620182FD95\\r
:100650001BC09081809164018F5F8F732091650131\\r
:10066000821741F0E0916401F0E0E55BFE4F958F69\\r
:1006700080936401FF91EF919F918F912F910F9043\\r
:100680000FBE0F901F9018958081F4CFCF93DF930A\\r
:1006900000D000D0CDB7DEB7789484B5826084BD39\\r
:1006A00084B5816084BD85B5826085BD85B5816076\\r
:1006B00085BD80916E00816080936E0010928100F4\\r
:1006C00080918100826080938100809181008160AF\\r
:1006D0008093810080918000816080938000809170\\r
:1006E000B10084608093B1008091B00081608093FC\\r
:1006F000B00080917A00846080937A0080917A00C3\\r
:10070000826080937A0080917A00816080937A0081\\r
:1007100080917A00806880937A001092C10088E00E\\r
:100720000E94870089E00E948700E0915B01F091C0\\r
:100730005C0182E08083E0915701F09158011082C2\\r
:10074000E0915901F0915A018FEC8083109263017E\\r
:10075000E0915F01F091600186E08083E0915D01AE\\r
:10076000F0915E01808180618083E0915D01F09174\\r
:100770005E01808188608083E0915D01F0915E017F\\r
:10078000808180688083E0915D01F0915E018081CD\\r
:100790008F7D808310E410937C0080917A008064C8\\r
:1007A00080937A0080917A0086FDFCCFC09078001B\\r
:1007B000D09079000D2C000CEE08FF08A7019601DF\\r
:1007C0002255334041095109A4E6B0E00E94CD040E\\r
:1007D00028EA3DEF4FEF5FEF0E94AE0429013A0196\\r
:1007E0005A01490125E642165104610471042CF0B6\\r
:1007F00094E6892E912CA12CB12CB7FE03C0812C3C\\r
:10080000912C5401D501C4018397A109B1098983B1\\r
:100810009A83AB83BC8361E04F97A105B10508F4CF\\r
:1008200060E088E00E94A60061E089819A81AB8146\\r
:10083000BC814F97A105B10508F060E089E00E94F6\\r
:10084000A60085E191E00E942402F7FE48C0C7019E\\r
:10085000B6010E94750289E191E00E9424024AE0FB\\r
:10086000C501B4010E94310293E2491651046104AA\\r
:100870007104DCF582E291E00E9496020E94F2008F\\r
:100880004B015C018AEFC82ED12CE12CF12C0E9487\\r
:10089000F200681979098A099B09683E734081054D\\r
:1008A0009105A8F3B1E0CB1AD108E108F10828EED0\\r
:1008B000820E23E0921EA11CB11CC114D104E104DC\\r
:1008C000F10429F780E090E0892B09F464CF0E94BD\\r
:1008D0008101882309F45FCF0E9400005CCF4AE0C9\\r
:1008E000C701B6010E943102B6CF8CE291E0A2E4CA\\r
:1008F0004A165104610471040CF0BECF86E391E006\\r
:10090000BBCFEBE4F1E01382128288EE93E0A0E02B\\r
:10091000B0E084839583A683B78384E091E09183DC\\r
:10092000808385EC90E09587848784EC90E09787BE\\r
:10093000868780EC90E0918B808B81EC90E0938BAC\\r
:10094000828B82EC90E0958B848B86EC90E0978B89\\r
:10095000868B118E128E138E148E0895052E97FBA2\\r
:100960001EF400940E94C50457FD07D00E94D804CD\\r
:1009700007FC03D04EF40C94C50450954095309577\\r
:1009800021953F4F4F4F5F4F0895909580957095FB\\r
:1009900061957F4F8F4F9F4F08950E94FA04A59F46\\r
:1009A000900DB49F900DA49F800D911D112408956A\\r
:1009B000A1E21A2EAA1BBB1BFD010DC0AA1FBB1F63\\r
:1009C000EE1FFF1FA217B307E407F50720F0A21BD5\\r
:1009D000B30BE40BF50B661F771F881F991F1A9442\\r
:1009E00069F760957095809590959B01AC01BD016C\\r
:1009F000CF010895A29FB001B39FC001A39F700DC6\\r
:100A0000811D1124911DB29F700D811D1124911D16\\r
:100A10000895EE0FFF1F0590F491E02D0994F894CE\\r
:020A2000FFCF06\\r
:100A220000000000B70117014401040275015301DF\\r
:100A320067010D0A0041303D00202053636F72654B\\r
:100A42003D002020546F6F20647279002020546F83\\r
:100A52006F2077657400202042616C616E6365646B\\r
:020A6200000092\\r
:00000001FF\\r
\`;function Yt(t){let e=new Uint8Array(32768);for(let s of t.trim().split(/\\r?\\n/)){let i=s.slice(1).match(/../g).map(a=>parseInt(a,16));if(i.reduce((a,n)=>a+n,0)%256)throw Error("Bad hex checksum");i[3]||e.set(i.slice(4,-1),256*i[1]+i[2])}return new Uint16Array(e.buffer)}function Et(){let t=gt;(()=>{let s,i,a,n="",r=-1;onmessage=({data:{raw:o,id:g}})=>{if(s||(s=new b(Yt(t)),new W(s,p),new H(s,Q),a=new O(s,j),i=new N(s,tt,16e6),i.onLineTransmit=x=>n=x.trim()),a.channelValues[0]=5*o/1024,r!==o){n="";let x=s.cycles+1e7;for(;!n&&s.cycles<x;)z(s),s.tick();r=o}postMessage({id:g,line:n,pins:s.data[p.PORT]&3,raw:o})}})()}Et();})();
`;var rt=n=>document.getElementById(n),Fx={table:"M3 4h18v16H3zM3 9h18M3 14h18M10 9v11",moon:"M21 14A9 9 0 0 1 10 3a9.1 9.1 0 1 0 11 11Z",scope:"M3 10V5q0-2 2-2h5m4 0h5q2 0 2 2v5m0 4v5q0 2-2 2h-5M3 14v5q0 2 2 2h5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 8l-2.7 5.3L8 16l2.7-5.3z",beacon:"M7 21 9 9h6l2 12M5 21h14M7 9h10M9 9V5h6v4M8 5l4-3 4 3M3 5l2 1M21 5l-2 1M9 13h6M8 17h8",leaf:"M12 21v-7C12 6 17 4 22 4q0 10-10 10M12 18Q2 18 2 8q10 0 10 10",quiet:"M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5",sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",full:"M3 9V3h6m6 0h6v6M9 21H3v-6m12 6h6v-6",book:"M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15",plus:"M5 12h14M12 5v14",minus:"M5 12h14",home:"M4 11V5h6M4 11a8.4 8.4 0 1 1 1 7",reset:"M4 11V5h6M4 11a8.4 8.4 0 1 1 1 7",code:"M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",wrench:"M4 20l8-9a6 6 0 0 1 7-8l-4 4 2 2 4-4a6 6 0 0 1-7 8l-9 9z",star:"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",close:"M6 6l12 12M6 18 18 6",play:"M7 4v16l13-8z",pause:"M8 5v14M16 5v14",drop:"M12 2C9 6 5 11 5 15a7 7 0 1 0 14 0C19 11 15 6 12 2Z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",wave:"M2 7q2-3 5 0t5 0 5 0 5 0M2 13q2-3 5 0t5 0 5 0 5 0M2 19q2-3 5 0t5 0 5 0 5 0",storm:"M6 15C0 15 1 6 7 7c1-7 11-7 11 0 6-1 6 8 0 8m-6-5-3 7h5l-3 5",zoom:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6M7 10h6M10 7v6",remove:"M6 7l1 14h10l1-14M4 6h16M9 5V3h6v2",arrow:"M4 12h16m-6-6 6 6-6 6",pointer:"M5 3l4 17 3-7 8-4Z",chip:"M5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"};function Le(n){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==="pause"?"4":"2")+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+Fx[n]+'"/></svg>'}document.querySelectorAll("[data-icon]").forEach(n=>n.insertAdjacentHTML("afterbegin",Le(n.dataset.icon)));var eh=new ra;eh.reset();var Te=eh,me=null,Kc,Ai=[],hl="Damp",cl=null,Wd=["Dry","Damp","Wet"],Xd=new Worker(URL.createObjectURL(new Blob([Gd],{type:"application/javascript"}))),Px=[Array(4).fill(!0),Array(12).fill(!0)],qt=location.hash.split("/")[0]==="#soil",Kr=!1,wi,Cn,De=!matchMedia("(prefers-reduced-motion: reduce)").matches,Pe=50,Jr="",Qr=0,Dx=0,ol=0,nh=0,Zc=0,Tn="",Jc,qd=!1,Kt={soil:qt,sample:1,night:!0,mission:-1,score:50,red:!1,green:!1,lamp:!1,weather:0},Yd=["Calm sea","Big waves","Storm"],ih=["One long flash","Two short flashes","Three short flashes"],zs=()=>Px[+qt],Qc=rt("world");try{Cn=Hd(Qc)}catch(n){console.warn(n),rt("backup").hidden=!1,rt("camera").hidden=!0,Qc.hidden=!0}var un=rt("modal");function Hs(n){document.body.classList.toggle("sheet",n),rt("see").setAttribute("aria-expanded",n),n&&rt("hidepanel").focus()}rt("hidepanel").onclick=rt("curtain").onclick=()=>Hs(!1);rt("see").onclick=rt("signalHUD").onclick=()=>Hs(!0);rt("wire").onclick=()=>rt("build").click();rt("sketch").onclick=()=>rt("code").click();rt("ask").onclick=()=>rt("quiz").click();rt("learn").onclick=()=>{me&&si(),ke&&oh(),jr.clear(),kh({soil:qt,pop:kn,modal:un,icon:Le,beep:Ke,jump:ul,changeWater:Vs,isWired:()=>zs().every(Boolean)})};window.addEventListener("labprogress",n=>{Kt.mission=n.detail.step,Cn?.resize()});window.addEventListener("keydown",n=>{n.key==="Escape"&&Hs(!1)});document.fullscreenEnabled||(rt("full").hidden=!0);var ks=null;function sh(){ks&&window.speechSynthesis&&window.speechSynthesis.cancel(),ks=null}function Ux(n,t){if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){n.hidden=!0;return}n.onclick=()=>{let e=ks;if(sh(),e){n.innerHTML=Le("sound")+"Listen";return}let i=new SpeechSynthesisUtterance(t());i.lang="en-IN",i.rate=.88,i.onend=i.onerror=s=>{ks===i&&(n.innerHTML=Le("sound")+"Listen",s.error&&s.error!=="canceled"&&ii("Voice unavailable on this device."),ks=null)},ks=i,n.innerHTML=Le("quiet")+"Stop",window.speechSynthesis.speak(i)}}function kn(n,t,e=""){sh(),Hs(!1),un.className=e,rt("modtitle").textContent=n,rt("contents").innerHTML=t,un.open||un.showModal(),un.scrollTop=0,(e==="lesson"||e==="explain"||n.startsWith("Quick quiz"))&&(rt("contents").insertAdjacentHTML("beforeend",'<button class="listen" id="speak">'+Le("sound")+"Listen</button>"),Ux(rt("speak"),()=>[n,...Array.from(rt("contents").querySelectorAll("p,h3,.options button"),i=>i.innerText)].join(". ")))}function ii(n){rt("toast").textContent=n,rt("toast").classList.add("show"),clearTimeout(Jc),Jc=setTimeout(()=>rt("toast").classList.remove("show"),2700)}function Ke(n=600){if(!Kr)return;wi??(wi=new AudioContext),wi.resume();let t=wi.createOscillator(),e=wi.createGain();t.type="sine",t.frequency.value=n,e.gain.value=.06,e.gain.exponentialRampToValueAtTime(1e-4,wi.currentTime+.22),t.connect(e),e.connect(wi.destination),t.start(),t.stop(wi.currentTime+.24)}rt("sound").onclick=()=>{Kr=!Kr,rt("sound").innerHTML=Le(Kr?"sound":"quiet"),rt("sound").setAttribute("aria-label",Kr?"Turn sound off":"Turn sound on"),Ke()};rt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ii("Use the browser\u2019s full-screen control.")}};rt("near").onclick=()=>Cn?.zoom(1.15);rt("far").onclick=()=>Cn?.zoom(.87);rt("home").onclick=()=>Cn?.reset();rt("sea").onclick=()=>{qt&&(location.hash="beacon")};rt("land").onclick=()=>{qt||(location.hash="soil")};rt("help").onclick=()=>kn("For teachers",'<p>Use the 3D world to predict an outcome. Open Build circuit to wire the parts, then try the quiz together.</p><p>These are invented classroom weather signals. Real lighthouse patterns help sailors identify a location.</p><p>On a real kit, unplug USB before rewiring and calibrate the probe using your own dry and wet samples.</p><div class="resources"><a href="teacher.html">80-minute teaching scripts</a><a download href="Teacher.pdf">Printable guide</a>'+["Beacon","Soil"].map((n,t)=>"<b>"+(t?"Soil sensor":"Lighthouse")+'</b><a download href="'+n+'.pdf">Worksheet</a><a download href="'+n+'.pptx">PowerPoint with notes</a>').join("")+"</div>");rt("close").onclick=()=>un.close();un.onclose=()=>{if(!un.open){if(location.hash.includes("/"))try{history.replaceState(null,"",location.hash.split("/")[0])}catch{}sh(),rt("contents").innerHTML="",qd=!1,Tn="",Xe()}};function si(){me&&(clearTimeout(Kc),me=null,Te=eh,rt("endPreview").hidden=!0,document.body.classList.remove("previewing"),ke?(Te.reset(0,Ce),De=!0,Tn="",Xe()):(Te.reset(),Ai=[],cl=null,lh()))}rt("endPreview").onclick=si;function Bx(n,t){let e=_h(n,t);return e.ok&&(document.querySelector(".lesson-end")?.click(),me={...e,name:n},rt("endPreview").hidden=!1,document.body.classList.add("previewing"),qt?(Ai=[],cl=null,Gs(!0)):(Te=new ia(e.groups),De=!0,ke||(rt("seek").max=Te.length-1,document.querySelectorAll(".seq small").forEach((i,s)=>i.textContent=e.groups[s].length+" flash"+(e.groups[s].length===1?"":"es")))),Tn="",Xe()),e}var al;async function $d(){let n=qt?"Soil":ke?"Signal":"Beacon";if(!window.CircuitEditor){al||(al=new Promise((t,e)=>{let i=document.createElement("script");i.src="editor.js?v=7",i.onload=t,i.onerror=e,document.head.append(i)}));try{await al}catch{al=null,ii("Editor unavailable. Check your connection and tap Code again.");return}if(n!==(qt?"Soil":ke?"Signal":"Beacon"))return}window.CircuitEditor.openEditor({name:n,source:ke?Lh(Ce):Nh[+qt],pop:kn,icon:Le,run:t=>Bx(n,t),stop:si,active:me?.name===n})}rt("code").onclick=$d;rt("wiring").onclick=rt("wirelist").onclick=()=>gh({soil:qt,pop:kn,icon:Le,assemble:rh});function Zd(){let n=zs();rt("diagram").innerHTML=circuit(qt,n.every(Boolean)?99:n.map(Boolean))+'<span class="lens">'+Le("zoom")+"</span>",rt("build").innerHTML=Le("wrench")+(n.every(Boolean)?"Build circuit":"Fix circuit"),Tn=""}function rh(n){kn(n?"Wire your circuit":"Explore the circuit","","bench"),mh({soil:qt,links:zs(),icons:Le,build:n,change(){Zd(),qt||(Te.reset(0,ke?Ce:null),De=!0),Gs(),Xe()},close:()=>un.close(),beep:Ke})}rt("build").onclick=()=>rh(zs().every(Boolean));rt("diagram").onclick=()=>rh(!1);rt("explain").onclick=()=>{kn("How it works",(qt?[["The fork feels the soil","Water and dissolved salts help electricity pass between the two metal prongs. The sensor sends a voltage to A0."],["The Uno reads a number","In our model, dry soil reads 850 and wet soil reads 250. A reading of 550 sits halfway. That gives a score of 50."],["Check both ends","Green means 35 through 65. Red means too dry or too wet. Always check the score before watering."]]:[["Follow the yellow wire","Pin 13 sends current through a resistor and the LED, then back to GND. The resistor protects the light."],["Count the flashes","The Uno keeps the LED on for 1.2 seconds for a long flash or 0.4 seconds for a short one. Two seconds of darkness separate the groups."],["Help Dot find home","In our game, one long flash means calm, two quick ones mean waves and three mean storm. Real sailors match lighthouse patterns to locations on a chart. They check weather reports for storms."]]).map(([t,e],i)=>"<h3>"+(i+1)+". "+t+"</h3><p>"+e+"</p>").join(""),"explain")};rt("explain").onkeydown=n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),rt("explain").click())};function jc(n){qt&&(Kt.sample=n,hl=Wd[n],nh=0,Pe=[15,50,85][n],rt("water").value=Pe,Gs(),Ke(430+n*100),Tn="",Xe())}function Kd(){if(!zs().every(Boolean)||!qt)return;let n=qs(Pe,me);n.raw!==cl&&(cl=n.raw,Ai.unshift({...n,sample:hl}),Ai.length=Math.min(8,Ai.length))}var th=!1,ll=!1;function Gs(n=!1){if(qt){if(me){let t=()=>{let e=qs(Pe,me);Qr=e.pins,Jr=e.line,Kd(),Tn="",Xe()};clearTimeout(Kc),n?t():(Qr=0,Jr="Sampling A0\u2026",Kc=setTimeout(t,me.period));return}if(th){ll=!0;return}th=!0,Xd.postMessage({raw:850-Pe*6,id:++Dx})}}Xd.onmessage=({data:n})=>{if(th=!1,me||!qt){ll=!1;return}if(ll){ll=!1,Gs();return}Qr=n.pins,Jr=n.line,Kd(),Tn="",Xe()};function Vs(n){let t=Math.min(100,Math.max(0,+n));t>Pe&&(nh=ol+.93),hl="My test",Pe=t,rt("water").value=t,Gs(),Xe()}var ke=!1,Ce=[400,1200,400],ah=!1,jr=Mh({world:Cn,icon:Le,pop:kn,changeWater:Vs,beep:Ke,state:Kt,setNight:n=>{Kt.night=n,Cn?.resize()},signal:n=>{me&&si(),ke&&oh(),ul(n)},toast:ii});function oh(){me&&si(),ke=!1,Kt.night=ah,Te.reset(),De=!0,lh()}function Lx(){me&&si(),document.querySelector(".lesson-end")?.click(),jr.clear(),ah=Kt.night,ke=!0,Kt.night=!0,jr.setup(),De=!0,rt("sub").textContent="Tap a mark to change its length.";let n=rt("dock");n.innerHTML='<div class="topline"><b>My signal</b><button id="saveTune">Get code</button><button id="doneTune">Done</button></div><div class="notes"></div><div class="composer"><button id="toggle" class="primary"></button><button id="short">+ Short</button><button id="long">+ Long</button><button id="erase" aria-label="Remove last flash">'+Le("reset")+"</button></div>";function t(){me&&si(),document.querySelector(".notes").innerHTML=Array.from({length:6},(e,i)=>'<button aria-label="'+(Ce[i]?(Ce[i]===400?"Short":"Long")+" flash, tap to switch":"Add short flash")+'" class="'+(Ce[i]?Ce[i]===400?"dot":"dash":"blank")+'"></button>').join(""),document.querySelectorAll(".notes button").forEach((e,i)=>e.onclick=()=>{i<Ce.length?Ce[i]=Ce[i]===400?1200:400:Ce.push(400),t()}),rt("short").disabled=rt("long").disabled=Ce.length===6,rt("erase").disabled=Ce.length===1,Te.reset(0,Ce),Tn="",De=!0,Xe()}rt("toggle").onclick=()=>{De=!De,Xe()},rt("short").onclick=()=>{Ce.length<6&&Ce.push(400),t()},rt("long").onclick=()=>{Ce.length<6&&Ce.push(1200),t()},rt("erase").onclick=()=>{Ce.length>1&&Ce.pop(),t()},rt("doneTune").onclick=oh,rt("saveTune").onclick=()=>rt("code").click(),t()}function ul(n){Te.reset((Te.offsets||[0,3200,6400])[n]),De=!0,Tn="",Xe()}Qc.addEventListener("tapworld",({detail:n})=>{if(n==="probe"){jc((Kt.sample+1)%3);return}if(n==="can"){if(Pe===100){ii("Already soaked! Try Dry out.");return}Vs(Pe+10),Ke(520),ii("Water added! Watch the moisture score.")}if(n==="plant"&&(ii("The fork senses moisture. A0 reads its voltage."),Ke(460)),ke){Te.reset(0,Ce),De=!0,Xe();return}n==="tower"&&(ul((Te.group+1)%3),ii("New signal! Count the flashes.")),n==="boat"&&(Ke(230),setTimeout(()=>Ke(310),170),ii(me?"Dot is watching your new pattern!":"The captain is watching for "+ih[Te.group].toLowerCase()+"!"))});function lh(){ke&&(ke=!1,Kt.night=ah,Te.reset()),qt=location.hash.split("/")[0]==="#soil",Kt.soil=qt,jr.setup(),clearTimeout(Jc),rt("toast").classList.remove("show"),document.body.classList.toggle("soil",qt),rt("sea").setAttribute("aria-pressed",!qt),rt("land").setAttribute("aria-pressed",qt),rt("title").textContent=qt?"Sprout Garden":"Lighthouse Bay",rt("sub").textContent=qt?"Pick a soil sample. Watch the probe.":"Tap the tower to change the signal",rt("dock").innerHTML=qt?yh(Le):'<div class="topline"><b>Signals</b><button id="make">Create</button><span id="timing"></span></div><div class="sequences"><button id="toggle" class="primary"></button>'+Yd.map((n,t)=>'<button class="seq" data-i="'+t+'">'+Le(["sun","wave","storm"][t])+"<span>"+n+"<small>"+ih[t]+"</small></span></button>").join("")+'</div><input id="seek" type="range" min="0" max="10399" value="0" aria-label="Signal time in milliseconds">',qt?(rt("water").value=Pe,document.querySelectorAll("[data-cup]").forEach(n=>n.onclick=()=>jc(+n.dataset.cup)),rt("record").onclick=()=>vh(kn,Ai,me,()=>jc((Kt.sample+1)%3)),rt("water").oninput=n=>Vs(n.target.value),rt("dry").onclick=()=>{Vs(Pe-10),Ke(360)},rt("wet").onclick=()=>{Vs(Pe+10),Ke(660)},Gs()):(rt("toggle").onclick=()=>{De=!De,Xe()},rt("make").onclick=Lx,rt("seek").oninput=n=>{De=!1,Te.reset(+n.target.value),Xe()},document.querySelectorAll(".seq").forEach(n=>n.onclick=()=>ul(+n.dataset.i))),rt("meter").innerHTML='<div id="led"></div><div id="readout"></div>',Zd(),Xe(),Cn?.resize()}function Xe(){let n=zs(),t=n.slice(8).every(Boolean),e=n.every(Boolean),i=Te.pin,s=qs(Pe,qt?me:null),{low:r,high:a,score:o,label:l}=s;Kt.lamp=!qt&&e&&i,Kt.score=o,Kt.position=Pe,Kt.low=r,Kt.upper=a,Kt.weather=qt||ke?0:Te.group,Kt.red=!!(qt&&t&&Qr&1&&n.slice(0,4).every(Boolean)),Kt.green=!!(qt&&t&&Qr&2&&n.slice(4,8).every(Boolean)&&n[3]),document.body.style.setProperty("--wetness",Pe+"%");let c=qt?Kt.green?"Green LED":Kt.red?"Red LED":"LEDs off":Kt.lamp?"LED on":"LED off",h=[qt,Kt.red,Kt.green,Kt.lamp,i,Kt.weather,De,Pe,e,Jr].join();if(ke){let u=0;document.querySelectorAll(".notes button").forEach((f,g)=>{let x=me?me.groups[0][g]:Ce[g]?{on:Ce[g],off:400}:null;f.className=x?x.on>=800?"dash":"dot":"blank";let m=x&&Te.time>=u&&Te.time<u+x.on;f.classList.contains("flash")!==!!m&&f.classList.toggle("flash",!!m),x&&(u+=x.on+x.off)})}if(!qt&&!ke){rt("seek").value=Te.time;let u=(Te.time/1e3).toFixed(1)+" / "+((Te.length||10400)/1e3).toFixed(1)+" s";rt("timing").textContent!==u&&(rt("timing").textContent=u)}if(Tn===h)return;rt("hudtext").textContent=e?qt?l:c:"Fix circuit",rt("wire").lastChild.textContent=e?"Build":"Fix",Tn=h,document.body.classList.toggle("lit",Kt.lamp),document.body.classList.toggle("redOn",Kt.red),document.body.classList.toggle("greenOn",Kt.green),document.body.dataset.weather=Kt.weather,rt("led").innerHTML="<i></i>"+c;let d="D13  "+(i?"HIGH":"LOW");if(rt("readout").textContent=qt?t?"A0  "+(850-Pe*6):"A0  \u2014":d,qt){let u=rt("water"),f=me||{dry:850,wet:250},g=p=>100*(850-f.dry+(f.dry-f.wet)*p/100)/600,x=r===0?0:Math.max(0,Math.min(100,g(r))),m=a===100?100:Math.min(100,Math.max(0,g(a+1)));u.style.background="linear-gradient(to right,#ffc05b "+x+"%,#34c884 "+x+"% "+m+"%,#4fa6fc "+m+"%)",rt("score").textContent=o+" / 100",rt("dry").disabled=Pe<=0,rt("wet").disabled=Pe>=100,rt("record").textContent="Results"+(Ai.length?" ("+Ai.length+")":""),document.querySelectorAll("[data-cup]").forEach((p,S)=>{p.setAttribute("aria-pressed",hl===Wd[S]),p.querySelector("small").textContent="A0 "+[760,550,340][S]}),rt("explain").innerHTML="<h3>"+l+"</h3><p>"+(o<r?"Try adding water. The green range starts at "+r+".":o<=a?"The score is between "+r+" and "+a+". Can you find both red zones?":"Let the soil dry out. The green range ends at "+a+".")+"</p>",me&&(rt("explain").innerHTML="<h3>Code preview</h3><p>"+Jr+"<br>Green from "+r+" to "+a+". Sample every "+me.period+" ms.</p>")}else rt("toggle").innerHTML=Le(De?"pause":"play"),rt("toggle").setAttribute("aria-label",De?"Pause":"Play"),document.querySelectorAll(".seq").forEach((u,f)=>u.setAttribute("aria-pressed",f===Kt.weather)),rt("explain").innerHTML='<div class="pattern"><h3>'+Yd[Kt.weather]+"</h3><span>"+"<i></i>".repeat(Kt.weather+1)+"</span></div><p>"+ih[Kt.weather]+". "+(Kt.weather===0?"Watch for the two quick flashes that come next.":Kt.weather===1?"The boat is rocking. Three quick flashes come next.":"Our pretend storm is here. The sea will be calm next.")+"</p>",Kt.lamp&&De&&!un.open&&Ke(620+Kt.weather*95);if(ke&&(rt("explain").innerHTML="<h3>My signal</h3><p>Tap a mark to swap a short flash for a long one. Each new message repeats after two seconds of darkness.</p>"),me&&!qt){let u=me.groups[Kt.weather];rt("explain").innerHTML="<h3>Code preview</h3><p>"+u.map(f=>f.on+" ms").join(" / ")+"<br>Group pause "+u.at(-1).off+" ms</p>"}Cn||(rt("sub").textContent="2D view \u2022 Use the controls to explore."),e||(rt("explain").innerHTML="<h3>Open circuit</h3><p>"+n.filter(u=>!u).length+" missing part(s). Check "+Xs(qt)[n.indexOf(!1)][0].toLowerCase()+" and reconnect.</p>")}var Nx=[[["The boat sees two short flashes. What do they mean in our game?",["Calm sea","Big waves","Storm"],1,"Two short flashes are our big waves signal."],["Which part protects the LED?",["Jumper","USB cable","Resistor"],2,"The resistor limits current."],["Do real lighthouses all flash three times for storms?",["No","Yes"],0,"Real rhythms identify lighthouses. Our weather code is a game."]],[["The score is 80 and red is on. What should we do?",["Add water","Let it dry","Disconnect green"],1,"80 is above 65. The soil is already too wet."],["Which score gives us green?",["15","65","85"],1,"The balanced range includes 35 and 65."],["Where does AO go?",["D8","5V","A0"],2,"The module sends a voltage to analog input A0."]]];function Jd(n=0){if(qd=!0,n===3){kn("You did it!",'<div class="win">'+Le("star")+'<h3>All three solved!</h3><p>Try the other project or teach a friend how your circuit works.</p><button id="again" class="primary">Back to lab</button></div>'),rt("again").onclick=()=>un.close(),Ke(1e3);return}let[t,e,i,s]=Nx[+qt][n];kn("Quick quiz \u2022 "+(n+1)+" of 3","<h3>"+t+'</h3><div class="options">'+e.map(r=>"<button>"+r+"</button>").join("")+'</div><p id="result" role="status"></p><button id="continue" class="primary" hidden>Continue</button>'),document.querySelectorAll(".options button").forEach((r,a)=>r.onclick=()=>{a===i?(Ke(870),r.classList.add("ok"),rt("result").textContent="Exactly! "+s,rt("continue").hidden=!1,document.querySelectorAll(".options button").forEach(o=>o.disabled=!0)):(Ke(200),r.disabled=!0,rt("result").textContent="Try another answer.")}),rt("continue").onclick=()=>Jd(n+1)}rt("quiz").onclick=()=>{me&&si(),Jd()};var Ox=matchMedia("(max-width:880px), (max-height:550px) and (orientation:landscape)");function Qd(){Ox.matches||Hs(!1),requestAnimationFrame(()=>Cn?.resize())}window.addEventListener("resize",Qd);new ResizeObserver(Qd).observe(rt("mission"));function jd(){me&&si(),un.close(),Hs(!1),lh(),window.scrollTo(0,0);let n=location.hash.split("/")[1];n==="code"&&$d(),n==="wiring"&&rt("wiring").click()}window.onhashchange=jd;jd();function tf(n){let t=Zc?Math.min(350,n-Zc)/1e3:0;Zc=n,!document.hidden&&!un.open&&((De||qt)&&(ol+=t),De&&!qt&&(Te.advance(t*1e3),Xe()),Kt.pouring=qt&&ol<nh,Cn?.render(ol,Kt),jr.track()),requestAnimationFrame(tf)}requestAnimationFrame(tf);})();

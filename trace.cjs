const fs=require("fs"), a=require("avr8js"),assert=require('assert')
function board(n){
 const bytes=new Uint8Array(32768)
 for(let s of fs.readFileSync('build/'+n+'/'+n+'.ino.hex','utf8').trim().split(/\r?\n/)){
 const b=Buffer.from(s.slice(1),'hex'); if(!b[3])bytes.set(b.slice(4,-1),b.readUInt16BE(1))}
 const c=new a.CPU(new Uint16Array(bytes.buffer)),port=new a.AVRIOPort(c,a.portBConfig)
 new a.AVRTimer(c,a.timer0Config)
 const adc=new a.AVRADC(c,a.adcConfig),uart=new a.AVRUSART(c,a.usart0Config,16000000)
 return {port,adc,uart,c,run(until){while(c.cycles<until*16000){a.avrInstruction(c);c.tick()}}}
}
let beacon=board('Beacon'),edges=[],prev=false
beacon.port.addListener(v=>{let on=!!(v&32);if(prev!=on)edges.push(Math.round(beacon.c.cycles/16000));prev=on})
beacon.run(10420)
console.log(edges)
const nominal=[0,1200,3200,3600,4000,4400,6400,6800,7200,7600,8000,8400,10400]
assert(edges.length===13&&edges.every((v,i)=>Math.abs(v-nominal[i])<4))
const samples=[]
for(let score=0;score<=100;score++){
 let m=board("Soil"),raw=850-6*score,line=""
 m.adc.channelValues[0]=5*raw/1024
 m.uart.onLineTransmit=s=>line=s.trim()
 m.run(42)
 let green=score>=35&&score<=65
 assert.equal(m.c.data[a.portBConfig.PORT]&3,green?2:1)
 assert.equal(line,'A0='+raw+'  Score='+score+'  '+(green?'Balanced':score<35?'Too dry':'Too wet'))
 samples.push([raw,line,m.c.data[a.portBConfig.PORT]&3])
}
console.log(samples[34],samples[35],samples[65],samples[66])
fs.writeFileSync("model.js","const model="+JSON.stringify({edges:edges.map(t=>Math.round(t/10)*10),samples,code:['Beacon','Soil'].map(n=>fs.readFileSync(n+'/'+n+'.ino','utf8'))}))


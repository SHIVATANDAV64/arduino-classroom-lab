import {CPU,avrInstruction,AVRIOPort,portBConfig,AVRTimer,timer0Config,AVRADC,adcConfig,AVRUSART,usart0Config} from 'avr8js'
import customHex from './Signal.hex'
import template from '../Signal/Signal.ino'
export function signalCode(values){
 const array=Array.from({length:6},(_,i)=>values[i]||0)
 return template.replace('400, 1200, 400, 0, 0, 0',array.join(', '))
}
import lampHex from './Beacon.hex'
import plantHex from './Soil.hex'
import lighthouse from '../Beacon/Beacon.ino'
import garden from '../Soil/Soil.ino'
export const sketches=[lighthouse,garden]
function decode(hex){
 const bytes=new Uint8Array(32768)
 for(const row of hex.trim().split(/\r?\n/)){
  const rec=row.slice(1).match(/../g).map(v=>parseInt(v,16))
  if(rec.reduce((a,b)=>a+b,0)%256)throw Error('Bad hex checksum')
  if(!rec[3])bytes.set(rec.slice(4,-1),256*rec[1]+rec[2])
 }
 return new Uint16Array(bytes.buffer)
}
// Beacon.ino contains no background tasks. At the compiled delay() entry,
// suspend execution for its unsigned long argument, then perform AVR RET.
// No output frames are stored. All pin writes are made by the AVR sketch.
export class Beacon {
 reset(t=0,values=null){
  const rom=decode(values?customHex:lampHex)
  // Signal.elf initialises the six volatile unsigned ints from flash at 0x40e.
  this.values=values
  if(values){
   if(!values.length||values.length>6||!values.every(v=>v===400||v===1200))throw Error('Invalid rhythm')
   for(let i=0;i<6;i++)rom[0x40e/2+i]=values[i]||0
  }
  this.entry=(values?0x1d0:0x1ba)/2 // avr-nm Beacon.ino.elf -> delay (byte address)
  rom[this.entry]=0x9508
  this.cpu=new CPU(rom)
  new AVRIOPort(this.cpu,portBConfig)
  new AVRTimer(this.cpu,timer0Config)
  this.now=0;this.until=0;this.advance(t)
 }
 advance(ms){
  const cpu=this.cpu
  this.now+=ms
  while(this.now>=this.until){
   let n=0
   do{
    avrInstruction(cpu);cpu.tick()
    if(++n>100000)throw Error('Beacon firmware delay symbol changed')
   }while(cpu.pc!==this.entry)
   const wait=cpu.dataView.getUint32(22,true)
   if(!wait || wait>30000)throw Error('Invalid delay')
   this.until+=wait
   this.pin=!!(cpu.data[portBConfig.PORT]&32)
  }
  this.time=this.now%(this.values?this.values.reduce((a,b)=>a+b+400,1600):10400)
  this.group=this.time<3200?0:this.time<6400?1:2
 }
}
// Keep the soil AVR alive across ADC changes. When input is steady and the
// same output repeats, sleep the worker until the next probe reading.
export function soilMachine(){
 const hex=plantHex
 const fn=()=>{
   let cpu,uart,adc,line='',last=-1
   onmessage=({data:{raw,id}})=>{
    if(!cpu){
     cpu=new CPU(decode(hex));new AVRIOPort(cpu,portBConfig)
     new AVRTimer(cpu,timer0Config)
     adc=new AVRADC(cpu,adcConfig);uart=new AVRUSART(cpu,usart0Config,16000000)
     uart.onLineTransmit=value=>line=value.trim()
    }
    adc.channelValues[0]=5*raw/1024
    if(last!==raw){
     line=''
     const deadline=cpu.cycles+10000000
     while(!line&&cpu.cycles<deadline){avrInstruction(cpu);cpu.tick()}
     last=raw
    }
    postMessage({id,line,pins:cpu.data[portBConfig.PORT]&3,raw})
   }
 }
 fn()
}


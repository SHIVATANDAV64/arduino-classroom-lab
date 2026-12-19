const $=x=>document.getElementById(x)
// Scene labels follow the camera and point to actual objects in the current 3D world.
export function explore({world,icon,pop,changeWater,beep,state,setNight,signal,toast}){
 const overlay=$('tags')
 const button=$('look')
 let labels=[],visible=false
 function clear(){
  labels=[];overlay.replaceChildren();visible=false;button.setAttribute('aria-pressed','false')
 }
 const parts={
  lamp:['Lantern','The lantern follows pin 13.','When the pin is HIGH, the LED shines. When it goes LOW, the beam disappears. A long flash lasts as long as three short ones.','Try one long flash',()=>signal(0)],
  boat:['Dot','How does Dot know the coast?','Sailors match the rhythm of a lighthouse to a mark on their chart. We invented the weather messages in this game. Can you spot the three storm flashes?','Send the storm signal',()=>signal(2)],
  flower:['Pip','Why do the leaves droop?','Pip needs water and air around the roots. Too much water can fill those air spaces. The green zone depends on the two limits in your sketch.','Find the middle',()=>changeWater(50)],
  probe:['Probe','How do these prongs work?','Damp soil conducts electricity between the two prongs. The little blue module turns that change into a voltage. The Uno reads it at A0.','Try dry soil',()=>changeWater(15)],
  can:['Water','Red can mean two things.','When Pip is dry, a little water helps. If the soil is already wet, wait. Look at the number before deciding.','Try wet soil',()=>changeWater(85)]
 }
 function openTag(name){
  const [label,title,body,action,run]=parts[name]
  const value=name==='probe'?'A0 reads '+(850-state.position*6)+' in this sample.':name==='lamp'?'The light is '+(state.lamp?'on.':'off.'):name==='boat'?'A sailor counts flashes and the spaces between them.':'Your current moisture score is '+state.score+'.'
  pop(label,'<h3>'+title+'</h3><p>'+body+'</p><div class="clue">'+value+'</div><button id="tryit" class="primary">'+action+icon('arrow')+'</button>','explain')
  $('tryit').onclick=()=>{$('modal').close();clear();run()}
 }
 function setup(){
  clear();button.hidden=!world?.project
  $('night').hidden=state.soil||!world
  $('night').innerHTML=icon(state.night?'sun':'moon')
  $('night').setAttribute('aria-label',state.night?'Switch to day':'Switch to night')
  document.body.classList.toggle('night',state.night&&!state.soil)
 }
 function track(){
  if(!visible)return
  const rect=$('playArea'),bottom=rect.offsetTop+rect.clientHeight
  for(const [name,b] of labels){
   const pos=world.project(name)
   if(!pos){b.hidden=true;continue}
   const x=Math.min(rect.offsetLeft+rect.clientWidth-b.offsetWidth/2-4,Math.max(rect.offsetLeft+b.offsetWidth/2+4,pos.x))
   const y=Math.min(bottom,Math.max(rect.offsetTop+47,pos.y))
   b.hidden=false;b.style.transform='translate3d('+Math.round(x-b.offsetWidth/2)+'px,'+Math.round(y-53)+'px,0)'
  }
 }
 button.onclick=()=>{
  if(visible){clear();return}
  button.setAttribute('aria-pressed','true')
  visible=true
  labels=(state.soil?['flower','probe','can']:['lamp','boat']).map(name=>{
   const b=document.createElement('button')
   b.textContent=parts[name][0];b.onclick=()=>openTag(name);b.className='tag'
   overlay.append(b)
   return [name,b]
  });track();beep(560)
 }
 $('night').onclick=()=>{
  const keep=visible;setNight(!state.night);setup();if(keep)button.click();beep(state.night?390:620)
 }
 return {track,setup,clear}
}

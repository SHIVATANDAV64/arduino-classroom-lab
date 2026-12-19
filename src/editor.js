import {basicSetup,EditorView} from 'codemirror'
import {Compartment} from '@codemirror/state'
import {keymap} from '@codemirror/view'
import {undo,redo,undoDepth,redoDepth} from '@codemirror/commands'
import {openSearchPanel,closeSearchPanel} from '@codemirror/search'
import {cpp} from '@codemirror/lang-cpp'
import {oneDark} from '@codemirror/theme-one-dark'

const tools={
 Undo:'M9 4 3 10l6 6M3 10h11a7 7 0 0 1 7 7v2',
 Redo:'M15 4l6 6-6 6m6-6H10a7 7 0 0 0-7 7v2',
 Find:'M16 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 7 7',
 Wrap:'M3 5h18M3 11h14a4 4 0 0 1 0 8h-5m3-3-3 3 3 3M3 18h4',
 Copy:'M8 8h12v13H8zM5 15H3V3h12v2',
 Download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'
}
const hints={
 Soil:['Change dryReading, wetReading or the delay. Change each score limit in both places.','Find dry reading',/dryReading\s*=\s*(\d+)/],
 Beacon:['Change flash and delay times in loop(), or add more flashes. Times are in milliseconds.','Find first flash',/flash\s*\(\s*(\d+)/],
 Signal:['Change the six numbers in flashes. Use 400 for short, 1200 for long and 0 to end.','Find flashes',/flashes\s*\[6\]\s*=\s*\{\s*(\d+)/]
}

export function openEditor({name,source,pop,icon,run,stop,active}){
 source=source.replace(/\r\n?/g,'\n')
 // A newly composed signal must open with its own timings, never another song's draft.
 const key='circuit-lab:sketch:'+name+(name==='Signal'?':'+source.match(/\{([\d, ]+)\}/)?.[1]:'')
 let doc=source,available=true,preview=!!active,wrapped=true
 try{doc=localStorage.getItem(key)??source}catch{available=false}
 const [hint,jump,pattern]=hints[name]
 const toolbar=Object.entries(tools).map(([label,path])=>`
  <button id="ed${label}" aria-label="${label}" title="${label}" ${label==='Wrap'?'aria-pressed="true"':''}>
   <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
   <span>${label}</span>
  </button>`).join('')
 pop(name+'.ino',`
  <div class="ed-tools" role="group" aria-label="Editor tools">${toolbar}</div>
  <div id="edPane">
   <div class="ed-info"><b>${icon('chip')} Uno · C++</b><span id="edSave"></span><span id="edPos"></span></div>
   <div id="edText"></div>
  </div>
  <div class="ed-bottom">
   <details id="edHelp"><summary>What can I preview?</summary>
    <p>${hint} The lab only simulates these changes. Download the sketch to compile it in Arduino IDE.</p>
    <button id="edJump">${jump} ${icon('arrow')}</button>
   </details>
   <div id="edMessage" role="status"></div>
   <div id="edActions">
    <button id="edReset">${icon('reset')}Reset</button>
    <button id="edStop" hidden>Stop</button>
    <button id="edRun" class="primary">${icon('play')}Preview</button>
    <button id="edShow" class="primary" hidden>See lab ${icon('arrow')}</button>
   </div>
   <div id="edConfirm" hidden><b>Restore the original sketch?</b><button id="edCancel">Cancel</button><button id="edRestore">Restore</button></div>
  </div>`,'editor')
 const el=s=>document.getElementById('ed'+s),modal=el('Pane').closest('dialog')
 const wrap=new Compartment()
 const message=(text='',kind='')=>{el('Message').textContent=text;el('Message').dataset.kind=kind}
 function update(state){
  const head=state.selection.main.head,line=state.doc.lineAt(head)
  el('Pos').textContent='Ln '+line.number+' · Col '+(head-line.from+1)
  el('Undo').disabled=!undoDepth(state)
  el('Redo').disabled=!redoDepth(state)
  el('Save').textContent=!available?'Unsaved':doc===source?'Original':'Saved locally'
  el('Stop').hidden=!preview
 }
 function showResult(on){
  el('Run').hidden=on
  el('Show').hidden=!on
 }
 function changed(state){
  doc=state.doc.toString()
  try{
   if(doc===source)localStorage.removeItem(key)
   else localStorage.setItem(key,doc)
   available=true
  }catch{available=false}
  showResult(false)
  message(!available?'Download to keep your changes.':preview?'Preview again to update the lab.':'')
 }
 const view=new EditorView({
  parent:el('Text'),doc,
  extensions:[
   keymap.of([{key:'Mod-Enter',run:()=>{previewCode();return true}}]),
   basicSetup,cpp(),oneDark,wrap.of(EditorView.lineWrapping),
   EditorView.contentAttributes.of({'aria-label':name+'.ino source code',autocorrect:'off',autocapitalize:'off',spellcheck:'false'}),
   EditorView.updateListener.of(event=>{
    if(event.docChanged)changed(event.state)
    if(event.docChanged||event.selectionSet)update(event.state)
   })
  ]
 })
 update(view.state)
 if(preview)message('A preview is running in the lab.')
 const select=(anchor,head=anchor)=>{
  view.dispatch({selection:{anchor,head},effects:EditorView.scrollIntoView(anchor,{y:'center'})})
  view.focus()
 }
 function previewCode(){
  const result=run(doc)
  el('Help').open=false
  if(result.ok)preview=true
  else if(result.line>=1&&result.line<=view.state.doc.lines){
   const {from,to}=view.state.doc.line(result.line)
   select(from,to)
  }
  message(result.message,result.ok?'ok':'error')
  showResult(result.ok)
  update(view.state)
 }
 el('Run').onclick=previewCode
 el('Show').onclick=()=>modal.close()
 el('Stop').onclick=()=>{stop();preview=false;showResult(false);message('Preview stopped.');update(view.state)}
 el('Undo').onclick=()=>undo(view)
 el('Redo').onclick=()=>redo(view)
 el('Find').onclick=()=>{if(!closeSearchPanel(view))openSearchPanel(view)}
 el('Jump').onclick=()=>{
  const match=doc.match(pattern)
  if(!match){message('No matching number found. Try Find.');return}
  const end=match.index+match[0].length
  el('Help').open=false
  select(end-match[1].length,end)
 }
 el('Wrap').onclick=()=>{
  wrapped=!wrapped
  el('Wrap').setAttribute('aria-pressed',String(wrapped))
  view.dispatch({effects:wrap.reconfigure(wrapped?EditorView.lineWrapping:[])})
 }
 el('Copy').onclick=async()=>{
  try{
   await navigator.clipboard.writeText(doc)
   if(el('Text')?.contains(view.dom))message('Sketch copied.','ok')
  }catch{
   if(!el('Text')?.contains(view.dom))return
   select(0,doc.length)
   message('Sketch selected. Use Copy on your device.')
  }
 }
 el('Download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([doc],{type:'text/plain;charset=utf-8'}))
  a.download=name+'.ino'
  el('Pane').append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 function confirmReset(on){
  el('Actions').hidden=on
  el('Confirm').hidden=!on
  el(on?'Cancel':'Reset').focus()
 }
 el('Reset').onclick=()=>confirmReset(true)
 el('Cancel').onclick=()=>confirmReset(false)
 el('Restore').onclick=()=>{
  if(preview)stop()
  preview=false
  confirmReset(false)
  view.dispatch({changes:{from:0,to:view.state.doc.length,insert:source},selection:{anchor:0},scrollIntoView:true})
  update(view.state);showResult(false)
  message('Original sketch restored.')
 }
 // Keep controls above the software keyboard on browsers that only resize the visual viewport.
 const vp=window.visualViewport
 function resize(){
  modal.style.setProperty('--ed-height',(vp?.height??window.innerHeight)+'px')
  modal.style.setProperty('--ed-top',(vp?.offsetTop??0)+'px')
 }
 resize()
 vp?.addEventListener('resize',resize)
 vp?.addEventListener('scroll',resize)
 modal.addEventListener('close',()=>{
  vp?.removeEventListener('resize',resize)
  vp?.removeEventListener('scroll',resize)
  view.destroy()
 },{once:true})
}

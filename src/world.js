import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const PI=Math.PI,TAU=PI*2,white=0xfff8df,navy=0x203457,red=0xef4037,yellow=0xffb329
let seed=721
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
function group(p,x=0,y=0,z=0){
 let obj=new T.Group();p.add(obj);obj.position.set(x,y,z);return obj
}
const mats=new Map()
function paint(c){
 if(typeof c==='object')return c
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.84,flatShading:true}))
 return mats.get(c)
}
const flat=c=>new T.MeshBasicMaterial({color:c})
function mesh(p,geo,c,x=0,y=0,z=0){
 let obj=new T.Mesh(geo,paint(c));p.add(obj);obj.position.set(x,y,z);return obj
}
function box(p,x,y,z,w,h,d,c){return mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)}
function ball(p,x,y,z,w,h,d,c,detail=1){
 let m=mesh(p,new T.IcosahedronGeometry(1,detail),c,x,y,z);m.scale.set(w,h,d);return m
}
const tube=(p,x,y,z,r,b,h,c,n=20)=>mesh(p,new T.CylinderGeometry(r,b,h,n),c,x,y,z)
function path(p,points,r,c){
 const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
 return mesh(p,new T.TubeGeometry(curve,Math.max(5,points.length*5),r,6,false),c)
}
function ring(p,x,y,z,r,w,c){
 const m=mesh(p,new T.TorusGeometry(r,w,5,36),c,x,y,z);m.rotation.x=PI/2;return m
}
function shadow(p,x,y,z,w,d,c=0x102337,opacity=.17){
 const m=mesh(p,new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:c,transparent:true,opacity,depthWrite:false}),x,y,z)
 m.rotation.x=-PI/2;m.scale.set(w,d,1);return m
}
// Static scenery shares a vertex-coloured mesh, keeping draw calls low on a projector laptop.
function bake(root){
 const parts=[]
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert()
 root.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  g.applyMatrix4(inv.clone().multiply(o.matrixWorld));g.deleteAttribute('uv')
  const shade=o.material.color,colors=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<colors.length;i+=3)shade.toArray(colors,i)
  g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g)
 })
 root.clear()
 if(parts.length)mesh(root,mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,flatShading:true}))
 parts.forEach(g=>g.dispose())
}
function pine(g,x,y,z,size){
 const t=group(g,x,y,z);t.scale.setScalar(size)
 tube(t,0,.23,0,.09,.12,.56,0x654336,8)
 for(let i=0;i<3;i++)tube(t,0,.68+i*.34,0,.01,.5-i*.09,.92,[0x10745f,0x16886a,0x27a667][i],8)
}
function cottage(g){
 const h=group(g,-1.28,.77,.48);h.rotation.y=.38
 box(h,0,.51,0,1.58,1.02,1.12,white)
 for(let sign of [-1,1]){
  box(h,0,1.2,sign*.36,1.88,.14,.93,red).rotation.x=sign*.58
  for(let x of [-.53,.53]){
   box(h,x,.62,.578,.29,.4,.06,navy);box(h,x,.62,.613,.19,.3,.02,0xffd254)
   box(h,x,.62,.63,.03,.32,.018,white)
  }
 }
 box(h,.55,1.49,-.15,.22,.74,.22,white)
 box(h,.55,1.87,-.15,.29,.09,.29,navy)
 box(h,0,.39,.584,.37,.78,.09,0x276ba3)
}
// Keep the moon above the play area as the camera orbits and the dock moves.
function skyDome(scene){
 const uniforms={dusk:{value:0},storm:{value:0},clock:{value:0},aspect:{value:1},frame:{value:new T.Vector4(0,0,1,1)}}
 const sky=mesh(scene,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  depthWrite:false,uniforms,
  vertexShader:`varying vec2 coord;
   void main(){coord=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,1.,1.);}`,
  fragmentShader:`varying vec2 coord;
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
   }`
 }))
 sky.frustumCulled=false;sky.renderOrder=-100
 return {sky,uniforms}
}
function coast(root,anchors){
 const island=group(root,-1.56,0,0),g=group(island)
 for(let i=0;i<36;i++){
  const a=i*TAU/36,r=2.15+rnd()*.48,h=.3+rnd()*.48
  const b=ball(g,r*Math.sin(a),.01,r*Math.cos(a)*.75,.46+rnd()*.48,h,.54+rnd()*.36,[0x637696,0x8190a5,0x465978,0x566983][i%4],0)
  b.rotation.y=a;b.rotation.z=rnd()*.65
 }
 tube(g,0,.26,0,2.18,2.52,.83,0xc38656,15).scale.z=.85
 tube(g,0,.71,0,2.23,2.32,.22,0x8cce48,18).scale.z=.84
 for(let i=0;i<24;i++){
  const a=i*2.4;ball(g,Math.sin(a)*2,.74,Math.cos(a)*1.52,.28,.16,.29,0x8ccc48,0)
 }
 for(const a of [[-1.98,.77,-.4,1.28],[-1.3,.8,-1,1.5],[1.66,.71,-.64,.86],[1.97,.68,0,.62]])pine(g,...a)
 cottage(g)
 const tower=group(g,.32,.79,.12);tower.rotation.y=.26
 tube(tower,0,.13,0,1,1.08,.28,0x536485)
 for(let i=0;i<5;i++){
  tube(tower,0,.61+.7*i,0,.9-(i+1)*.066,.9-i*.066,.7,i%2?red:white,32)
  if(i>0){
   let w=group(tower);w.rotation.y=i%2?-.8:.3
   let z=.89-i*.066
   box(w,0,.61+.7*i,z,.25,.39,.08,navy)
   box(w,0,.61+.7*i,z+.048,.15,.28,.024,0xffcf66)
   box(w,0,.4+.7*i,z,.33,.06,.14,white)
  }
 }
 box(tower,0,.64,.89,.51,.84,.11,navy)
 box(tower,0,.63,.956,.39,.74,.04,0x277db3)
 ball(tower,.13,.62,.99,.055,.055,.05,yellow)
 for(let i=0;i<3;i++)box(tower,0,.17-i*.08,1.07+.18*i,.73,.16,.32,0xd0c5b4)
 tube(tower,0,3.79,0,.96,.74,.22,navy,32)
 tube(tower,0,3.96,0,.62,.62,.18,red)
 for(let i=0;i<18;i++){
  let a=i*TAU/18
  tube(tower,.9*Math.sin(a),4.08,.9*Math.cos(a),.022,.022,.4,navy,6)
  if(i%3===0)tube(tower,.56*Math.sin(a),4.45,.56*Math.cos(a),.044,.044,.97,navy,8)
 }
 for(let y of [4.12,4.29])ring(tower,0,y,0,.905,.025,navy)
 tube(tower,0,4.99,0,.75,.78,.12,navy,32)
 tube(tower,0,5.27,0,.08,.79,.51,red,24)
 ball(tower,0,5.56,0,.11,.13,.11,yellow)
 tube(tower,0,5.8,0,.019,.027,.53,navy,7)
 for(let i=0;i<13;i++){
  const a=(i/12-.5)*1.47
  tube(g,1.68*Math.cos(a),1.04,1.49*Math.sin(a),.045,.06,.53,white,6)
 }
 path(g,Array.from({length:7},(_,i)=>[1.68*Math.cos((i/6-.5)*1.47),1.16,1.49*Math.sin((i/6-.5)*1.47)]),.032,white)
 bake(g)
 const nightLight={value:0},beaconLight={value:0}
 // Amber panes in the island mesh stay luminous as daylight fades.
 const islandMaterial=g.children[0].material
 islandMaterial.onBeforeCompile=shader=>{
  shader.uniforms.dusk=nightLight
  shader.fragmentShader='uniform float dusk;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   float pane=step(.94,vColor.r)*step(.56,vColor.g)*step(vColor.b,.15);
   totalEmissiveRadiance+=pane*dusk*vec3(.76,.41,.068);`)
 }
 islandMaterial.customProgramCacheKey=()=>'island'
 shadow(island,.45,.838,0,1.17,1)
 const bulb=flat(0xfff797)
 anchors.lamp=tube(island,.32,5.28,.12,.545,.545,.84,bulb,24)
 const rays=group(island,.32,5.3,.12)
 const beam=mesh(rays,new T.CylinderGeometry(.16,1.38,9,36,1,true),new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,
  vertexShader:'varying float weight;void main(){weight=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float weight;void main(){gl_FragColor=vec4(1.,.965,.57,.39*weight*weight);}'
 }),4.5,0,0);beam.rotation.z=PI/2
 const glow=mesh(island,new T.PlaneGeometry(2.6,2.6),new T.ShaderMaterial({
 transparent:true,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(1.,.94,.33,.75*pow(max(0.,1.-length(v-.5)*2.),2.));}'
 }),.32,5.48,.82)
 const flag=group(island,.32,6.75,.12)
 const shape=new T.Shape();shape.moveTo(0,0);shape.lineTo(.76,-.14);shape.lineTo(0,-.32)
 mesh(flag,new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:red,side:T.DoubleSide}))
 const ship=group(root,3.58,0,1.58),boat=group(ship)
 const hull=tube(boat,0,.49,0,.86,.59,.98,yellow,20);hull.scale.x=1.9
 tube(boat,0,.21,0,.674,.61,.19,0xef5039,20).scale.x=1.92
 tube(boat,0,1,0,.86,.86,.085,navy,20).scale.x=1.92
 box(boat,-.08,1.43,0,1.47,.81,1.12,white)
 for(let x of [-.42,.26]){
  box(boat,x,1.46,.57,.385,.5,.06,navy)
  box(boat,x,1.46,.61,.31,.415,.035,0x418fee)
  box(boat,x-.055,1.52,.633,.05,.18,.012,0xb2efff).rotation.z=-.37
 }
 box(boat,.662,1.46,0,.04,.47,.78,0x216ba5)
 box(boat,-.08,1.86,0,1.72,.172,1.29,0xff5a3c)
 tube(boat,.95,1.55,0,.18,.22,1.02,red,10)
 tube(boat,.95,2.08,0,.2,.2,.14,navy,10)
 tube(boat,-.24,2.29,0,.03,.03,.74,navy,6)
 ball(boat,-.24,2.66,0,.075,.075,.075,red)
 mesh(boat,new T.ShapeGeometry(shape),0xff4931,-.24,2.61,0).scale.set(.86,.92,1)
 for(let x of [-1.37,1.18]){
  tube(boat,x,.86,0,.065,.072,.26,navy,8)
  tube(boat,x,1,0,.105,.105,.054,navy,8)
 }
 for(let x of [-1.19,1.19]){
  const r=ring(boat,x,.94,.59,.17,.067,navy);r.rotation.x=0
 }
 bake(boat)
 const face=group(ship,0,.722,.814),dotEyes=group(face)
 anchors.boat=face
 for(const s of [-1,1]){
  ball(dotEyes,s*.434,0,-.034,.087,.128,.06,0x112241)
  ball(dotEyes,s*.415,.048,.018,.031,.038,.023,white)
  ball(face,s*.594,-.108,-.098,.111,.057,.045,0xff6951)
 }
 bake(dotEyes)
 const grin=path(face,[[-.164,0,.02],[0,-.102,.022],[.164,0,.02]],.043,0x172b48)
 shadow(ship,0,.047,0,1.88,1.02,0x006ea0,.41)
 const steam=Array.from({length:3},()=>ball(ship,0,0,0,1,1,1,
  new T.MeshBasicMaterial({color:0xfff9ee,transparent:true,depthWrite:false}),1))
 const ocean=new T.PlaneGeometry(64,40,128,88);ocean.rotateX(-PI/2);ocean.translate(0,0,7.5)
 const sea=mesh(root,ocean,new T.MeshStandardMaterial({flatShading:true,roughness:.42,metalness:.03}))
 const foam=group(root)
 for(let i=0;i<180;i++)ball(foam,rnd()*36-18,0,rnd()*22-12,.12+rnd()*.48,.028,.053,0xcaffff,0)
 for(let i=0;i<92;i++){
  let a=i*TAU/92
  ball(foam,-1.56+3.12*Math.cos(a),.01,2.52*Math.sin(a),.12+rnd()*.22,.09,.18,0xe1ffff,0)
 }
 bake(foam)
 // The ocean and the foam share one GPU displacement. Only the boat needs a CPU sample.
 const time={value:0},height={value:.09}
 for(const surface of [sea,foam.children[0]]){
  const water=surface===sea
  surface.material.onBeforeCompile=shader=>{
   shader.uniforms.waveTime=time;shader.uniforms.waveHeight=height
   shader.vertexShader='uniform float waveTime, waveHeight; varying float crest; varying vec2 bay;\n'+
    shader.vertexShader.replace('#include <begin_vertex>',`
     vec3 transformed=position;
     bay=position.xz;
     crest=.78*sin(dot(bay,vec2(1.46,2.55))+waveTime*2.42)
          +.49*cos(dot(bay,vec2(.8,3.75))+waveTime*3.)
          +.32*sin(dot(bay,vec2(-1.76,1.4))+waveTime*1.8);
     transformed.y+=waveHeight*crest+${water?'0.0':'.041'};`)
   if(water){
    shader.uniforms.dusk=nightLight;shader.uniforms.beacon=beaconLight
    shader.fragmentShader='varying float crest; varying vec2 bay; uniform float dusk, beacon;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`
      diffuseColor.rgb*=mix(vec3(.64,.66,1.),vec3(1.,1.18,.93),smoothstep(-1.4,1.25,crest));
      diffuseColor.rgb+=vec3(.055,.2,.18)*smoothstep(1.16,1.49,crest);`)
     .replace('#include <emissivemap_fragment>',`
      float glint=smoothstep(.38,1.3,crest)*smoothstep(1.8,3.5,bay.y);
      float streak=1.-smoothstep(.06,1.5,abs(bay.x+1.24+.31*crest));
      totalEmissiveRadiance+=glint*dusk*(vec3(.05,.13,.25)+streak*beacon*vec3(1.,.6,.12));`)
   }
  }
  surface.material.customProgramCacheKey=()=>water?'water':'foam'
  surface.raycast=()=>{}
 }
 ship.name="boat";island.name="tower";const birds=[]
 for(let i=0;i<5;i++){
  let b=group(root)
  for(let k of [-1,1])ball(b,.17*k,0,0,.22,.043,.097,white,0).rotation.z=.43*k
  birds.push(b)
 }
 const geo=new T.BufferGeometry(),v=new Float32Array(360*6)
 for(let i=0;i<v.length;i+=6){
  v[i]=rnd()*25-12;v[i+1]=rnd()*14-2;v[i+2]=rnd()*15-7
 }
 geo.setAttribute('position',new T.BufferAttribute(v,3))
 const rain=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xc7f3ff,transparent:true,opacity:.54}));root.add(rain)
 const blue=new T.Color(0x10badf),storm=new T.Color(0x216893),midnight=new T.Color(0x2465ae)
 let rough=0,prev=0,sail=0
 return (t,state,dusk,progress,elapsed,step)=>{
  const dt=Math.min(.12,t-prev);prev=t
  rough=dt?rough+(state.weather/2-rough)*(1-Math.exp(-dt*3)):state.weather/2
  const wave=(x,z)=>(.09+.225*rough)*(.78*Math.sin(x*1.46+z*2.55+t*2.42)+.49*Math.cos(z*3.75+x*.8+t*3)+.32*Math.sin(z*1.4-x*1.76+t*1.8))
  time.value=t;height.value=.09+.225*rough
  nightLight.value=dusk;beaconLight.value=+!!state.lamp
  sea.material.color.copy(blue).lerp(storm,rough).lerp(midnight,dusk*.81)
  const home=progress===3
  const move=home?1:Math.max(0,progress)*.193
  sail+=(move-sail)*(1-Math.exp(-step*2.9))
  const bounce=home?Math.sin(Math.min(1,elapsed/1.65)*PI):0
  const hop=bounce*Math.abs(Math.sin(elapsed*7.8))
  ship.position.x=3.55+Math.sin(t*.56)*.24-2.62*sail
  ship.position.z=1.58+1.86*sail
  ship.position.y=.11+wave(ship.position.x,ship.position.z)+hop*.43
  ship.rotation.set(.065*Math.cos(t*2),-.23+.09*Math.sin(t)+bounce*Math.cos(elapsed*5)*.49,
    (.064+rough*.145)*Math.sin(2.38*t)+bounce*Math.sin(elapsed*9)*.28)
  dotEyes.scale.y=1-.9*Math.max(0,1-Math.abs(t%4.8-3.6)*9)
  grin.scale.y=progress===0?-1:1+hop*.48;grin.position.y=progress===0?-.163:-.061
  steam.forEach((p,i)=>{
   const u=(t*.61+i/3+(home?Math.min(2,elapsed)*1.5:0))%1
   p.position.set(.95+.81*u*u,2.2+u*(1.38+bounce),0)
   p.scale.setScalar((.085+.19*u)*(1+bounce*.66));p.material.opacity=.85*(1-u)
   p.material.color.setHex(bounce>.1?[0xffbf28,0xff7777,0xfbffe6][i]:0xfff9ee)
  })
  rays.visible=glow.visible=state.lamp;bulb.color.setHex(state.lamp?0xfff9bc:0x23506a)
  glow.scale.setScalar(1+dusk*.8)
  rays.rotation.y=-.06-.36*Math.sin(t*.97)
  flag.rotation.y=.38*Math.sin(t*5)
  birds.forEach((b,i)=>{b.position.set(2.46+i*.65+Math.sin(t*.59+i)*1.2,4.9+Math.sin(i*2)*.48+.32*Math.cos(t*1.7+i),-3-i*.4);b.rotation.z=.22*Math.sin(3*t+i)})
  rain.visible=state.weather===2
  if(rain.visible){
   for(let i=0;i<v.length;i+=6){
    v[i+1]-=dt*11;v[i]-=dt*3
    if(v[i+1]<-2){v[i+1]=12;v[i]=rnd()*25-10}
    v[i+3]=v[i]+.054;v[i+4]=v[i+1]+.22;v[i+5]=v[i+2]
   }
   geo.attributes.position.needsUpdate=true
  }
 }
}

function garden(root,anchors){
 const stage=group(root)
 // Distant sunlit nursery, roof panes and trees around a clearing.
 const nursery=group(stage,4.48,-.48,-8.1)
 nursery.rotation.y=-.33
 box(nursery,0,1.45,0,5.5,2.9,3.5,0x75d3c8)
 for(const side of [-1,1]){
  box(nursery,0,3.45,side*.89,5.58,.12,2.23,0x8ce2d3).rotation.x=side*.59
  for(let j=-3;j<=3;j++){
   box(nursery,j*.91,1.48,side*1.8,.082,2.96,.083,white)
   box(nursery,j*.91,3.53,side*.9,.082,.12,2.31,white).rotation.x=side*.59
  }
  for(const y of [1.15,2.91])box(nursery,0,y,side*1.81,5.6,.092,.08,white)
 }
 for(let i=-6;i<=6;i++){
  ball(stage,i*4.5,-2,-14,5.6,3.5+rnd()*2,5,i%2?0x67b882:0x5bafa1)
  ball(stage,i*2.51,-1,-5.75,2.68,1.76+rnd()*.96,2,i%2?0x4faf71:0x64b84e)
 }
 function bloom(x,y,z,size,tint){
  const b=group(stage,x,y,z);b.scale.setScalar(size)
  for(let i=0;i<5;i++)ball(b,.21*Math.sin(i*TAU/5),.21*Math.cos(i*TAU/5),0,.17,.17,.12,tint,0)
  ball(b,0,0,.13,.147,.147,.08,yellow)
 }
 for(const s of [-1,1]){
  path(stage,[[8*s,-1,-4],[7.65*s,3,-4.6],[6.5*s,6.8,-5],[3.3*s,8.9,-5]],.47,0x6b4734)
  for(let j=0;j<15;j++){
   const x=s*((s<0?3.33:2.55)+rnd()*6.1)
   ball(stage,x,7.7+rnd()*1.8,-3-rnd()*2,1.6,1.41,1.43,[0x18855b,0x286f48,0x64ae3e][j%3])
  }
  for(let j=0;j<8;j++){
   const x=s*(4.83+.52*j),z=-1.3-rnd()*2
   ball(stage,x,.28,z,1.14,1.36+rnd()*.48,1.08,[0x0c7959,0x208a58,0x559d33][j%3])
   bloom(x+.23,1.52+rnd()*.35,z+.64,.84,j%2?white:0xff7e95)
  }
  for(let i=0;i<25;i++){
   const leaf=ball(stage,s*(5.15+rnd()*2.7),.16,rnd()*6-2,.32,.8+rnd()*.7,.44,[0x218756,0x48a937,0x136f5b][i%3])
   leaf.rotation.z=s*(rnd()-.24)*1.8
  }
  for(let j=0;j<5;j++){
   const x=s*(2.51+j*.81),y=7.15-rnd()*1.07
   path(stage,[[x,8.9,-3.2],[x-.18,y+.56,-3.2],[x,y,-3.2]],.035,0x287346)
   for(let k=0;k<5;k++)ball(stage,x+(k%2?.11:-.19),y+k*.32,-3.15,.18,.37,.119,k%2?0x7eca38:0x38983f).rotation.z=k%2?-.72:.64
  }
 }
 // A thick slice of timber as a workbench.
 box(stage,0,-1.22,0,82,.22,78,0x36995d)
 for(let i=0;i<24;i++){
  const x=(i-12)*.65
  ball(stage,x,-.99,4.55+Math.cos(i)*.44,.98,.28+.4*Math.sin(i)**2,.84,[0x247c51,0x3b9a47,0x60af3a][i%3])
  if(i%3===1)bloom(x,-.49,4.79,.78,i%2?white:0xff8395)
 }
 tube(stage,0,-.54,0,6.18,6.36,1,0x8d502b,42).scale.z=.68
 tube(stage,0,-.12,0,6.04,6.17,.21,0xefbc75,42).scale.z=.68
 for(let i=1;i<=8;i++)ring(stage,-.45,.002,0,i*.68,.018,0xde9a61).scale.y=.64
 for(let i=0;i<16;i++){
  const a=i*TAU/16
  ball(stage,Math.cos(a)*5.87,-.045,Math.sin(a)*4,.65,.17,.41,i%2?0x7eb638:0x62a735)
 }
 for(let i=-7;i<8;i++)if(Math.abs(i)>2)bloom(i*.703,.44,-2.76,1.05,[0xff4a80,white,0xff9459][Math.abs(i)%3])
 bake(stage)
 const sunlight=mesh(root,new T.PlaneGeometry(24,18),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;void main(){
   vec2 p=(v-vec2(.422,.833))*vec2(1.333,1.);
   float r=length(p);
   float slope=p.x+.36*p.y;
   float rays=.1*exp(-abs(slope)*34.)+.09*exp(-abs(slope-.073)*83.)+.09*exp(-abs(slope+.061)*46.);
   gl_FragColor=vec4(1.,.96,.68,min(.96,.76*exp(-r*8.)+rays+.52*(1.-smoothstep(.042,.046,r)))*smoothstep(0.,.13,1.-v.y));
  }`
 }),0,1,-5.7)
 sunlight.raycast=()=>{}
 // Rounded inspection window, soil layers, branching roots and the moisture fork.
 const pot=group(root,-.25,0,0),shell=group(pot)
 pot.name='probe'
 shadow(pot,0,.025,0,3.67,1.95,0x663d28,.28)
 const panel=(p,x,y,z,w,h,d,r,c)=>{
  const outline=new T.Shape(),a=w/2-r,b=h/2-r
  outline.moveTo(-a,-h/2)
  outline.lineTo(a,-h/2);outline.quadraticCurveTo(w/2,-h/2,w/2,-b)
  outline.lineTo(w/2,b);outline.quadraticCurveTo(w/2,h/2,a,h/2)
  outline.lineTo(-a,h/2);outline.quadraticCurveTo(-w/2,h/2,-w/2,b)
  outline.lineTo(-w/2,-b);outline.quadraticCurveTo(-w/2,-h/2,-a,-h/2)
  return mesh(p,new T.ExtrudeGeometry(outline,{depth:d,curveSegments:4,bevelThickness:.039,bevelSize:.04,bevelSegments:2}),c,x,y,z)
 }
 panel(shell,0,1.48,-1.35,5.9,2.75,2.52,.45,0xe85235)
 panel(shell,0,1.48,1.16,5.57,2.43,.09,.31,0xffc676)
 panel(shell,0,2.827,-1.46,6.11,.236,2.76,.095,0xff9360)
 for(const s of [-1,1]){
  tube(shell,s*2.24,.16,.12,.38,.32,.31,navy)
  for(let j=0;j<2;j++)ball(shell,s*2.83,.58+j*1.68,1.194,.075,.075,.03,white)
 }
 const dirt=new T.MeshStandardMaterial({roughness:1})
 panel(pot,0,1.48,1.27,5.31,2.16,.025,.25,dirt)
 box(pot,0,2.94,-.02,5.65,.14,2.36,dirt)
 for(let i=0;i<165;i++){
  const x=rnd()*5-2.5,y=.54+rnd()*1.87,z=1.35
  const c=[0xc77b46,0x804226,0x53291e,0xaf6a39][i%4],r=.023+.064*rnd()
  ball(shell,x,y,z,r,r*.73,.031,c,0)
  if(i%2)ball(shell,x*1.06,3.012,rnd()*2.2-1.14,r*1.8,r*1.29,r*1.6,c,0)
 }
 for(let i=0;i<22;i++)ball(shell,(i-10.5)*.227,.559+rnd()*.11,1.37,.151,.105,.063,i%2?0x64382c:0x895338,0)
 for(let i=0;i<5;i++){
  const x=.19+(i-2)*.77,end=.59+.124*Math.abs(i-2)
  path(shell,[[.12,2.68,1.38],[.2+(i-2)*.2,2.2,1.4],[x*.73,1.65,1.4],[x-.165,1.2,1.4],[x,end,1.4]],.046,0xffdf9b)
  for(let j=0;j<3;j++){
   const a=j%2?1:-1,y=1.66-j*.239
   path(shell,[[x*.74-.08,y,1.39],[x+a*.22,y-.11,1.39],[x+a*.34,y-.32,1.39]],.021,0xffecb7)
  }
 }
 const probe=group(pot,-1.94,3.53,1.43),fork=group(probe)
 for(const s of [-1,1]){
  box(fork,s*.21,-1.33,0,.16,2.12,.119,0xc4e4ec)
  box(fork,s*.21,-1.31,.069,.064,1.91,.025,0xfaffff)
  tube(fork,s*.21,-2.44,0,.094,.018,.18,0xc4e4ec,5)
 }
 panel(fork,0,0,-.102,1.04,.88,.22,.16,navy)
 for(let j=0;j<3;j++)box(fork,-.244+j*.244,.078,.14,.13,.42,.056,0xffec92)
 box(fork,0,-.268,.154,.65,.056,.036,0x7cbdea)
 bake(fork)
 anchors.probe=probe
 const module=group(pot,-4.03,1.44,.7)
 panel(module,0,0,-.32,1.46,2.51,.56,.24,0x174175)
 panel(module,0,0,.26,1.33,2.34,.08,.2,0x1977bc)
 ring(module,0,.43,.37,.444,.065,white).rotation.x=0
 const signal=flat(0x29ff96)
 anchors.sensor=ball(pot,-4.03,1.87,1.13,.378,.378,.139,signal,2)
 for(let j=0;j<4;j++)box(module,-.39+j*.26,-1.23,.19,.136,.34,.136,0xffd37c)
 const dots=[]
 for(let j=0;j<3;j++){
  box(module,-.37+j*.37,-.485,.396,.31,.56,.056,navy)
  dots.push(box(pot,-4.4+j*.37,.954,1.155,.219,.459,.061,flat(white)))
 }
 bake(module);bake(shell)
 const wires=group(pot,-4,2.68,.98)
 for(const s of [-1,1])path(wires,[[0,s*.051,0],[.09,1.28+s*.159,0],[.77,1.76+s*.16,.12],[1.76,1.63+s*.15,.34],[2.04,.93+s*.13,.44]],.061,s===1?red:navy)
 bake(wires)
 const stem=group(pot,.14,3,0)
 stem.name='plant'
 path(stem,[[0,0,0],[.15,.83,0],[-.16,1.88,0],[.18,3.15,0]],.138,0x408825)
 const foliage=[]
 for(let i=0;i<4;i++){
  const side=i%2?1:-1,leaf=group(stem,.08*Math.cos(i),.39+.296*i,.068)
  const blade=group(leaf)
  ball(blade,.91,0,0,1.02,.326,.61,i<2?0x3fa931:0x79cb22,2)
  path(blade,[[0,0,.041],[.6,.128,.45],[1.12,.113,.55],[1.8,.02,.23]],.037,0xd2f967)
  for(let j=0;j<3;j++)path(blade,[[.42+.33*j,.132,.43],[.65+.33*j,.043,.556],[.72+.33*j,-.128,.549]],.018,0xb7e658)
  bake(blade)
  blade.scale.set(side*(1-i*.051),1,1)
  leaf.rotation.y=.32*Math.sin(i*3.5)
  foliage.push(leaf)
 }
 const flower=group(stem,.18,3.08,.16),head=group(flower),eyes=group(flower,0,.063,.435)
 for(let i=0;i<24;i++){
  const a=i*TAU/24,r=i%2?.85:1
  ball(head,r*Math.sin(a),r*Math.cos(a),i%2?.02:-.144,.322,.675,.243,i%2?0xffdd2b:0xff8716,2).rotation.z=-a
  if(i%2)ball(head,.89*Math.sin(a),.89*Math.cos(a),.24,.111,.21,.034,0xffb428).rotation.z=-a
 }
 ball(head,0,0,.16,.805,.805,.332,0xb95a2b,3)
 for(const side of [-1,1]){
  ball(head,.483*side,-.122,.425,.151,.077,.041,0xff967b)
  ball(eyes,.286*side,0,.054,.105,.153,.062,0x18162a,2)
  ball(eyes,.266*side,.062,.111,.038,.044,.023,white)
  ball(eyes,.322*side,-.033,.109,.017,.018,.011,white)
  for(let j=0;j<4;j++)ball(head,side*(.191+j*.116),.591-.082*j,.385,.045,.053,.043,0xf8ad58)
 }
 bake(head);bake(eyes)
 const smile=path(flower,[[-.204,-.127,.51],[0,-.264,.514],[.204,-.127,.51]],.041,0x28192d)
 const bee=group(root),body=group(bee)
 ball(body,0,0,0,.563,.408,.368,0xffbc1c,2)
 for(const x of [-.045,.207])ball(body,x,0,.018,.109,.401-Math.abs(x)*.219,.371-Math.abs(x)*.161,0x4a2f32)
 ball(body,-.38,0,.07,.357,.351,.346,0xffca21,2)
 for(const s of [-1,1]){
  ball(body,-.43+s*.141,.036,.39,.046,.077,.04,navy)
  path(body,[[-.39+s*.109,.246,.12],[-.38+s*.183,.44,.135],[-.4+s*.232,.502,.119]],.024,navy)
  ball(body,-.4+s*.232,.502,.119,.055,.055,.055,navy)
 }
 path(body,[[-.49,-.073,.402],[-.422,-.112,.405],[-.355,-.073,.402]],.018,navy)
 bake(body)
 const wings=[-1,1].map(s=>ball(bee,.059+s*.131,.42,-.16,.193,.402,.126,0xd1fbff,2))
 const pour=group(root,3.74,2,1.25),can=group(pour)
 tube(can,0,0,0,.78,.83,1.56,0x15acbc,24)
 tube(can,0,.79,0,.78,.8,.1,0x006b8f,24)
 tube(can,0,.85,0,.65,.66,.06,0x0f5b77,24)
 ring(can,0,-.7,0,.82,.065,0x088b9d)
 ball(can,0,-.07,.806,.19,.207,.038,white)
 tube(can,0,.132,.806,.008,.19,.34,white,12).scale.z=.19
 path(can,[[.51,.61,0],[1.24,.7,0],[1.52,.16,0],[1.29,-.46,0],[.5,-.52,0]],.119,0x087490)
 path(can,[[-.46,-.46,0],[-1,.13,0],[-1.82,.94,0]],.175,0x19acbc)
 tube(can,-1.91,1.04,0,.38,.16,.42,0xffb921,16).rotation.z=.82
 bake(can)
 anchors.can=can;anchors.flower=flower
 shadow(root,3.96,.025,1.24,1.3,.85)
 can.name="can"
 const dropColor=flat(0x58dfff)
 const drops=Array.from({length:12},()=>ball(root,0,0,0,.082,.148,.081,dropColor,1))
 const dripShape=new T.Shape()
 dripShape.moveTo(0,.17);dripShape.bezierCurveTo(.033,.087,.125,.014,.125,-.061)
 dripShape.bezierCurveTo(.125,-.215,-.125,-.215,-.125,-.061)
 dripShape.bezierCurveTo(-.125,.024,-.045,.078,0,.17)
 const cluster=group(pot),waterDots=[],deepBlue=flat(0x26afff)
 const dripGeometry=new T.ShapeGeometry(dripShape)
 for(let i=0;i<19;i++){
  const d=mesh(cluster,dripGeometry,i%2?dropColor:deepBlue,0,0,1.526)
  waterDots.push(d)
 }
 const puddle=shadow(pot,1.39,3.1,.14,1.02,.86,0x4acfff,.82)
 let wet=.5,tip=0,prev=0,sample=1,age=9,flow=0
 const wetColor=new T.Color(0x3b211d)
 const star=new T.Shape()
 for(let i=0;i<8;i++){
  const a=i*PI/4,r=i%2?.31:1
  if(i)star.lineTo(r*Math.sin(a),r*Math.cos(a))
  else star.moveTo(0,1)
 }
 const sparkle=new T.ShapeGeometry(star),gold=flat(0xffeb53),pearls=flat(0xfffff4)
 const pollen=Array.from({length:10},(_,i)=>mesh(root,sparkle,i%2?gold:pearls))
 return (t,state,dusk,progress,elapsed)=>{
  pollen.forEach((p,i)=>{
   p.visible=progress===3
   if(!p.visible)return
   const a=i*TAU/10+t*.33,u=(elapsed*.86+i*.27)%1,r=1.49+u*.95
   p.position.set(Math.cos(a)*(r+.55),6.08+Math.sin(a)*(r+.38)*.89,1.04)
   p.scale.setScalar((.11+.12*(i%2))*Math.sin(u*PI));p.rotation.z=.28*Math.sin(t*3+i)
  })
  const dt=Math.max(0,Math.min(.12,t-prev));prev=t
  const selected=state.sample??1
  if(sample!==selected){
   sample=selected;age=0
  }
  age+=dt
  const lift=Math.sin(Math.min(1,age/.93)*PI)**2
  probe.position.y=3.53+lift*1.91
  probe.rotation.z=lift*.209*Math.cos(age*6.8)
  wires.scale.y=1+lift*1.48
  pot.position.x=-.25+Math.sin(age*8.4)*lift*.48
  pot.rotation.y=.117*lift
  dots.forEach((d,i)=>d.material.color.setHex(i===sample?[0xffae26,0x59ff93,0x26dafa][i]:0x425772))
  if(age>.29)wet+=((state.position??state.score)/100-wet)*(1-Math.exp(-dt*6.3))
  tip+=((state.pouring?1:0)-tip)*(1-Math.exp(-dt*8))
  flow=state.pouring?1:Math.max(0,flow-dt*.81)
  dirt.color.setHex(0xdf9f61).lerp(wetColor,wet)
  puddle.visible=wet>.67;puddle.scale.setScalar(Math.max(.001,(wet-.67)*3.67))
  waterDots.forEach((d,i)=>{
   const u=(i*.619+t*(.063+.22*flow))%1
   d.visible=i<wet*18+flow*4
   d.position.x=-2.34+(i*1.742)%4.78+.055*Math.sin(15*u+i)
   d.position.y=2.42-u*1.66
   d.scale.setScalar((.78+.24*Math.cos(i))*(.44+.56*Math.sin(PI*u)))
  })
  const health=1-Math.abs(wet-.5)*2
  signal.color.setHex(state.green?0x39ff83:state.red?0xff2915:0x334453)
  stem.rotation.z=.046*Math.sin(1.65*t)-(.96-health)*.18
  stem.scale.y=.825+health*.175
  flower.rotation.x=-.24+.34*(1-health)
  flower.rotation.z=Math.sin(1.27*t)*.1
  flower.scale.setScalar(.934+.093*health+.031*Math.sin(t*2.2)+lift*.094)
  eyes.scale.y=1-.92*Math.max(0,1-Math.abs(t%3.8-3.5)*9)
  const thirstyOrWet=state.score<state.low||state.score>state.upper
  smile.rotation.z=thirstyOrWet?PI:0;smile.position.y=thirstyOrWet?-.386:0
  foliage.forEach((m,i)=>m.rotation.z=(i%2?1:-1)*(-.22+.7*health+.072*Math.sin(t*2+i)))
  bee.position.set(2.79+.472*Math.sin(t*1.07)-tip*4.82,
   5.98+.554*Math.sin(t*1.83)+Math.sin(tip*2.45)*1.99,.94+.212*Math.cos(t))
  bee.rotation.z=.135*Math.cos(t*2)
  wings.forEach((m,i)=>m.rotation.z=(i?1:-1)*(.66+.55*Math.sin(t*19)))
  pour.rotation.z=.18+tip*.885;pour.position.y=1.69+tip*4.31+.09*Math.sin(t*2);pour.position.x=3.96-tip*.65
  if(tip<=.69){
   if(drops[0].visible)for(const d of drops)d.visible=false
   return
  }
  const angle=pour.rotation.z
  const x=pour.position.x-2.05*Math.cos(angle)-1.18*Math.sin(angle)
  const y=pour.position.y-2.05*Math.sin(angle)+1.18*Math.cos(angle)
  for(let i=0;i<drops.length;i++){
   const d=drops[i],u=(t*2+i*.0625)%1
   d.visible=true;d.position.set(x+.16*Math.sin(i*37)-u*.25,y-(y-3.1)*u*u,1.23+Math.cos(i)*.16)
  }
 }
}
export function createWorld(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(1.75,devicePixelRatio))
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-8,8,6,-6,.1,150)
 const daylight=new T.HemisphereLight(0xfffbf3,0xb5d5ff,2.02);scene.add(daylight)
 const sun=new T.DirectionalLight(0xffedcb,2.17);sun.position.set(-7,12,6);scene.add(sun)
 const hills=group(scene)
 for(let i=-9;i<=9;i++){
  const h=1.7+rnd()*2.02
  ball(hills,i*3.45,-1.65,-15-rnd()*3,3.92,h,3.71,i%2?0x64aec9:0x6fb3cd,1)
 }
 bake(hills)
 const clouds=[]
 for(let i=0;i<12;i++){
  let cloud=group(scene,(i%6-2.5)*4.58,2.61+Math.floor(i/6)*2.23+rnd()*1.2,-8-rnd()*3.4)
  for(let j=-2;j<=2;j++)ball(cloud,j*.43,-Math.abs(j)*.098,0,.68,.23+(2-Math.abs(j))*.21,.49,0xfffcf2,1)
  bake(cloud);clouds.push(cloud)
 }
 const {sky,uniforms}=skyDome(scene),anchors=[{},{}]
 const worlds=[group(scene),group(scene)],draw=[coast(worlds[0],anchors[0]),garden(worlds[1],anchors[1])]
 const fog=new T.Fog(0xbdefff,25,41);scene.fog=fog
 let yaw=0,pitch=.28,scale=1,w,h,span,dx,dy,from=null,drag=false,goal=.28
 let dirty=true
 function resize(){
  dirty=true
  w=canvas.clientWidth;h=canvas.clientHeight
  if(!w||!h)return
  renderer.setSize(w,h,false)
  const view=document.querySelector('#playArea').getBoundingClientRect(),full=canvas.getBoundingClientRect()
  uniforms.frame.value.set((view.x-full.x)/w,(view.y-full.y)/h,view.width/w,view.height/h)
  uniforms.aspect.value=view.width/view.height
  dx=(view.x+view.width*.5-full.x-w*.5)
  dy=(view.y+view.height*.5-full.y-h*.5)
  span=Math.max(11.92*w/view.width,9.03*w/view.height)
 }
 const observer=new ResizeObserver(resize)
 observer.observe(document.querySelector('#playArea'));observer.observe(canvas)
 function reset(){yaw=0;pitch=goal;scale=1;resize()}
 function zoom(v){scale=Math.max(.72,Math.min(1.65,scale*v));dirty=true}
 const pointers=new Map()
 const distance=([a,b])=>Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))
 let pinch=1
 canvas.style.touchAction='none'
 canvas.onpointerdown=e=>{
  if(e.button!==0||pointers.size>=2)return
  pointers.set(e.pointerId,e);canvas.setPointerCapture(e.pointerId)
  drag=pointers.size===2
  if(drag)pinch=distance(pointers.values())
  else from=[e.clientX,e.clientY,yaw,pitch]
 }
 canvas.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,e)
  if(pointers.size===2){
   const d=distance(pointers.values());zoom(d/pinch);pinch=d;return
  }
  const x=e.clientX-from[0],y=e.clientY-from[1]
  if(Math.abs(x)+Math.abs(y)>5)drag=true
  if(!drag)return
  dirty=true
  yaw=Math.max(-.54,Math.min(.54,from[2]-x*.005))
  pitch=Math.max(.14,Math.min(.65,from[3]+y*.003))
 }
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>{
  if(!pointers.delete(e.pointerId))return
  if(pointers.size){
   const p=pointers.values().next().value
   from=[p.clientX,p.clientY,yaw,pitch];return
  }
  if(last>=0&&from&&!drag&&e.type==='pointerup'){
   const ray=new T.Raycaster(),bounds=canvas.getBoundingClientRect()
   ray.setFromCamera(new T.Vector2((e.clientX-bounds.x)/w*2-1,1-2*(e.clientY-bounds.y)/h),cam)
   const hits=ray.intersectObject(worlds[last])
   for(const hit of hits){
    let obj=hit.object
    while(obj&&!obj.name)obj=obj.parent
    if(obj){canvas.dispatchEvent(new CustomEvent('tapworld',{detail:obj.name}));break}
   }
  }
  from=null
 }
 let last=-1,mood=0,lastTime=-1,lastWeather,lastLamp
 const stormFog=new T.Color(0x7883aa),darkFog=new T.Color(0x475895),sunset=new T.Color(0xffae76)
 const moonlight=new T.Color(0xa9ceff),cloudNight=new T.Color(0x485581),warmCloud=new T.Color(0xffad8c)
 let lastTick=0,dusk=0,progress=-1,elapsed=0
 const point=new T.Vector3()
 function project(name){
  const anchor=anchors[last]?.[name]
  if(!anchor||!w||!h)return null
  point.setFromMatrixPosition(anchor.matrixWorld).project(cam)
  return {x:(point.x+1)*w*.5,y:(1-point.y)*h*.5}
 }
 function render(t,state){
  let k=state.soil?1:0
  if(last!==k){goal=k?.244:.28;reset();last=k;progress=-1;dusk=+!!(!k&&state.night)}
  if(!w||!h)return
  const night=+!!(!k&&state.night),mission=state.mission??-1
  const now=performance.now()*.001,step=Math.min(.08,now-lastTick);lastTick=now
  if(mission!==progress){progress=mission;elapsed=0;dirty=true}
  else elapsed+=step
  if(!dirty&&!k&&dusk===night&&elapsed>2.1&&t===lastTime&&state.weather===lastWeather&&state.lamp===lastLamp)return
  dusk+=Math.sign(night-dusk)*Math.min(Math.abs(night-dusk),step*.72)
  const warm=4*dusk*(1-dusk)
  if(lastTime===t)mood=k?0:state.weather/2
  dirty=false;lastTime=t;lastWeather=state.weather;lastLamp=state.lamp
  worlds[0].visible=!k;worlds[1].visible=!!k;hills.visible=!k
  const target=k?3.59:2.91
  const size=(k?span*1.043:span)/scale,px=size/w
  cam.left=-size/2-dx*px;cam.right=cam.left+size;cam.top=h*px/2+dy*px;cam.bottom=cam.top-h*px
  cam.position.set(22*Math.sin(yaw)*Math.cos(pitch),target+22*Math.sin(pitch),22*Math.cos(yaw)*Math.cos(pitch));cam.lookAt(0,target,0)
  cam.updateProjectionMatrix()
  mood+=((k?0:state.weather/2)-mood)*.074
  sky.visible=!k;uniforms.dusk.value=dusk;uniforms.storm.value=mood;uniforms.clock.value=t
  daylight.intensity=(2.02-mood*.76)*(1-dusk*.46)
  sun.intensity=(2.15-mood*1.25)*(1-dusk*.43)
  daylight.color.setHex(0xfffbf3).lerp(moonlight,dusk)
  sun.color.setHex(0xffedcb).lerp(moonlight,dusk).lerp(sunset,warm)
  fog.color.setHex(k?0xfff2bd:0xbbecfc).lerp(stormFog,mood).lerp(darkFog,dusk).lerp(warmCloud,warm*.78)
  clouds.forEach((c,i)=>{
   c.visible=!k&&i!==2&&i!==7&&i!==8
   c.position.x=(i%6-2.5)*4.58+Math.sin(t*.22+i)*1.13
   c.children[0].material.color.setScalar(1-mood*.57).lerp(cloudNight,dusk*.86).lerp(warmCloud,warm*.66)
  })
  draw[k](t,state,dusk,progress,elapsed,step);renderer.render(scene,cam)
 }
 return {reset,resize,zoom,render,project}
}

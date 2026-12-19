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
 let table=group(root)
 for(let z=-8;z<12;z++)box(table,0,-.27,z*1.1,44,.48,1.092,z%2?0xf1b575:0xf9c88c)
 for(let i=-13;i<14;i++){
  box(table,i*1.07,.83,-7.4,.87,3,.14,white);tube(table,i*1.07,2.52,-7.4,.03,.58,.42,white,4).rotation.y=PI/4
  ball(table,i*1.22,.46,-5.25,1.32,1.32+rnd(),1.4,i%2?0x6eba46:0x7ccc59)
  if(Math.abs(i)>=3){
   const blossom=group(table,i*1.22,1.16+.33*Math.cos(i*7),-4.09)
   for(let j=0;j<5;j++)ball(blossom,.138*Math.cos(j*TAU/5),.138*Math.sin(j*TAU/5),0,.11,.11,.079,i%2?white:0xff93a4,0)
   ball(blossom,0,0,.08,.1,.1,.07,yellow,0)
  }
 }
 box(table,0,1.22,-7.51,40,.31,.2,white)
 bake(table)
 let pot=group(root,-.55,0,.12),shell=group(pot)
 shadow(pot,0,.008,0,3.01,2.42)
 tube(shell,0,1.14,0,2.37,1.81,2.24,0xd35d32,32)
 tube(shell,0,2.26,0,2.53,2.5,.5,0xf67c45,32)
 tube(shell,0,1.92,0,2.36,2.35,.11,0xffca75,32)
 tube(shell,0,.13,0,1.87,1.89,.19,0xc45432,32)
 for(let i=0;i<12;i++){
  const a=i*TAU/12
  const m=group(shell,2.11*Math.sin(a),1.23,2.11*Math.cos(a));m.rotation.y=a
  ball(m,0,0,.02,.18,.28,.053,0xffb864,1).rotation.x=.23
 }
 const dirt=new T.MeshStandardMaterial({flatShading:true})
 tube(pot,0,2.49,0,2.31,2.33,.13,dirt,32)
 for(let i=0;i<90;i++){
  const a=i*2.4,r=Math.sqrt(rnd())*2.12
  ball(shell,r*Math.cos(a),2.56,r*Math.sin(a),.11,.06+rnd()*.06,.09,i%3===0?0xad7956:0x714329,0)
 }
 for(let k of [-1,1])box(shell,-1.46+k*.158,2.94,.57,.139,.97,.15,0xbfc9d0)
 box(shell,-1.46,3.66,.57,.64,.56,.22,navy)
 for(let k of [-1,1])path(shell,[[-1.46+k*.14,3.87,.57],[-1.55,4.38+k*.15,.57],[-2.8,4.05+k*.15,.72],[-3.38,2.38+k*.14,1],[-3.72,1.37+k*.21,1.06]],.052,k===1?red:navy)
 box(shell,-3.76,.93,1,1.1,1.8,.32,0x0a6fb0)
 box(shell,-3.76,.49,1.18,.71,.4,.14,navy)
 for(let i=0;i<4;i++)box(shell,-4.17+i*.24,.15,1.24,.12,.28,.15,0xdccb7a)
 const signal=flat(0x29ff96)
 anchors.sensor=ball(pot,-3.76,1.34,1.21,.281,.281,.148,signal)
 ring(shell,-3.76,1.34,1.21,.32,.056,white).rotation.x=0
 bake(shell)
 let stem=group(pot,.18,2.57,0)
 path(stem,[[0,0,0],[.11,1,0],[-.18,1.81,0],[-.08,2.94,0]],.105,0x559c29)
 const foliage=[]
 for(let i=0;i<6;i++){
  let side=i%2?1:-1
  let leaf=group(stem,.13*Math.cos(i),.47+.252*i,0);leaf.rotation.y=.42*Math.sin(i*3.5)
  let blade=group(leaf);blade.scale.x=side
  ball(blade,.86,0,0,.93,.27,.56,[0x429926,0x5bb428,0x75cd34][i%3],2)
  path(blade,[[.01,0,.08],[.6,.16,.35],[1.14,.15,.4],[1.71,.03,.15]],.023,0xb2df4e)
  bake(blade)
  blade.scale.set(side*(1-i*.043),1,1)
  foliage.push(leaf)
 }
 const flower=group(stem,-.07,3,.11),head=group(flower),eyes=group(flower,0,.06,.394)
 for(let i=0;i<11;i++){
  const a=i*TAU/11
  ball(head,.64*Math.sin(a),.64*Math.cos(a),0,.26,.46,.18,i%2?0xffb312:0xffd02d).rotation.z=-a
 }
 ball(head,0,0,.08,.56,.56,.32,0xa95325,2)
 for(let side of [-1,1]){
  ball(head,.312*side,-.066,.346,.095,.054,.026,0xff8964)
  ball(eyes,.19*side,0,0,.074,.105,.044,0x20192c)
  ball(eyes,.18*side,.044,.037,.028,.033,.027,white)
 }
 bake(head);bake(eyes)
 const smile=path(flower,[[-.144,-.116,.401],[0,-.194,.4],[.144,-.116,.401]],.024,navy)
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
 shadow(root,3.7,.01,1.24,1.3,.85)
 can.name="can";pot.name="plant"
 const dropColor=flat(0x28b8ff)
 const drops=Array.from({length:16},()=>ball(root,0,0,0,.074,.137,.074,dropColor,1))
 const puddle=shadow(pot,.91,2.62,.67,.94,.76,0x61d4ef,.77)
 let wet=.5,tip=0,prev=0
 const wetColor=new T.Color(0x412117)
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
   p.position.set(-.46+Math.cos(a)*r,5.47+Math.sin(a)*r*.79,1.04)
   p.scale.setScalar((.11+.12*(i%2))*Math.sin(u*PI));p.rotation.z=.28*Math.sin(t*3+i)
  })
  let dt=Math.min(.12,t-prev);prev=t
  wet+=(state.score/100-wet)*(1-Math.exp(-dt*5))
  tip+=((state.pouring?1:0)-tip)*(1-Math.exp(-dt*8))
  dirt.color.setHex(0xd49a64).lerp(wetColor,wet)
  puddle.visible=wet>.66;puddle.scale.setScalar(Math.max(.001,(wet-.66)*3))
  const health=1-Math.abs(wet-.5)*2
  signal.color.setHex(state.green?0x39ff83:state.red?0xff2915:0x334453)
  stem.rotation.z=.051*Math.sin(1.65*t)+(.92-health)*.27
  stem.scale.y=.78+health*.26
  flower.rotation.x=-.33+.49*(1-health)
  flower.scale.setScalar(.98+.25*health)
  eyes.scale.y=1-.92*Math.max(0,1-Math.abs(t%3.8-3.5)*9)
  smile.rotation.z=health<.68?PI:0;smile.position.y=health<.68?-.32:0
  foliage.forEach((m,i)=>m.rotation.z=(i%2?1:-1)*(-.44+.96*health+.061*Math.sin(t*2+i)))
  pour.rotation.z=.24+tip*.82;pour.position.y=1.31+tip*4.05+.09*Math.sin(t*2);pour.position.x=3.76-tip*1.13
  if(tip<=.69){
   if(drops[0].visible)for(const d of drops)d.visible=false
   return
  }
  const angle=pour.rotation.z
  const x=pour.position.x-2.05*Math.cos(angle)-1.18*Math.sin(angle)
  const y=pour.position.y-2.05*Math.sin(angle)+1.18*Math.cos(angle)
  for(let i=0;i<drops.length;i++){
   const d=drops[i],u=(t*2+i*.0625)%1
   d.visible=true;d.position.set(x+.16*Math.sin(i*37)-u*.25,y-(y-2.62)*u*u,1.23+Math.cos(i)*.16)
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
  if(last!==k){goal=k?.39:.28;reset();last=k;progress=-1;dusk=+!!(!k&&state.night)}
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
  const target=k?2.94:2.91
  const size=span/scale,px=size/w
  cam.left=-size/2-dx*px;cam.right=cam.left+size;cam.top=h*px/2+dy*px;cam.bottom=cam.top-h*px
  cam.position.set(22*Math.sin(yaw)*Math.cos(pitch),target+22*Math.sin(pitch),22*Math.cos(yaw)*Math.cos(pitch));cam.lookAt(0,target,0)
  cam.updateProjectionMatrix()
  mood+=((k?0:state.weather/2)-mood)*.074
  sky.visible=!k;uniforms.dusk.value=dusk;uniforms.storm.value=mood;uniforms.clock.value=t
  daylight.intensity=(2.02-mood*.76)*(1-dusk*.46)
  sun.intensity=(2.15-mood*1.25)*(1-dusk*.43)
  daylight.color.setHex(0xfffbf3).lerp(moonlight,dusk)
  sun.color.setHex(0xffedcb).lerp(moonlight,dusk).lerp(sunset,warm)
  fog.color.setHex(0xbbecfc).lerp(stormFog,mood).lerp(darkFog,dusk).lerp(warmCloud,warm*.78)
  clouds.forEach((c,i)=>{
   c.visible=i!==2&&i!==7&&i!==8
   c.position.x=(i%6-2.5)*4.58+Math.sin(t*.22+i)*1.13
   c.children[0].material.color.setScalar(1-mood*.57).lerp(cloudNight,dusk*.86).lerp(warmCloud,warm*.66)
  })
  draw[k](t,state,dusk,progress,elapsed,step);renderer.render(scene,cam)
 }
 return {reset,resize,zoom,render,project}
}

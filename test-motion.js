const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const events=[]
function node(id){
 return {classList:{add(){},remove(){},toggle(){}},querySelector:()=>null,
 animate(frames,options){events.push([id,options.duration,frames]);return {cancel(){}}}}
}
const layer=node('cut'),app=node('main'),rail=node('rail'),disc=node('disc')
layer.firstElementChild=node('logo')
rail.insertAdjacentHTML=()=>{}
rail.querySelector=()=>disc
disc.firstElementChild=node('spin')
app.querySelector=x=>x==='.rail'?rail:null
const broadcast=node('broadcast'),brand=node('brand')
broadcast.querySelector=()=>brand
brand.querySelector=q=>node(q)
const ctx={document:{querySelector:id=>id==='#show-ident'?broadcast:id==='#app'?app:id==='#jaleoo-cut'?layer:node(id)},location:{pathname:'/',protocol:'http:',search:''},sessionStorage:{},localStorage:{},window:{matchMedia:()=>({matches:false})},URLSearchParams,scrollTo(){},performance,clearInterval,clearTimeout,setInterval(){},setTimeout(){}}
vm.createContext(ctx)
vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx)
assert(events.some(([id,ms])=>id==='broadcast'&&ms===2050),'Sin cortinilla al arrancar')
events.length=0
ctx.catalog()
assert(events.some(([id,ms])=>id==='cut'&&ms===500))
vm.runInContext('backwards=true;homeScreen()',ctx)
const cuts=events.filter(([id])=>id==='cut')
assert.notEqual(cuts[0][2][0].transform,cuts[1][2][0].transform)

events.length=0
ctx.choose(-1)
assert(events.some(x=>x[0]==='cut'))
events.length=0
ctx.entry()
assert(events.some(x=>x[0]==='cut'),'Unirme a una sala sin telón')
events.length=0
ctx.catalog();ctx.choose(2);ctx.catalog()
assert(!events.some(x=>x[0]==='cut'))
for(const mode of [0,-1]){
 for(let stage=0;stage<8;stage++){
  const s={mode,stage,code:String(mode),phase:stage===7?'select':stage===2?'bid':'ready',rev:1}
  events.length=0;ctx.onScene(s)
  assert.equal(events.filter(x=>x[0]==='broadcast'&&x[1]===2050).length,mode===-1&&stage>0?1:0)
  events.length=0
  for(const phase of ['ready','play','play','summary']){
   ctx.onScene({...s,phase,rev:++s.rev,q:String(s.rev)})
  }
  assert(!events.some(x=>['cut','broadcast'].includes(x[0])))
 }
}
console.log('OK: navegación selectiva y siete cambios de prueba')
// Vienen activadas: se ven aunque el equipo pida menos movimiento (Windows sin animaciones).
ctx.window.matchMedia=()=>({matches:true})
assert.equal(vm.runInContext('motionMode',ctx),'on')
events.length=0;ctx.homeScreen();ctx.catalog();ctx.homeScreen();ctx.entry()
assert.equal(events.filter(x=>x[0]==='cut').length,4)
for(const mode of ['auto','off']){
 vm.runInContext("motionMode='"+mode+"'",ctx)
 events.length=0;ctx.homeScreen();ctx.catalog()
 assert.equal(events.length,0,'Con '+mode+' y movimiento reducido no debe moverse')
}
// Con «Automáticas», las luces de la rueda se mueven aunque el sistema reduzca el movimiento. Solo las para «Desactivadas».
const css=fs.readFileSync(__dirname+'/studio.css','utf8')
const still=css.match(/@media\(prefers-reduced-motion:reduce\)\{\n([^\n]*animation:none[^\n]*)\n/)[1]
assert(still.split(',').every(part=>part.includes(':not(.home .logo *)')),'La rueda se para con el movimiento reducido')
assert(css.includes('html[data-motion=off] *,'))

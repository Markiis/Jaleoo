/* Barajas compartidas por las salas de un servidor o por el navegador local.
   Solo se guardan índices, nunca nombres ni respuestas de los jugadores. */
function makeLibrary(history={},save=()=>{},strict=false){
 function draw(list,key,avoid){
  const n=list.length
  let d=history[key]
  if(!d||d.n!==n||!Array.isArray(d.left)||!Array.isArray(d.recent))d=history[key]={n,left:[],recent:[]}
  if(!d.left.length)d.left=Array.from(list,(_,i)=>i)
  const choices=d.left.filter(i=>!d.recent.includes(i))
  const pool=choices.length?choices:d.left
  const allowed=avoid===undefined?pool:pool.filter(i=>list[i]!==avoid)
  const from=allowed.length?allowed:pool
  const i=from[Math.floor(Math.random()*from.length)]
  d.left.splice(d.left.indexOf(i),1)
  d.recent.push(i)
  if(d.recent.length>Math.floor(n/2))d.recent.shift()
  save(history)
  return list[i]
 }
 // Estimates for one object. Dimensions in cm, density in g/cm³.
 const objects=[
  ['🍽️','Mesa de comedor',110,10,75,75,(w,d,h)=>w*d*2.5+4*6*6*(h-2.5)+2*(w+d-24)*8*2],
  ['🚪','Armario de dos puertas',60,5,50,170,(w,d,h)=>1.6*(2*d*h+4*w*d+w*h)+.3*w*h+800],
  ['📚','Estantería abierta de cinco baldas',55,5,30,160,(w,d,h)=>1.8*(2*d*h+5*w*d)],
  ['🛏️','Mesilla con un cajón',35,3,36,48,(w,d,h)=>1.6*(2*d*h+3*w*d+w*16)+.45*w*h],
  ['☕','Mesa baja de salón',65,7,48,42,(w,d,h)=>w*d*2+4*5*5*h],
  ['🪑','Banco sin respaldo',75,8,36,45,(w,d,h)=>w*d*3+2*d*h*3],
  ['🖥️','Escritorio con patas cuadradas',90,8,60,74,(w,d,h)=>w*d*2.4+4*5*5*h],
  ['🪴','Jardinera vacía',45,6,30,30,(w,d,h)=>2*(w*d+2*(w+d-4)*h)],
  ['📦','Baúl vacío con tapa',55,6,40,45,(w,d,h)=>2*1.6*(w*d+w*h+d*h)],
  ['📺','Mueble de televisión abierto',90,10,42,45,(w,d,h)=>1.8*(3*w*d+3*h*d)],
  ['🧸','Caja de juguetes vacía',32,4,36,35,(w,d,h)=>1.2*(w*d+2*(w+d)*h)],
 ]
 const woods=[['pino',.50],['roble',.73],['abeto',.44],['haya',.70],['nogal',.64]]
 // Hollow, solid and filled objects. Each model has its own mass estimate.
 const other=[
  ['🐟','Acuario vacío de vidrio',35,5,24,32,(w,d,h)=>(w*d+2*h*(w+d))*.5*2.5],
  ['🏀','Pelota maciza de caucho',5,1,0,0,w=>Math.PI*w**3/6*1.1],
  ['🪞','Espejo sin marco',30,5,0.5,80,(w,d,h)=>w*d*h*2.5],
  ['🪴','Maceta cilíndrica de barro vacía',12,2,0,20,(w,d,h)=>Math.PI*(w*w/4+(w-1)*(h-1))*1.85],
  ['🧊','Bloque de hielo',12,3,18,14,(w,d,h)=>w*d*h*.917],
  ['🕯️','Vela cilíndrica de cera',4,1,0,12,(w,d,h)=>Math.PI*w*w/4*h*.91],
  ['🧳','Maleta rígida vacía con ruedas',32,2,22,50,(w,d,h)=>600+(w*d+w*h+d*h)*.48],
  ['📚','Libro de tapa dura',14,1,3,22,(w,d,h)=>w*d*h*.78],
  ['🧱','Baldosa de mármol',22,4,2,30,(w,d,h)=>w*d*h*2.7],
  ['🧘','Esterilla de yoga de caucho',54,2,.4,165,(w,d,h)=>w*d*h*.52],
  ['🧵','Alfombra de lana',70,10,0,110,(w,d,h)=>w*h*.24],
  ['🍉','Sandía redonda',15,1,0,0,w=>Math.PI*w**3/6*.96],
  ['🧀','Queso de bola entero',8,1,0,0,w=>Math.PI*w**3/6*1.07],
  ['⚫','Bola maciza de acero',2,1,0,0,w=>Math.PI*w**3/6*7.85],
  ['🥫','Lata de tomate llena',6,1,0,11,(w,d,h)=>Math.PI*(w*w/4*h*1.03+(w*h+w*w/2)*.16)],
  ['🧻','Rollo de papel de cocina',10,1,0,22,(w,d,h)=>Math.PI*w*w/4*h*.2],
  ['🪵','Tronco de roble seco',8,2,0,30,(w,d,h)=>Math.PI*w*w/4*h*.73],
  ['🏋️','Disco macizo de hierro',16,2,0,3,(w,d,h)=>Math.PI*w*w/4*h*7.2],
  ['🧼','Pastilla de jabón',5,1,3,8,(w,d,h)=>w*d*h*1.05],
  ['🧱','Ladrillo macizo de barro',18,1,5,11,(w,d,h)=>w*d*h*1.9],
  ['🍫','Tableta de chocolate',7,1,1,15,(w,d,h)=>w*d*h*1.3]
 ]
 function item(i,n){
  if(i>=11){
   const [icon,family,start,step,depth,height,volume]=other[i-11]
   const w=start+Math.floor(n/5)*step,h=height+(n%5)*Math.max(1,Math.round(height/10))
   const d=i===13||i===20?depth+n%5*.1:depth
   const size=!height?(w+(n%5)*.2).toLocaleString('es-ES')+' cm de diámetro':
    !depth&&i!==21?w+' cm de diámetro y '+h+' cm de alto':
    w+' × '+h+(d?' × '+Number(d.toFixed(1)).toLocaleString('es-ES'):'')+' cm'
   const g=volume(height?w:w+n%5*.2,d,h)
   return {icon,family,title:family+' · '+size,grams:Math.max(1,Math.round(g))}
  }
  const [icon,family,start,step,d,h,volume]=objects[i]
  const [wood,density]=woods[n%5],w=start+step*Math.floor(n/5)
  return {icon,family,title:family+' de '+wood+' · '+w+' cm de ancho, '+d+' de fondo y '+h+' de alto',grams:Math.round(volume(w,d,h)*density/10)*10}
 }
 function weight(){
  const i=draw(Array.from({length:objects.length+other.length},(_,j)=>j),'objectFamilies')
  return item(i,draw(Array.from({length:50},(_,j)=>j),'objectModel'+i))
 }
 if(!strict)return {draw,weight}
 const archive=history.archive??={}
 const sets=new Map()
 const normalize=x=>String(x).toLowerCase().normalize('NFC').replace(/[áéíóúü]/g,c=>'aeiouu'['áéíóúü'.indexOf(c)]).replace(/[¿?¡!.,\s\uFE0F]/g,'')
 function exhausted(){throw Object.assign(Error('Contenido agotado'),{empty:true})}
 function used(key){
  if(!sets.has(key))sets.set(key,new Set(archive[key]??=[]))
  return sets.get(key)
 }
 function reserve(key,value){
  if(used(key).has(value))return false
  used(key).add(value);archive[key].push(value);save(history);return true
 }
 function ids(key,x){
  if(key==='panelPair')return x.map(p=>normalize(p[1]))
  return [normalize(Array.isArray(x)?x[0]:x)]
 }
 function bucket(key){
  if(key.startsWith('rebus-'))return 'rebus'
  if(/^(questions|ladder-bank-)/.test(key))return 'trivia'
  return key
 }
 function available(list,key){
  const k=bucket(key),set=used(k)
  const old=history[key]
  if(key!=='mime'&&old?.n&&old.n<=list.length&&!old.imported&&!(key==='panelPair'&&old.n!==list.length)){
   old.imported=true
   for(let i=0;i<old.n;i++)if(!old.left.includes(i)||old.recent.includes(i))
    for(const id of ids(key,list[i]))reserve(k,id)
  }
  return list.filter(x=>ids(key,x).every(id=>!set.has(id)))
 }
 function unique(list,key,avoid){
  if(!/^(mime$|panelPair$|bidWords$|clueBag$|rebus-|questions\d|ladder-bank-|math\d|extra-)/.test(key))return draw(list,key,avoid)
  const left=available(list,key)
  if(!left.length)exhausted()
  const item=left[Math.floor(Math.random()*left.length)]
  for(const id of ids(key,item))reserve(bucket(key),id)
  return item
 }
 function newWeight(){
  for(let i=0;i<128;i++){
   const w=weight()
   if(w.family!==history.lastWeight&&reserve('weights',w.title)){
    history.lastWeight=w.family;save(history);return w
   }
  }
  for(let i=0;i<objects.length+other.length;i++)for(let n=0;n<50;n++){
   const w=item(i,n)
   if(reserve('weights',w.title)){history.lastWeight=w.family;save(history);return w}
  }
  exhausted()
 }
 return {draw:unique,weight:newWeight,reserve,available,exhausted,strict:true}
}
if(typeof module!=='undefined')module.exports=makeLibrary

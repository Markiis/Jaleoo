// Partida completa sin anfitrión: solo con las llaves de quienes juegan, cada paso desde una persona distinta.
const assert=require('node:assert/strict'),{randomUUID,randomInt}=require('node:crypto')
const {words,panels,mimeGroups}=require('./data'),createEngine=require('./engine')
const auction=require('./auction'),library=()=>require('./variety')({},()=>{},true)
const clock=Date.now;let skew=0
Date.now=()=>clock()+skew
const make=(mode,program)=>createEngine('123456',mode,{program,randomInt,randomUUID,addresses:()=>[],words,panels,mimeGroups,library:library(),auction})
function table(mode,program,n=4){
 const game=make(mode,program),keys=[]
 for(let i=0;i<n;i++)keys.push(game.action({op:'join',code:'123456',name:'P'+i,team:i%2}))
 const send=(key,op,extra={})=>game.action({op,code:'123456',key,rev:game.room.rev,...extra},false)
 return {game,keys,send,r:game.room}
}
function refused(t,key,op,extra){assert.throws(()=>t.send(key,op,extra),op)}

const t=table(-1,[0,1,2,3,4,5,6,9])
// Repartir, quitar y pausar siguen siendo de quien creó la sala. Sin llave no se toca nada.
for(const op of ['shuffle','move','remove','pause','reset'])refused(t,t.keys[0],op,{id:t.r.players[1].id})
refused(t,undefined,'start');refused(t,'inventada','start')
t.send(t.keys[3],'start')
const seen=new Set();let turn=0
while(t.r.phase!=='done'){
 assert(turn<400,'atascada en '+t.r.stage+' '+t.r.phase)
 const any=t.keys[turn++%4],{phase,stage}=t.r
 seen.add(stage+phase)
 const v=t.game.view(false,any,'123456');assert(v.lead&&!v.host)
 if(phase==='summary'){refused(t,'inventada','next');const rev=t.r.rev;t.send(any,'next');assert.throws(()=>t.send(t.keys[0],'next',{rev}),/ha cambiado/)}
 else if(phase==='select')t.send(any,'select',{p0:t.r.players[0].id,p1:t.r.players[1].id})
 else if(phase==='bid'){const a=t.r.game.a;t.send(a.reps[a.side].key,a.bid?'pass':'bid',{id:5})}
 else if(phase==='ready'){
  // Con el turno en marcha ya no se puede anular el de otra persona.
  if(stage===7||!seen.has('probado'+stage)){
   seen.add('probado'+stage)
   const who=stage===2?t.r.game.a.reps[t.r.game.a.side]:t.r.active
   t.send(who.key,'go');for(const k of t.keys)refused(t,k,'void')
   // La final no admite empate: acierta el primer equipo.
   if(stage===7&&t.r.side===0){const g=t.r.extra.g;t.send(who.key,'answer',{id:g.options.indexOf(g.answer)})}
   skew+=600000;t.game.expire();if(t.r.phase==='play'){skew+=600000;t.game.expire()}
  }else t.send(any,'void')
 }
 else if(phase==='cueDJ')t.send(any,'void')
 else{if(phase==='spinDJ')refused(t,any,'void');skew+=600000;t.game.expire()}
}
for(const i of [0,1,2,3,4,5,6,7,9])assert([...seen].some(x=>x===i+'summary'),'falta '+i)
refused(t,'inventada','reset');t.send(t.keys[2],'reset');assert.equal(t.r.phase,'lobby')

const spy=table(8,undefined,3)
spy.send(spy.keys[1],'start')
for(const k of spy.keys)spy.send(k,'seen')
refused(spy,'inventada','next');spy.send(spy.keys[2],'next');assert.equal(spy.r.phase,'vote')
for(const [i,k] of spy.keys.entries())spy.send(k,'vote',{id:spy.r.players[(i+1)%3].id})
assert.equal(spy.r.phase,'done');spy.send(spy.keys[0],'repeat');assert.equal(spy.r.phase,'roles')
console.log('OK: partidas completas sin anfitrión')

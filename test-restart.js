const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {spawn}=require('node:child_process'),{once}=require('node:events')
const assert=require('node:assert/strict')
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'jaleoo-restart-'))
for(const f of ['server.js','mdns.js','guard.js','tele.js','music.js','canciones.json','pistas-musica.json','rooms.js','engine.js','ladder.js','variety.js','auction.js','data.js','favicon.svg','qr'])fs.cpSync(path.join(__dirname,f),path.join(temp,f),{recursive:true})
let proc,url,port='0'
async function start(){
 proc=spawn(process.execPath,['server.js'],{cwd:temp,env:{...process.env,PORT:port,JALEOO_TEST:'0'},windowsHide:true})
 proc.stderr.on('data',b=>console.error(b.toString()))
 const out=String((await once(proc.stdout,'data'))[0])
 url=out.match(/http:\/\/127\.0\.0\.1:\d+/)[0]
 if(port!=='0')assert.equal(new URL(url).port,port)
 port=new URL(url).port
}
async function stop(){const end=once(proc,'exit');proc.kill();await end;proc=null}
async function post(data){
 const r=await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const v=await r.json();assert(!v.error,v.error);return v
}
{
 // Al reanudar tras un reinicio, el aviso de pista conserva el tiempo que le quedaba.
 const r={stage:9,phase:'hintDJ',end:Date.now()-5000,extra:{g:{hint:1}},rev:0}
 require('./rooms')(null).resume({game:{room:r},savedAt:Date.now()-9000})
 assert(r.end>Date.now()+3000)
}
async function main(){
 await start()
 assert.equal((await fetch(url+'/favicon.svg')).status,200)
 const games=[]
 for(const mode of [-1,0,1,2,3,4,5,6,7,8]){
  const {code,admin}=await post({op:'create',mode})
  const keys={}
  for(let i=0;i<(mode===8?3:2);i++){
   const name='P'+i
   keys[name]=(await post({code,op:'join',name,team:i%2})).key
  }
  const host=async(op,fields={})=>post({admin,code,op,rev:(await post({admin,code})).rev,...fields})
  let s=await host(mode===8?'start':'practice')
  if(mode===7)s=await host('select',{p0:s.players[0].id,p1:s.players[1].id})
  const key=keys[s.active]||keys.P0
  const player=async(op,fields={})=>post({code,key,op,rev:(await post({code,key})).rev,...fields})
  if(mode===2)await player('bid',{id:12})
  if(mode===5)await post({op:'watch',code})
  if(mode!==8)await player('go')
  if(mode===0||mode===2)await player('hit')
  if(mode===4)await player('hint')
  if(mode===6)await player('answer',{id:0})
  if(mode===8){
   for(const k of Object.values(keys))await post({op:'seen',code,key:k,rev:(await host()).rev})
   await host('next')
   await player('vote',{id:(await player()).voters[0].id})
  }
  const before=await player()
  assert(!['empty','paused','entry'].includes(before.phase))
  games.push({mode,code,host,player,before,admin,key})
 }
 await stop()
 await new Promise(resolve=>setTimeout(resolve,1150))
 await start()
 for(const {mode,code,host,player,before,admin,key} of games){
  assert.deepEqual(await post({op:'recoverable',code,admin}),{recoverable:true})
  assert.deepEqual(await post({op:'recoverable',code,key}),{recoverable:true})
  assert.deepEqual(await post({op:'recoverable',code}),{recoverable:false})
  // Reanuda cualquiera que juegue, pero no quien solo conoce el código.
  assert.equal((await post({op:'resume',code})).phase,'paused')
  const paused=await player()
  assert.equal(paused.phase,'paused')
  assert(!paused.word&&!paused.q&&!paused.role)
  assert.equal((await host()).phase,'paused')
  await (mode%2?host:player)('resume')
  const after=await player()
  for(const field of ['phase','active','me','mine','stage','word','q','options','score','scores','progress','scene','mask','item','bid','hits','hints','seen','role','voted','voters'])assert.deepEqual(after[field],before[field],mode+' '+field)
  if(before.ms)assert(Math.abs(after.ms-before.ms)<1200)
  if(mode===0||mode===2){
   const updated=await player('hit')
   if(mode===0)assert.equal(updated.score,20)
   else assert.equal(updated.hits,2)
  }
  if(mode===4)assert.equal((await player('hint')).hints,3)
  if(mode===6||mode===7)await player('answer',{id:1})
  console.log('OK',mode,after.phase)
 }
 // Borrar la sala quita su archivo del disco, también si estaba en pausa tras reiniciar.
 const file=g=>path.join(temp,'.jaleoo-rooms',g.code+'.bin')
 const close=async g=>{
  assert(fs.existsSync(file(g)))
  assert.equal((await post({op:'close',code:g.code,admin:g.admin})).closed,true)
  assert(!fs.existsSync(file(g)))
 }
 await close(games[0])
 await stop();await start()
 await close(games[1])
 assert.equal((await post({code:games[0].code,admin:games[0].admin})).phase,'entry')
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{
 if(proc)await stop()
 if(path.dirname(temp)===path.resolve(os.tmpdir())&&path.basename(temp).startsWith('jaleoo-restart-'))fs.rmSync(temp,{recursive:true,force:true})
})

const assert=require('node:assert/strict')
const port=3237
const server=require('node:child_process').spawn(process.execPath,['-e',"let offset=0; const real=Date.now;Date.now=()=>real()+offset;process.on('message',ms=>{offset+=ms;process.send('ok')});require('./server')"],{env:{...process.env,JALEOO_TEST:'1',PORT:port},stdio:['ignore','pipe','inherit','ipc']})
const step=ms=>new Promise(resolve=>{server.once('message',resolve);server.send(ms)})
const url='http://127.0.0.1:'+port
async function post(data){
 const r=await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const v=await r.json();assert(!v.error,JSON.stringify([v.error,data.op]));return v
}
async function run(mode,n,program){
 let s=await post({op:'create',mode,program})
 const {admin,code}=s,users={}
 assert(admin&&s.host)
 let expected
 const watch=async()=>{
  const w=await post({op:'watch',code,admin,key:users.P0})
  require('./test-studio')(w)
  assert.equal(w.phase,s.phase)
  assert.equal(w.count,s.players.length)
  assert.deepEqual(w.scores,s.scores)
  const safe='levels live phase mode names scores count ip teams winner stage active side round rounds seen voted hits bid misses ms revealed item clue level question hints totals points roundWinner sudden roundResult recap panel topic theme board caught decider opens solving star'.split(' ')
  if(w.reps){assert.equal(w.reps.length,2);assert(w.reps.every(n=>s.players.some(p=>p.name===n)));safe.push('reps')}
  if(w.stage===5&&w.phase==='ready')safe.push('memoryGuide','boardType')
  for(const k of Object.keys(w))assert(safe.includes(k),'Campo inesperado '+k)
  if(expected&&(w.stage!==expected.stage||w.phase==='done')){assert.deepEqual(w.scores,expected.scores);expected=null}
  if(w.phase==='summary')expected={stage:w.stage,scores:w.totals||w.scores}
  if(w.totals)assert(w.totals.length===2&&w.totals.every(Number.isFinite))
  if(w.phase==='summary'){
   if(w.stage===2)assert.equal(w.roundWinner,s.winner)
   else if(w.stage===3)assert.deepEqual(w.points,s.points)
   else if(!w.sudden)assert.equal(w.points[w.side],s.score)
  }
  if(w.phase==='done'&&w.mode===8)assert.equal(w.caught,s.spy.caught)
  else assert(!('caught' in w))
  assert.equal(w.decider,s.decider||undefined)
  assert.deepEqual(w.roundResult,s.roundResult)
  if(w.roundResult){
   assert.equal(w.phase,'summary')
   const {points,winner,credit}=w.roundResult
   assert.equal(winner,w.stage===2?s.winner:points[0]===points[1]?null:Number(points[1]>points[0]))
   if(w.stage!==2)assert.deepEqual(points,w.points)
   assert(credit.every(Number.isFinite))
  }
  if(w.recap){
   assert(w.phase==='summary'||w.phase==='done'&&w.mode===8)
   if(w.phase==='summary')assert.deepEqual(w.recap,s.recap)
   for(const x of w.recap)assert(x.solution!=null&&x.question!=null)
  }
  if(w.phase==='summary'&&w.points?.includes(null))assert(!w.recap&&!s.solution&&!s.log?.length)
  if(w.phase==='summary'&&w.points&&!w.points.includes(null))assert(Array.isArray(w.recap))
  if(w.phase==='play'&&w.stage===5)assert.equal(w.clue,s.q)
  if(w.phase==='ready'&&w.stage===5){assert(w.memoryGuide);assert.equal(w.memoryGuide,s.memoryGuide);assert.equal(w.boardType,s.boardType);assert(!w.board&&!w.clue&&!w.ms)}
  if(w.phase==='observe'){assert.equal(w.board.length,12);assert(!s.scene)}
  else assert(!w.board)
  if(w.panel)assert(w.phase==='play'&&w.panel.includes('_'))
  if(w.clue!=null)assert(w.phase==='play'&&[4,5,6,7].includes(w.stage)&&w.clue===s.q)
  if(w.item!=null)assert.equal(w.item,s.item.title)
  if(w.mode===8)assert(!('winner' in w))
  if(w.phase==='done'&&w.mode!==8)assert.equal(w.winner,s.winner??(s.scores[0]===s.scores[1]?null:Number(s.scores[1]>s.scores[0])))
 }
 await watch()
 assert((await (await fetch(url+'/plato?sala='+code)).text()).includes('Pantalla completa'))
 if(s.ips.length)assert((await(await fetch(url+'/qr?ip='+s.ips[0]+'&sala='+code)).text()).includes('<svg'))
 for(let i=0;i<n;i++){
  const name='P'+i
  const p=await post({op:'join',name,team:i%2,code})
  users[name]=p.key;assert(p.me&&!p.host)
 }
 const host=async(op,extra={})=>s=await post({admin,code,op,rev:s.rev,...extra})
 const player=async(name,op,extra={})=>post({code,op,key:users[name],rev:s.rev,...extra})
 await host();await host(n===2?'practice':'start')
 let seen=new Set(),turn=0
 while(s.phase!=='done'&&++turn<500){
  await watch();seen.add(s.stage)
  if(s.phase==='summary'||s.phase==='debate'){await host('next');continue}
  if(s.phase==='roles'||s.phase==='vote'){
   for(const name of Object.keys(users)){
    const v=await player(name)
    if(s.phase==='roles'){assert(v.role&&!s.role);await player(name,'seen')}
    else await player(name,'vote',{id:v.voters[0].id})
    await host()
   }
   continue
  }
  if(s.phase==='select'){await host('select',{p0:s.players[0].id,p1:s.players[1].id});continue}
  if(s.phase==='observe'){assert(!(await player(s.active)).scene);await step(20001);await host();continue}
  const name=s.active
  const p=await player(name)
  assert(p.mine)
  if(s.phase==='bid'){
   assert.equal(p.list.length,12);assert(!s.list)
   if(n>2)assert(!(await player(Object.keys(users).find(k=>!s.reps.includes(k)))).list)
   await player(name,'bid',{id:12})
  }else if(s.phase==='ready'){
   if(s.stage===5){await step(5000);assert.equal((await player(name)).tv,false);await assert.rejects(player(name,'go'),/plató/);await post({op:'watch',code,visible:false});assert.equal((await player(name)).tv,false);await post({op:'watch',code})}
   await player(name,'go')
  }
  else if(s.stage===0||s.stage===2){
   assert(!s.word&&p.word);await player(name,'hit')
  }else if(s.stage===1)await player(name,'solve',{guess:require('./data').panels.find(x=>x[0]===p.topic)[1]})
  else if(s.stage===3){assert(!s.est&&!s.item.grams);await player(name,'answer',{guess:50})}
  else if(s.stage===4&&p.hints<3)await player(name,'hint')
  else if(s.stage===4)await player(name,'answer',{guess:'no'})
  else if(s.stage===7&&!p.tie)await step(120001)
  else await player(name,'answer',{id:'0'})
  await host()
 }
 await watch();assert.equal(s.phase,'done')
 assert.equal(seen.size,mode===-1?(program?program.length+1:8):1)
 if(mode===8)assert(s.spy)
 if(mode!==-1){await host('repeat');assert.notEqual(s.phase,'done')}
 console.log('OK',mode,n,'jugadores',seen.size,'pruebas')
}
async function main(){
 for(const mode of [0,2,5,7]){
  const {code,admin}=await post({op:'create',mode})
  const keys={}
  for(let team=0;team<2;team++)keys['T'+team]=(await post({code,op:'join',name:'T'+team,team})).key
  let v=await post({code,admin})
  const send=async(op,fields={})=>v=await post({op,code,admin,rev:v.rev,key:keys[v.active],...fields})
  await send('practice')
  if(mode===7)await send('select',{p0:v.players[0].id,p1:v.players[1].id})
  if(mode===2)await send('bid',{id:12})
  if(mode===5)await post({op:'watch',code})
  await send('go')
  if(mode===5){
   await step(20001)
   assert.equal((await post({code,op:'watch'})).phase,'play')
  }
  await step(120001)
  const w=await post({code,op:'watch'})
  assert.equal(w.phase,'summary')
  assert.deepEqual(await post({code,op:'watch'}),w)
  const end=await post({code,admin})
  assert.equal(end.phase,'summary')
  assert.deepEqual(w.scores,end.scores)
 }
 console.log('OK: solo el plató conectado, sin doble puntuación')
 for(const path of ['/','/local.html','/studio.css','/app.js','/manifest.webmanifest','/sw.js','/jaleoo-192.png','/jaleoo-512.png','/archivo.woff2'])assert.equal((await fetch(url+path)).status,200)
 const a=await post({op:'create',mode:-1}),b=await post({op:'create',mode:3})
 assert.notEqual(a.code,b.code)
 const p=await post({op:'join',code:a.code,name:'Test'})
 assert.equal((await post({code:b.code,admin:b.admin})).players.length,0)
 assert.equal((await post({code:a.code,admin:b.admin})).host,false)
 await post({code:a.code,op:'leave',key:p.key})
 assert.equal((await post({code:a.code,admin:a.admin})).players.length,0)
 console.log('OK: salas independientes y salida')
 await run(-1,4,[2,5]);await run(-1,6,[3,4]);await run(-1,8,[0,1]);await run(-1,10,[6]);await run(-1,2);await run(-1,5)
 for(let m=0;m<9;m++)await run(m,m===8?3:2)
}
server.stdout.once('data',()=>main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill()))

const assert=require('node:assert/strict')
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const child=spawn(process.execPath,['server.js'],{cwd:__dirname,env:{...process.env,PORT:'0',JALEOO_TEST:'1'},windowsHide:true})
async function run(){
 const url=String((await once(child.stdout,'data'))[0]).match(/http:[^\s]+/)[0]
 async function post(data){
  const res=await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  assert.equal(res.headers.get('cache-control'),'no-store')
  const s=await res.json()
  assert(!s.error,s.error)
  return s
 }
 const rooms=await Promise.all([0,1,2].map(async room=>{
  const {code,admin}=await post({op:'create',mode:0})
  const players=await Promise.all(Array.from({length:6},(_,j)=>post({op:'join',name:'Sala'+room+'-'+j,team:j%2,code})))
  let s=await post({admin,code})
  assert.equal(s.players.length,6)
  assert(s.players.every(p=>p.name.startsWith('Sala'+room+'-')))
  const host=async op=>s=await post({op,admin,code,rev:s.rev})
  await host('start')
  const played=new Set()
  for(let turn=0;turn<6;turn++){
   played.add(s.active)
   const key=players.find(p=>p.me===s.active).key
   for(const op of ['go',...Array(room+turn+1).fill('hit'),...Array(9-room-turn).fill('skip')]){
    s=await post({code,key,op,rev:s.rev})
    const clients=await Promise.all([...players.map(p=>post({code,key:p.key})),post({code,op:'watch'})])
    for(const v of clients){
     assert.deepEqual(v.scores,s.scores)
     assert.equal(v.phase,s.phase)
     assert.equal(v.active,s.active)
     if(!v.mine)assert(!v.word)
    }
   }
   await host('next')
  }
  assert.equal(played.size,6);assert.equal(s.phase,'done')
  assert.deepEqual(s.scores,[10*(room+3),10*(room+4)])
  return code
 }))
 assert.equal(new Set(rooms).size,3)
 console.log('OK: tres salas simultáneas, 18 jugadores y tres platós')
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>child.kill())

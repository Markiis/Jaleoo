const assert=require('node:assert/strict')
const {spawn}=require('node:child_process'),{once}=require('node:events')
const songs=require('./canciones.json')
assert.equal(new Set(songs.map(x=>x[0])).size,songs.length)
assert(songs.every(([id,name,artist])=>/^[\w-]{11}$/.test(id)&&name&&artist))
const proc=spawn(process.execPath,['-e',"let t=0;const now=Date.now;Date.now=()=>now()+t;process.on('message',ms=>{t+=ms;process.send('ok')});require('./server')"],{cwd:__dirname,env:{...process.env,PORT:'0',JALEOO_TEST:'1'},windowsHide:true,stdio:['ignore','pipe','inherit','ipc']})
async function run(){
 const root=String((await once(proc.stdout,'data'))[0]).trim().split(' ')[1]
 assert.equal((await fetch(root+'/dj')).status,200)
 const step=async ms=>{proc.send(ms);await once(proc,'message')}
 const post=async data=>(await fetch(root+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})).json()
 for(const mode of [9,-1,9]){
  const {code,admin}=await post({op:'create',mode,program:[9]})
  const keys={}
  const host=()=>post({code,admin})
  const watch=async()=>{const v=await post({code,op:'watch'});require('./test-studio')(v);return v}
  const player=name=>post({code,key:keys[name]})
  let s
  for(let i=0;i<5;i++){
   const name='P'+i
   keys[name]=(await post({code,op:'join',team:i%2,name})).key
   if(i===1)assert((await post({code,admin,rev:(await host()).rev,op:'practice'})).error)
  }
  s=await host()
  const send=async(op,user,id)=>{
   const v=await post({code,op,id,rev:s.rev,...(user?{key:keys[user]}:{admin})})
   assert(!v.error,op+' '+v.error);s=await host()
  }
  await send('start')
  const seen=new Set(),reps=new Set(),djs=new Set()
  const turns={}
  for(let round=0;round<6;round++){
   assert.equal(s.phase,'spinDJ')
   assert.equal(new Set(s.reps.concat(s.djs)).size,4)
   for(const name of s.reps){reps.add(name);turns[name]=(turns[name]||0)+1}
   for(const name of s.djs)djs.add(name)
   await step(5001);s=await host()
   let [a,b]=s.reps,[c,d]=s.djs
   if(round===0){
    await send('swapDJ',s.djs[s.loader])
    await send('changeDJ',s.djs[s.loader])
    await step(5100);s=await host()
   }
   const loader=s.djs[s.loader]
   const {title,video}=await player(loader)
   assert(video&&title&&!seen.has(video));seen.add(video)
   assert.equal((await player(s.djs[1-s.loader])).title,title)
   assert(!(await player(s.djs[1-s.loader])).video)
   for(const v of [s,await watch(),...await Promise.all(Object.keys(keys).filter(n=>n!==c&&n!==d).map(player))]){
    for(const k of ['title','artist','video','song','recap','clue','theme'])assert(!(k in v))
   }
   assert((await post({code,key:keys[a],op:'playingDJ',rev:s.rev})).error)
   await send('playingDJ',loader)
   assert((await post({code,key:keys[c],op:'buzzDJ',rev:s.rev})).error)
   if(round%3===2){
    await send('buzzDJ',a)
    await step(10001);s=await host()
    await step(40001);s=await host()
    assert(s.bounce)
    await send('voteDJ',loader,0)
    assert.equal(s.hintNo,1);assert.equal(s.reward,40)
    assert.equal(s.phase,'hintDJ');assert(s.ms>3500&&s.ms<=5000)
    assert(!s.hintText&&!(await watch()).hintText)
    assert.equal((await player(loader)).video,video)
    await step(5001);s=await host()
    await send('playingDJ',loader)
    for(const reward of [40,25,15]){
     assert.equal(s.phase,'listenDJ');assert.equal(s.reward,reward)
     for(const v of [await watch(),await player(a),await player(b)]){
      assert(v.hintText&&!v.title&&!v.artist&&!v.video&&!v.recap)
     }
     await step(30001);s=await host()
     if(reward!==15){assert.equal(s.phase,'hintDJ');await step(5001);s=await host()}
    }
   }
   else{
    const responses=await Promise.all([a,b].map(n=>post({code,key:keys[n],op:'buzzDJ',rev:s.rev})))
    assert.equal(responses.filter(x=>x.error).length,1)
    s=await host()
    const first=s.reps[s.side],second=s.reps[1-s.side]
    assert.equal(s.phase,'listenDJ');assert(s.ms>8500&&s.ms<=10000)
    assert.equal((await watch()).side,s.side)
    await step(10001);s=await host()
    assert.equal(s.phase,'replyDJ');assert(s.ms>38500&&s.ms<=40000)
    assert((await post({code,key:keys[second],op:'voteDJ',id:100,rev:s.rev})).error)
    assert((await post({code,key:keys[s.djs[1-s.loader]],op:'voteDJ',id:100,rev:s.rev})).error)
    if(round%3===0){
     await send('voteDJ',loader,100)
     assert.equal(s.phase,'celebrateDJ')
     assert(s.ms>28500&&s.ms<=30000)
     assert(!(await watch()).recap)
     assert((await post({code,key:keys[second],op:'skipSongDJ',rev:s.rev})).error)
     await send('skipSongDJ',loader)
     assert.equal(s.roundResult.points[s.side],100)
    }else{
     await send('voteDJ',loader,0)
     assert(s.bounce&&s.reps[s.side]===second&&s.ms>38500)
     await send('voteDJ',loader,50)
     await step(30001);s=await host()
     assert.equal(s.roundResult.points[s.side],50)
    }
   }
   assert.equal(s.phase,'summary')
   assert.equal((await watch()).recap[0].solution,title)
   const scores=s.scores
   await send('next')
   assert.deepEqual(s.scores,scores)
  }
  assert.equal(djs.size,5);assert.equal(reps.size,5)
  assert(Object.values(turns).every(n=>n>=2),'Cada persona debe representar al menos dos veces')
  assert.equal(s.phase,mode===9?'done':'select')
  assert.equal(s.scores[0]+s.scores[1],50)
 }
 console.log('OK: DJ privados, cinco móviles, pulsación simultánea, canto y celebración, rebote y final')
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>proc.kill())

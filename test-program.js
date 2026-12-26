const assert=require('node:assert/strict')
const make=require('./engine')
const deps={...require('node:crypto'),...require('./data'),auction:require('./auction'),addresses:()=>[]}
for(const program of [[],[7],[8],[1,1],[1.5],[-1],['0']])assert.throws(()=>make('x',-1,{...deps,program}))
for(let mask=1;mask<256;mask++){
 const program=Array.from({length:7},(_,i)=>i).filter(i=>mask&(1<<i))
 const music=!!(mask&128);if(music)program.push(9)
 const {room:r,action,expire,view}=make('x',-1,{...deps,program})
 const send=(op,fields={})=>action({op,code:r.code,rev:r.rev,key:r.active?.key,...fields},true)
 send('join',{name:'Marcos',team:0});send('join',{name:'Eva',team:1})
 if(music){send('join',{name:'Leo',team:0});send('join',{name:'Ana',team:1});send('start')}else send('practice')
 const visited=new Set()
 let guard=0
 while(r.phase!=='done'&&++guard<400){
  visited.add(r.stage)
  const g=r.extra?.g
  if(r.phase==='summary')send('next')
  else if(r.phase==='select'){
   assert.throws(()=>send('select',{p0:r.teams[0][0].id,p1:'missing'}))
   assert.equal(g.finalists.length,0)
   send('select',{p0:r.teams[0][0].id,p1:r.teams[1][0].id})
  }
  else if(r.stage===9){
   if(r.phase==='spinDJ'){r.end=Date.now()-1;expire()}
   else if(r.phase==='cueDJ')send('playingDJ',{key:g.djs[g.loader].key})
   else if(r.phase==='listenDJ'&&g.side!=null){r.end=Date.now()-1;expire()}
   else if(r.phase==='listenDJ')send('buzzDJ',{key:g.reps[0].key})
   else if(r.phase==='replyDJ')send('voteDJ',{key:g.djs[g.loader].key,id:100})
   else if(r.phase==='celebrateDJ')send('skipSongDJ',{key:g.djs[g.loader].key})
  }
  else if(r.stage===2){
   const a=r.game.a
   send(r.phase==='bid'?'bid':r.phase==='ready'?'go':a.side?'skip':'hit',{id:12,key:a.reps[a.side].key})
  }
  else if(r.phase==='ready')send('go')
  else if(r.phase==='observe'){r.end=Date.now()-1;expire()}
  else if(!r.stage)send('hit')
  else if(r.stage===1)send('solve',{guess:r.side?'ZZZZZZZZZZZZZZZ':r.panel[1]})
  else if(r.stage===3)send('answer',{guess:g.item.grams})
  else if(r.stage===4)send('answer',{guess:g.answer})
  else send('answer',{id:(g.options.indexOf(g.answer)+(g.tie&&r.side===1?1:0))%4})
 }
 const end=view(true)
 assert.equal(end.phase,'done')
 assert.deepEqual([...visited],[...program,7])
 assert.deepEqual(end.breakdown.map(b=>b.stage),[...visited])
 assert.equal(Math.max(...end.scores),100*program.length+300)
 for(const i of [0,1])assert.equal(end.breakdown.reduce((sum,b)=>sum+b.points[i],0),end.scores[i])
}
for(let mask=0;mask<128;mask++){
 const selected=Array.from({length:7},(_,i)=>i).filter(i=>mask&(1<<i))
 const {room}=make('order',-1,{...deps,program:[9,...selected]})
 assert.deepEqual(room.program,[...selected,9,7])
}
console.log('OK: 255 selecciones, puntuaciones y orden de las pruebas')

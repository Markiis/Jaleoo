const assert=require('node:assert/strict')
const make=require('./engine')
const deps={...require('node:crypto'),...require('./data'),auction:require('./auction'),addresses:()=>[]}
let now=100000
Date.now=()=>now
function setup(mode,sizes=[3,5],program){
 const game=make('audit',mode,{...deps,program})
 const r=game.room
 function send(op,x={}){
  const key=r.stage===2?r.game.a.reps[r.game.a.side].key:r.active?.key
  game.action({key,op,rev:r.rev,code:r.code,...x},true)
 }
 sizes.forEach((size,team)=>{for(let j=0;j<size;j++)send('join',{name:team+'-'+j,team})})
 send(sizes[0]===1?'practice':'start')
 return {r,send,read:()=>game.view(true),wait:ms=>{now+=ms;game.expire()}}
}
for(const sizes of [[3,5],[2,3],[5,2]]){
 for(let stage=0;stage<=6;stage++){
  const {r,send,read,wait}=setup(stage,sizes)
  for(let run=0;run<2;run++){
   if(run)send('repeat')
   assert.deepEqual(r.breakdown,[])
   const rounds=Math.max(...sizes), sums=[0,0],credited=[0,0]
   for(let j=0;j<rounds;j++){
    const points=[0,0],seen=new Set()
    if(stage===2){
     const a=r.game.a
     assert.equal(a.winner,undefined)
     assert.deepEqual(a.reps.map(p=>p.name),sizes.map((n,t)=>t+'-'+j%n))
     send('bid',{id:12});send('go')
     const winner=(run+j)%2
     if(a.side===winner)for(let k=0;k<12;k++)send('hit')
     else send('skip')
     points[winner]=100
     assert.equal(read().roundResult.winner,winner)
    }else if(stage===1){
     const first=r.side,other=1-first
     assert.equal(read().active,first+'-'+j%sizes[first])
     send('go')
     const panel=r.panel[1],letter='A'
     send('spin')
     const value=r.value
     assert.throws(()=>send('spin'))
     assert.equal(r.value,value)
     const end=r.end
     assert.throws(()=>send('passPanel'))
     send('letter',{letter})
     assert.equal(r.side,first);assert.equal(r.end,end);assert(read().afterLetter)
     assert.throws(()=>send('spin'));assert.throws(()=>send('letter',{letter:'B'}))
     if(j===0)wait(30001)
     else send('passPanel')
     points[first]=Math.min(70,(panel.toUpperCase().normalize('NFD').split('A').length-1)*value)
     assert.equal(r.side,other)
     assert.equal(read().active,other+'-'+j%sizes[other])
     assert.equal(r.panel[1],panel);assert(!read().solution)
     if(j===0){wait(30001);wait(30001);assert.equal(r.reason,'stalled')}
     else{
      if(j%2){send('spin');send('solve',{guess:'fallo'});assert.equal(r.side,first)}
      points[r.side]=100;send('spin');send('letter',{letter:'Z'});send('solve',{guess:panel.toLowerCase()})
      assert.equal(read().solution,panel)
     }
    }else for(let turn=0;turn<2;turn++){
     const v=read(),side=v.side,g=r.extra?.g
     assert.equal(v.phase,'ready')
     assert.equal(v.round,j+1)
     assert.equal(v.active,side+'-'+j%sizes[side])
     assert(!seen.has(side));seen.add(side)
     send('go')
     const count=(run+j+side+1)%6
     if(stage===0){
      for(let k=0;k<10;k++)send(k<count?'hit':'skip')
      points[side]=10*count
     }else if(stage===3){
      const offset=[[0,1],[1,1],[2,1],[0,0],[null,1]][j][side]
      if(offset===null)wait(45001)
      else send('answer',{guess:g.item.grams+offset})
      points[side]=[[100,0],[50,50],[0,70],[100,100],[0,70]][j][side]
     }else if(stage===4){
      for(let k=0;k<count%3;k++)send('hint')
      send('answer',{guess:g.answer})
      points[side]=[100,60,30][count%3]
     }else{
      if(stage===5)wait(20000)
      for(let k=0;k<5;k++){
       const id=(g.options.indexOf(g.answer)+(k<count?0:1))%4
       const rev=r.rev
       send('answer',{id})
       assert.throws(()=>send('answer',{id,rev}))
      }
      points[side]=20*count
     }
     assert.equal(r.phase,'summary')
     if(!turn){assert(!read().roundResult);send('next')}
    }
    const result=read().roundResult
    if(stage!==2)assert.deepEqual(result.points,points)
    for(let t=0;t<2;t++){
     sums[t]+=points[t];credited[t]+=result.credit[t]
     assert.equal(credited[t],Math.round(sums[t]/rounds))
    }
    assert.deepEqual(read().scores,credited)
    const rev=r.rev
    send('next')
    assert.throws(()=>send('next',{rev}))
   }
   assert.equal(r.phase,'done')
   assert.deepEqual(r.scores,credited)
   assert.deepEqual(r.breakdown,[{stage,points:credited}])
  }
 }
}
// Equal final scores. A wrong answer at the first step cancels the 20 points.
for(const reason of ['hits','time','sudden']){
 const {r,send,wait,read}=setup(-1,[1,1],[0])
 for(let i=0;i<2;i++){send('void');send('next')}
 send('select',{p0:r.teams[0][0].id,p1:r.teams[1][0].id})
 const answer=correct=>{const g=r.extra.g;send('answer',{id:(g.options.indexOf(g.answer)+Number(!correct))%4})}
 for(let i=0;i<2;i++){
  send('go')
  if(reason==='time'){now+=r.side?2500:1000;answer(true)}
  if(reason==='hits'&&r.side){answer(true);answer(false)}
  wait(121000);send('next')
 }
 if(reason==='sudden'){
  assert(r.extra.g.tie)
  for(let i=0;i<2;i++){send('go');answer(!r.side);send('next')}
 }
 assert.equal(read().phase,'done')
 assert.equal(read().winner,0)
 assert.equal(r.scores[0],r.scores[1])
}
console.log('OK: 42 partidas desiguales, rotación, créditos, repeticiones y tres desempates')

// A perfect climb beats a quicker climb with extra correct answers after a fall.
for(const clean of [0,1]){
 const {r,send,read}=setup(-1,[1,1],[0])
 for(let i=0;i<2;i++){send('void');send('next')}
 send('select',{p0:r.teams[0][0].id,p1:r.teams[1][0].id})
 for(let i=0;i<2;i++){
  send('go')
  const g=r.extra.g
  let missed=false
  while(r.phase==='play'){
   const miss=r.side!==clean&&g.level===4&&!missed
   missed=missed||miss
   now+=r.side===clean?3000:1000
   send('answer',{id:(g.options.indexOf(g.answer)+Number(miss))%4})
  }
  send('next')
 }
 assert.equal(read().winner,clean)
 assert.equal(read().decider,'Menos fallos')
 assert.equal(read().metrics[1-clean].correct,11)
 assert.equal(read().metrics[clean].level,10)
}
// Exercise each outcome independently of the randomly chosen identity.
for(const outcome of ['caught','tie','wrong']){
 const {r,send,read}=setup(8,[2,1])
 const spy=r.extra.g.spy
 const people=[spy,...r.players.filter(p=>p!==spy)]
 for(const p of people)send('seen',{key:p.key})
 send('next')
 const votes={caught:[1,0,0],tie:[1,2,0],wrong:[1,0,1]}[outcome]
 for(let i=0;i<3;i++){
  const key=people[i].key,id=people[votes[i]].id
  assert.throws(()=>send('vote',{key,id:people[i].id}))
  send('vote',{key,id})
  assert.throws(()=>send('vote',{key,id}))
 }
 assert.equal(read().spy.caught,outcome==='caught')
 assert.equal(read().spy.name,spy.name)
}
console.log('OK: infiltrado descubierto, empate, acusación errónea y votos duplicados')
{
 // Resolver sin descubrir nada, con reloj propio, y tolerancia a una errata en paneles largos.
 const data=require('./data'),make=require('./engine')
 const {room:r,action,view}=make('r',1,{...data,...require('node:crypto'),addresses:()=>[],library:require('./variety')(),auction:require('./auction')})
 const send=(op,fields={})=>action({op,code:'r',rev:r.rev,key:r.active?.key,...fields},true)
 for(let i=0;i<4;i++)send('join',{name:'J'+i,team:i%2})
 send('start')
 for(const [guess,ok,panel='LA VIDA ES BELLA'] of [['la vida es bella',true],['la bida es bella',true],['la vida es larga',false],['un gato en el patio',false,'UN PATO EN EL PATIO'],['un gato entre las flres',false,'UN PATO ENTRE LAS FLORES'],['un pato entre las flres',true,'UN PATO ENTRE LAS FLORES']]){
  while(r.phase!=='ready')send(r.phase==='summary'?'next':r.phase==='done'?'repeat':'void')
  assert.deepEqual(view(true).reps,r.teams.map(t=>t[r.step/2].name))
  r.panel=['Panel',panel];send('go');send('spin');send('openSolve')
  assert(view(true).solving&&view(true).ms>39000);assert.throws(()=>send('spin'))
  const side=r.side;send('solve',{guess})
  if(ok){assert.equal(r.reason,'solved');assert.equal(r.duel[side],100)}
  else{assert.equal(r.side,1-side);assert(!view(true).solving&&view(true).ms<=30000)}
 }
 for(const [bid,ms] of [[1,90000],[6,90000],[7,120000],[12,120000]]){
  const a=require('./auction')([[1],[2]],1,0,[0,0])
  a.act('bid',bid);if(bid<12)a.act('pass');a.act('go')
  assert(Math.abs(a.snapshot().ms-ms)<50&&a.snapshot().seconds===ms/1000)
 }
 console.log('OK: resolver sin letras, erratas y tiempo de La Puja según la apuesta')
}

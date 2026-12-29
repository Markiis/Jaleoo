const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const code=fs.readFileSync(__dirname+'/engine.js','utf8').replace('return {action,expire,view,room}','return {questionFor,bank,bonus,facts,moreFacts}')
const make=vm.runInNewContext(code+'\ncreateEngine',{require})
const seen=new Set(),history={}
for(let band=0;band<5;band++){
 let count=0
 for(let cycle=0;cycle<10;cycle++){
  const engine=make('demo',7,{...require('crypto'),library:require('./variety')(history)})
  const g={},topics=new Set()
  for(let i=0;i<18;i++){
   const [q,...options]=engine.questionFor(band,g)
   topics.add(g.lastTopic)
   assert.equal(new Set(options).size,4,q)
   assert(options.every(x=>String(x).trim()),q)
   assert(!seen.has(q),q)
   seen.add(q);count++
  }
  assert.equal(topics.size,18)
 }
 assert.equal(count,180)
}
console.log(seen.size,'preguntas únicas de cultura general')

// Todas las preguntas del banco tienen cuatro respuestas distintas.
{
 const {bank,bonus,facts,moreFacts}=make('banco',7,{...require('crypto'),library:require('./variety')()})
 for(const block of bank.flat()){
  assert(new Set(block.items.map(x=>x[1])).size>=4,block.items[0][0])
  for(const [q,a] of block.items)assert(q&&a,q)
 }
 for(const [q,...options] of [...facts,...moreFacts,...bonus])assert.equal(new Set(options.filter(x=>x.trim())).size,4,q)
}

// El resumen de cada finalista cuenta sus fallos y pases aunque sus respuestas sigan ocultas.
{
 const deps={...require('crypto'),...require('./data'),addresses:()=>[],library:require('./variety')(),auction:require('./auction')}
 const {room:r,action,view,expire}=require('./engine')('final',7,deps)
 const send=(op,extra={})=>action({code:r.code,rev:r.rev,op,key:r.active?.key,...extra},true)
 for(let i=0;i<4;i++)send('join',{name:'J'+i,team:i%2})
 send('start');if(r.phase==='select')send('select',{p0:r.teams[0][0].id,p1:r.teams[1][0].id})
 send('go')
 const g=r.extra.g,answer=ok=>send('answer',{id:(g.options.indexOf(g.answer)+(ok?0:1))%4})
 answer(true);answer(false);send('skip');answer(false)
 r.end=Date.now()-1;expire()
 const s=view(true)
 assert.equal(s.log.length,0)
 assert.deepEqual([s.correct,s.errors,s.passes],[1,2,1])

 // Fallar resta ocho segundos y pasar cinco. Solo el 3 y el 6 son seguros.
 send('next');send('go')
 const h=r.extra.g
 for(const [level,after] of [[1,0],[3,3],[4,3],[6,6],[9,8]]){
  h.level=level
  const end=r.end
  send('answer',{id:(h.options.indexOf(h.answer)+1)%4})
  assert.deepEqual([h.level,end-r.end],[after,8000],'nivel '+level)
  assert.equal(view(true).feedback.correct,false)
 }
 const end=r.end;send('skip');assert.equal(end-r.end,5000)
}

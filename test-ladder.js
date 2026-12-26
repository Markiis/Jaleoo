const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const code=fs.readFileSync(__dirname+'/engine.js','utf8').replace('return {action,expire,view,room}','return {questionFor}')
const make=vm.runInNewContext(code+'\ncreateEngine',{require})
const seen=new Set(),history={}
for(let band=0;band<5;band++){
 let count=0
 for(let cycle=0;cycle<10;cycle++){
  const engine=make('demo',7,{...require('crypto'),library:require('./variety')(history)})
  const g={},topics=new Set()
  for(let i=0;i<19;i++){
   const [q,...options]=engine.questionFor(band,g)
   topics.add(g.lastTopic)
   assert.equal(new Set(options).size,4,q)
   assert(options.every(x=>String(x).trim()),q)
   if(g.lastTopic===18)continue
   assert(!seen.has(q),q)
   seen.add(q);count++
  }
  assert.equal(topics.size,19)
 }
 assert.equal(count,180)
}
console.log(seen.size,'preguntas únicas de cultura general')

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
}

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

const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const make=require('./variety'),data=require('./data'),crypto=require('crypto')
const src=fs.readFileSync(__dirname+'/engine.js','utf8').replace('return {action,expire,view,room}','return {questionFor,clues,rebus,bonus,memoryBoard}')
const factory=vm.runInNewContext(src+'\ncreateEngine',{require})
let history={},lib=make(history,()=>{},true)
const sample=()=>factory('x',7,{...crypto,...data,library:lib})
function reload(){history=JSON.parse(JSON.stringify(history));lib=make(history,()=>{},true)}
function exhaust(list,key){
 assert(list.length>=(key==="panelPair"?500:1000),key)
 const seen=new Set()
 for(let n=0;n<list.length;n++){
  if(n%91===0)reload()
  const x=lib.draw(list,key)
  assert(!seen.has(x));seen.add(x)
 }
 assert.throws(()=>lib.draw(list,key),e=>e.empty)
 console.log(key,seen.size)
}
exhaust(data.words,'mime')
exhaust(sample().clues,'clueBag')
exhaust(Object.values(sample().rebus).flat(),'rebus-all')
exhaust(Array.from({length:data.panels.length/2},(_,i)=>data.panels.slice(i*2,i*2+2)),'panelPair')
let bag
require('./auction')([['a'],['b']],1,0,[0,0],a=>{bag=a;return a[0]})
exhaust(bag,'bidWords')
// La final usa las bandas 1 a 4: sin repetir mientras queden y, agotadas, repite antes que cortarse.
let q=new Set(),game=sample(),repeated=0
for(const band of [1,2,3,4]){
 for(let i=0;i<1000;i++){
  if(i%100===0){reload();game=sample()}
  const row=game.questionFor(band,{})
  assert.equal(new Set(row.slice(1)).size,4,row[0])
  if(q.has(row[0])){repeated++;break}
  q.add(row[0])
 }
}
console.log('Final',q.size)
assert(q.size>=3240,q.size)
for(let i=0;i<100;i++)assert.equal(new Set(game.questionFor(1+i%4,{}).slice(1)).size,4)
const boards=new Set(),weights=new Set()
for(let i=0;i<1000;i++){
 const w=lib.weight()
 weights.add(w.title)
 boards.add(JSON.stringify(game.memoryBoard().scene))
}
assert.equal(boards.size,1000);assert.equal(weights.size,1000)
const engine=require('./engine')('x',0,{...crypto,...data,library:lib,addresses:()=>[]})
const act=(op,fields={})=>engine.action({op,code:engine.room.code,rev:engine.room.rev,...fields},true)
act('join',{name:'R',team:0});act('join',{name:'S',team:1});act('practice')
assert.equal(engine.view(true).phase,'empty')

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
let q=new Set(),game=sample()
for(let band=0;band<5;band++){
 for(let i=0;i<1000;i++){
  if(i%100===0){reload();game=sample()}
  let row
  try{row=game.questionFor(band,{})}catch(e){if(e.empty)break;throw e}
  assert(!q.has(row[0]),row[0]);q.add(row[0])
  assert.equal(new Set(row.slice(1)).size,4,row[0])
 }
}
console.log('Final',q.size)
assert.equal(q.size,3240)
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

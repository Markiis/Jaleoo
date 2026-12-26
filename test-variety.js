const assert=require('node:assert/strict')
const make=require('./variety')
const data=require('./data')
let history='',lib,previous=[]
const fresh=()=>lib=make(JSON.parse(history||'{}'),v=>history=JSON.stringify(v))
fresh()
for(let cycle=0;cycle<100;cycle++){
 const unique=new Set()
 for(let n=0;n<32;n++){
  if(n%3===0)fresh()
  const item=lib.weight()
  assert(!previous.slice(-8).includes(item.family))
  assert(item.grams>0&&Number.isInteger(item.grams)&&item.grams<=99999)
  previous.push(item.family);unique.add(item.family)
 }
 assert.equal(unique.size,32)
}
console.log('OK: 3200 rondas, 100 ciclos, historial recargado')
const checkDeck=(items,key)=>{
 for(let c=0;c<5;c++){
  const out=items.map(()=>JSON.stringify(lib.draw(items,key)))
  assert.equal(new Set(out).size,items.length)
 }
}
checkDeck(data.words,'mime')
checkDeck(data.panels,'panels')
const all=[]
for(let n=0;n<23;n++)all.push(...require('./auction')([['a'],['b']],1,0,[0,0],lib.draw).a.list)
assert.equal(new Set(all).size,276)
const game=require('./engine')
for(const mode of [3,4,6,7,8]){
 const seen=new Set()
 const rounds=({3:32,4:149,6:60,7:20,8:149})[mode]
 const pool=make()
 for(let i=0;i<rounds;i++){
  const {room:r,action}=game('test',mode,{...data,...require('node:crypto'),addresses:()=>[],library:pool})
  const doOp=(op,b={})=>action({code:r.code,rev:r.rev,op,...b},true)
  for(let j=0;j<(mode===8?3:2);j++)doOp('join',{name:'User'+j,team:j%2})
  doOp(mode===8?'start':'practice')
  if(mode===7)doOp('select',{p0:r.players[0].id,p1:r.players[1].id})
  if(mode!==8)doOp('go',{key:r.active.key})
  const g=r.extra.g
  seen.add(mode===3?g.item.family:mode===8?g.secret:g.q)
 }
 assert.equal(seen.size,rounds)
 console.log('OK: modo',mode,seen.size,'retos distintos')
}

const vm=require('vm'),fs=require('fs')
const src=fs.readFileSync(__dirname+'/engine.js','utf8').replace('return {action,expire,view,room}','return {board:memoryBoard,guide:memoryGuide}')
const {board,guide}=vm.runInNewContext(src+'\ncreateEngine',{require})('demo',5,require('crypto'))
for(let i=0;i<100;i++){
 const types=new Set()
 for(let n=0;n<36;n++){
  const {type,scene}=board()
  assert.equal(new Set(scene).size,12)
  assert(guide(type).length>45)
  types.add(type)
 }
 assert.equal(types.size,36)
}

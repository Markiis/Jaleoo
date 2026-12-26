const assert=require('node:assert/strict'),data=require('./data'),make=require('./engine')
const history={},lib=require('./variety')(history,()=>{},true)
const all=new Set(),topic=new Map()
data.mimeGroups.forEach((g,i)=>g.forEach(w=>topic.set(w,i)))
assert.equal(topic.size,1120)
assert(topic.has('Escalar'))
for(const w of topic.keys()){
 assert(w.split(' ').length<=4,w)
 assert(!/ como | mientras | a cámara lenta| sin gravedad| con un brazo/i.test(w),w)
}
for(let n=0;n<=56;n++){
 const e=make('test',n%2?-1:0,{...data,...require('crypto'),library:lib,addresses:()=>[]})
 const act=(op,b={})=>e.action({op,code:e.room.code,rev:e.room.rev,...b},true)
 act('join',{name:'Uno',team:0});act('join',{name:'Dos',team:1});act('practice')
 if(n===56){assert.equal(e.room.phase,'empty');break}
 const deck=e.room.deck
 assert.equal(deck.length,20)
 const first=deck.slice(0,10).map(w=>topic.get(w))
 assert.equal(new Set(first).size,10)
 assert.deepEqual(first,deck.slice(10).map(w=>topic.get(w)))
 deck.forEach(w=>{assert(!all.has(w),w);all.add(w)})
}
assert.equal(all.size,1120)
console.log('OK: 56 partidas, 1.120 tarjetas diferentes y diez temas por equipo')

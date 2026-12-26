const assert=require('node:assert/strict')
const create=require('./engine')
const deps={...require('./data'),...require('node:crypto'),addresses:()=>[],auction:require('./auction')}
const game=create('123456',2,deps)
const r=game.room
function send(op,extra={}){return game.action({op,code:r.code,rev:r.rev,...extra},true)}
for(let i=0;i<2;i++)send('join',{name:'P'+i,team:i})
send('practice')
const a=r.game.a
const act=(op,id)=>send(op,{id,key:a.reps[a.side].key})
const view=()=>game.view(false,a.reps[a.side].key,r.code)
act('bid',11);act('pass');act('go')
const deadline=a.end
for(let i=0;i<12;i++){
 assert.equal(view().word,a.list[i])
 assert(!game.view(true).word)
 act(i===8||i===10?'defer':'hit')
}
assert.equal(view().pending,2);assert.equal(view().misses,0)
assert.equal(view().word,a.list[8]);act('defer')
assert.equal(view().word,a.list[10]);assert.equal(a.end,deadline)
act('hit');assert.equal(a.reason,'target');assert.equal(a.hits,11)
for(const bid of [11,12]){
 const g=deps.auction([['A'],['B']],1,0,[0,0])
 g.act('bid',bid);if(bid<12)g.act('pass')
 g.act('go')
 for(let i=0;i<12;i++)g.act('defer')
 assert.equal(g.snapshot().pending,12);assert.equal(g.a.misses,0)
 g.act('skip')
 if(bid===11){assert.equal(g.a.phase,'play');g.act('skip')}
 assert.equal(g.a.reason,'limit')
}
console.log('OK: 11/12, repaso, reloj, privacidad y fallos')

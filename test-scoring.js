const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const make=require('./engine')
const library=require('./variety')()
const deps={...require('node:crypto'),...require('./data'),addresses:()=>[],library,auction:require('./auction')}
const ui=fs.readFileSync(__dirname+'/app.js','utf8')
const ctx={esc:s=>s,animateIn(){},ping:t=>ctx.cue=t}
vm.runInNewContext("let lastScene='',lastBeat='',lastAnswer='',lastChallenge='';"+ui.slice(ui.indexOf('function resultCue'),ui.indexOf('function tickSound')),ctx)
const types=new Set(),pictures=new Set(),words=new Set()
for(const stage of [5,6]){
 const base=stage===5?2:3
 for(let seq=0;seq<base**5;seq++){
  const {room:r,action,view,expire}=make('room'+seq,stage,deps)
  const send=(op,fields={})=>action({code:r.code,rev:r.rev,op,key:r.active?.key,...fields},true)
  send('join',{name:'Azul',team:0});send('join',{name:'Coral',team:1});send('practice')
  const score=[0,0]
  for(let turn=0;turn<2;turn++){
   const player=()=>view(false,r.active.key,r.code)
   send('go')
   const grid=stage===5?r.extra.g.scene:null
   assert(!player().scene)
   if(stage===5){
    assert.equal(new Set(grid).size,12)
    types.add(player().boardType)
    if(player().boardType==='figuras')grid.forEach(x=>pictures.add(x))
    if(player().boardType==='símbolos')assert(!grid.some(x=>/[a-z]/i.test(x)),'Letras sueltas entre los símbolos')
    if(player().boardType==='palabras')grid.forEach(x=>words.add(x))
    r.end=Date.now()-1;expire()
   }
   const expected=[]
   for(let pos=0;pos<5;pos++){
    const v=player()
    const outcome=Math.floor(seq/base**pos)%base
    const solution=grid&&v.q.startsWith('¿Qué había en la casilla ')?grid[Number(v.q.match(/[0-9]+/)[0])-1]:r.extra.g.answer
    const id=v.options.findIndex(x=>outcome===0?x===solution:x!==solution)
    assert(id>=0)
    assert.throws(()=>send('answer',{id,choice:'otra respuesta'}))
    const op=outcome===2?'skip':'answer'
    const fields={id:String(id),choice:v.options[id],rev:v.rev}
    send(op,fields)
    assert.throws(()=>send(op,fields))
    const after=player()
    if(!outcome)score[v.side]+=20
    expected.push([v.q,solution,outcome===2?null:v.options[id],outcome===0])
    assert.equal(after.score,score[v.side])
    ctx.cue='';ctx.onScene(after)
    assert.equal(ctx.cue,['yes','no','back'][outcome])
    ctx.cue='';ctx.onScene(after);assert.equal(ctx.cue,'')
   }
   const end=player()
   assert.equal(end.phase,'summary')
   assert.equal(end.correct*20,end.score)
   if(!turn){assert.deepEqual(end.log,[]);assert(!end.recap);assert(!view(true).recap)}
   else assert.equal(end.recap.length,10)
   const log=turn?end.log:r.extra.g.log
   assert.deepEqual(log.map(x=>[x.question,x.solution,x.selected,x.correct]),expected)
   assert.equal(log.reduce((n,x)=>n+x.points,0),end.score)
   assert.equal(view(true).score,end.score)
   assert(ctx.answerReview(log).includes('Solución'))
   send('next')
  }
  assert.deepEqual(r.scores,score)
 }
 console.log('OK',stage,base**5,'secuencias con ambos equipos')
}
console.log([...types],pictures.size,'dibujos y',words.size,'palabras muestreadas')
assert.equal(types.size,36)
for(const stage of [3,4,5,6,7]){
 const {room:r,action,view,expire}=make('more'+stage,stage,deps)
 const send=(op,fields={})=>action({code:r.code,rev:r.rev,op,key:r.active?.key,...fields},true)
 send('join',{name:'Azul',team:0});send('join',{name:'Coral',team:1});send('practice')
 if(stage===7)send('select',{p0:r.players[0].id,p1:r.players[1].id})
 for(let i=0;i<2;i++){
  send('go')
  const g=r.extra.g
  if(stage===3)send('answer',{guess:g.item.grams+i})
  if(stage===4){send('hint');send('answer',{guess:i?'incorrecta':g.answer});assert.equal(r.score,i?0:60)}
  if(stage===5){r.end=Date.now()-1;expire()}
  if(stage>=5){
   for(let j=0;j<4;j++)send('answer',{id:g.options.indexOf(g.answer)})
   if(stage===7){send('answer',{id:g.options.findIndex(x=>x!==g.answer)});assert.equal(r.score,60)}
   r.end=Date.now()-1;expire()
   assert.equal(view(true).correct,4)
   assert.equal(view(true).score,stage===7?60:80)
   assert.equal(ctx.resultCue(view(true)),'no')
  }
  send('next')
 }
 assert.equal(r.phase,'done')
 if(stage===3)assert.deepEqual(r.scores,[0,100])
}
console.log('OK: peso, pistas, tiempo agotado y escalón seguro')

{
 // Anular una subida no deja nivel para el desempate; decide la muerte súbita sin sumar puntos.
 const {room:r,action}=make('nulo',-1,{...deps,program:[4]})
 const send=(op,fields={})=>action({code:r.code,rev:r.rev,op,key:r.active?.key,...fields},true)
 for(const [name,team] of [['A',0],['B',0],['C',1],['D',1]])send('join',{name,team})
 send('start')
 while(r.stage===4){send('void');send('next')}
 send('select',{p0:r.teams[0][0].id,p1:r.teams[1][0].id})
 const g=r.extra.g,answer=ok=>send('answer',{id:String(g.options.findIndex(x=>(x===g.answer)===ok))})
 send('go');for(let i=0;i<4;i++)answer(true)
 assert.equal(g.level,4);send('void');assert.equal(r.score,0);assert.equal(g.level,0);send('next')
 send('void');send('next')
 assert(g.tie);const first=r.side
 send('go');answer(true);send('next');send('go');answer(false);send('next')
 assert.equal(r.phase,'done');assert.equal(r.winner,first);assert.equal(r.decider,'Muerte súbita');assert.deepEqual(r.scores,[0,0])
}

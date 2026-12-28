// Cambios en plena partida: pausa, deshacer, entrar tarde, quitar ausentes y turnos que faltan.
const assert=require('node:assert/strict')
const make=require('./engine'),data=require('./data'),crypto=require('node:crypto'),auction=require('./auction')
const realNow=Date.now
let now=1e12
Date.now=()=>now
function room(mode,size=2,program){
 const game=make('g',mode,{...data,...crypto,auction,addresses:()=>[],library:require('./variety')(),program})
 const r=game.room
 const send=(op,fields={},host=true)=>game.action({op,code:'g',rev:r.rev,key:r.active?.key,...fields},host)
 for(let i=0;i<size*2;i++)send('join',{name:'P'+i,team:i%2})
 send('start')
 const view=p=>game.view(false,p.key,'g')
 const by=name=>r.players.find(p=>p.name===name)
 return {game,r,send,view,by}
}

// Pausa: el reloj se detiene y nadie juega hasta reanudar.
{
 const {game,r,send,view}=room(0)
 send('go');now+=20000
 const rival=r.players.find(p=>p!==r.active)
 assert.throws(()=>send('pause',{},false))
 send('pause');send('pause')
 assert.equal(view(rival).phase,'paused')
 assert.equal(game.view(true).phase,'paused')
 assert.throws(()=>send('hit'),/pausa/)
 assert.throws(()=>send('join',{name:'Tarde'}),/pausa/)
 now+=600000;game.expire()
 assert.equal(r.phase,'play')
 send('resume');send('resume')
 assert.equal(view(rival).ms,70000)
}
const spokesman=r=>({key:r.game.a.reps[r.game.a.side].key})
{
 const {r,send}=room(2)
 send('bid',{id:3,...spokesman(r)},false)
 send('pass',spokesman(r),false)
 send('go',spokesman(r),false)
 const end=r.game.a.end
 send('pause');now+=45000;send('resume')
 assert.equal(r.game.a.end,end+45000)
 // Deshacer una pulsación devuelve la palabra y el contador.
 const first=r.game.a.queue[0]
 send('skip',spokesman(r),false)
 send('undo',spokesman(r),false)
 assert.deepEqual([r.game.a.queue[0],r.game.a.misses],[first,0])
 assert.throws(()=>send('undo',spokesman(r),false))
 // También el acierto que cierra la ronda: la victoria y los puntos se retiran.
 for(let i=0;i<3;i++){now+=1000;send('hit',spokesman(r),false)}
 const {side}=r.game.a,rep=r.game.a.reps[side]
 assert.equal(r.phase,'summary')
 assert.equal(r.honours[2][rep.id],100)
 now+=30000;send('undo')
 assert.deepEqual([r.phase,r.game.a.hits,...r.game.a.wins,r.honours[2][rep.id]],['play',2,0,0,0])
 assert(r.game.a.end>now)
 send('hit',spokesman(r),false)
 assert.equal(r.game.a.wins[side],1)
 assert.equal(r.honours[2][rep.id],100)
}
// Mímica: deshacer en juego y tras la última tarjeta.
{
 const {r,send,view}=room(0)
 send('go');send('hit')
 assert.equal(view(r.active).canUndo,true)
 send('undo')
 assert.deepEqual([r.count,r.score],[0,0])
 assert.throws(()=>send('undo'))
 for(let i=0;i<10;i++){now+=1000;send('hit')}
 assert.deepEqual([r.phase,r.sum[r.side],view(r.active).canUndo],['summary',100,true])
 send('undo')
 assert.deepEqual([r.phase,r.count,r.score,r.sum[r.side],r.honours[0][r.active.id]],['play',9,90,0,0])
 send('skip')
 assert.deepEqual([r.phase,r.sum[r.side]],['summary',90])
}
// Entrar tarde: juega desde el turno siguiente.
{
 const {r,send,view,by}=room(-1,2,[0,1])
 send('go')
 const key=send('join',{name:'Tarde'},false),late=by('Tarde')
 assert(key&&late.late&&view(late).late&&!r.teams[late.team].includes(late))
 send('void');send('next')
 assert(r.teams[late.team].includes(late)&&!late.late&&r.players.length===5)
 assert.equal(r.rounds,2) // Las rondas cambian al empezar la prueba siguiente.
 while(r.stage===0){send('void');send('next')}
 assert.equal(r.rounds,3)
}
{
 const {send}=room(8)
 assert.throws(()=>send('join',{name:'Tarde'}),/Partida en curso/)
}
// Quitar ausentes: el relevo es inmediato si el turno no ha empezado.
{
 const {r,send,view}=room(0,3)
 const gone=r.active
 send('remove',{id:gone.id,rev:-1})
 assert(!r.players.includes(gone)&&r.active!==gone&&r.teams[r.side].includes(r.active))
 assert.equal(view(gone).me,undefined)
 send('go')
 const actor=r.active,team=r.side
 send('remove',{id:actor.id})
 assert(actor.gone&&r.active===actor&&r.players.includes(actor)) // Sigue hasta acabar el turno.
 assert.throws(()=>send('remove',{id:r.teams[team].find(p=>p!==actor).id}),/sin gente/)
 send('void');send('next')
 assert(!r.players.includes(actor)&&!r.teams[team].includes(actor))
 while(r.phase!=='done'){send('void');send('next')}
}
{
 // Un portavoz ausente en plena puja cede el puesto.
 const {r,send}=room(2,2)
 const gone=r.game.a.reps[r.game.a.side]
 send('remove',{id:gone.id})
 assert(r.game.a.reps[r.game.a.side]!==gone&&!r.players.includes(gone))
}
{
 const {send,r}=room(9,2)
 assert.throws(()=>send('remove',{id:r.players[0].id}),/sin gente/)
}
// Final y Dale al Play también admiten relevos.
{
 const {r,send}=room(7,2)
 send('select',{p0:r.teams[0][0].id,p1:r.teams[1][0].id})
 const gone=r.active
 send('remove',{id:gone.id})
 assert(r.active!==gone&&r.extra.g.finalists.includes(r.active))
}
{
 const {r,send}=room(9,3)
 const gone=r.extra.g.reps[0]
 send('remove',{id:gone.id});send('void');send('next')
 const g=r.extra.g
 assert(!r.players.includes(gone)&&![...g.teams.flat(),...g.djs,...g.reps].includes(gone))
 while(r.stage===9&&r.phase!=='done'){send('void');send('next')}
}
// Turnos que faltan: en mímica se alternan equipos y luego personas.
{
 const {r,view}=room(0,2)
 const order=[0,1].flatMap(i=>r.teams.map(t=>t[i]))
 assert.deepEqual(order.slice(1).map(p=>view(p).next),[1,2,3])
 assert.equal(view(r.active).next,0)
}
Date.now=realNow
console.log('OK: pausa, deshacer, entradas y salidas a mitad, turnos que faltan')

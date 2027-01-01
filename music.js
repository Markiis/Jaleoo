// Server-only state. Never bundle the catalogue in the web client.
const songs=require('./canciones.json')
const hints=require('./pistas-musica.json')
const awards=[[100,50],[40,30],[25,20],[15,10]]
module.exports=function music(r,saved,{shuffle,randomInt,library,advance,check,honour}){
 const g=saved||{teams:r.teams.map(t=>shuffle(t)),round:0,rounds:2*r.rounds,base:[...r.scores],sum:[0,0],first:randomInt(2),used:[]}
 const phase=(name,ms=0)=>{r.phase=name;r.end=ms?Date.now()+ms:0}
 g.hint??=0
 function deal(){
  const song=shuffle(songs).find(([id])=>!g.used.includes(id)&&(!library.strict||library.reserve('songs',id)))
  if(!song)throw Object.assign(Error('Sin canciones nuevas'),{empty:true})
  g.used.push(song[0])
  Object.assign(g,{song,hint:0,shift:0,side:null,bounce:false,votes:[null,null],points:null,loader:(g.first+g.round)%2})
  // Dos vueltas: todos representan dos veces. En la segunda, el coral se desplaza para cambiar de rival.
  const at=(t,n)=>g.teams[t][(g.round+n+(t&&g.round>=g.rounds/2?1:0))%g.teams[t].length]
  g.djs=[at(0,0),at(1,0)]
  g.reps=[at(0,1),at(1,1)]
  phase('spinDJ',5000)
 }
 function end(score){
  g.points=[0,1].map(t=>t===g.side?score:0)
  g.points.forEach((v,t)=>g.sum[t]+=v)
  if(score)honour(g.reps[g.side],score)
  r.scores=g.base.map((n,t)=>n+Math.round(g.sum[t]/g.rounds))
  phase(score?'celebrateDJ':'summary',score?30000:0)
 }
 function nextHint(){
  if(g.hint>=3)return end(0)
  Object.assign(g,{hint:g.hint+1,shift:0,side:null,bounce:false,votes:[null,null]})
  phase('hintDJ',5000)
 }
 function miss(){
  if(g.bounce)return nextHint()
  g.side=1-g.side;g.bounce=true;g.votes=[null,null]
  phase('replyDJ',40000)
 }
 function tick(){
  if(!r.end||Date.now()<r.end)return
  if(r.phase==='spinDJ')phase('cueDJ')
  else if(r.phase==='hintDJ')g.hint===1?phase('cueDJ'):phase('listenDJ',30000)
  else if(r.phase==='celebrateDJ')phase('summary')
  else if(r.phase==='listenDJ')g.side===null?nextHint():phase('replyDJ',40000)
  else if(r.phase==='replyDJ')miss()
  else return
  r.rev++
 }
 // El estribillo puede estar cerca del final: ahí solo se adelanta una vez.
 const canSkip=()=>r.phase==='listenDJ'&&g.side===null&&g.hint<2&&(g.shift||0)<(g.hint?15:30)
 function act(b,host,lead){
  const dj=g.djs.findIndex(p=>p.key===b.key),rep=g.reps.findIndex(p=>p.key===b.key)
  const op=b.op
  if(r.phase==='summary'){
   check(lead&&op==='next')
   if(++g.round===g.rounds)return advance(7)
   return deal()
  }
  if(r.phase==='celebrateDJ'){
   check(op==='skipSongDJ'&&(host||dj===g.loader))
   return phase('summary')
  }
  if(op==='skipClipDJ'&&g.hint===1&&r.phase==='cueDJ'&&(host||dj===g.loader))return nextHint()
  if(g.side===null&&!g.hint&&op==='changeDJ'&&(host||dj===g.loader)&&['cueDJ','listenDJ'].includes(r.phase))return deal()
  // El fragmento cayó en una escena sin música: 15 s más adelante, sin gastar el turno.
  if(op==='laterDJ'&&dj===g.loader&&canSkip()){g.shift=(g.shift||0)+15;return phase('cueDJ')}
  if(op==='swapDJ'&&dj===g.loader&&r.phase==='cueDJ'){g.loader=1-dj;return}
  // Mientras se carga la canción no hay reloj: si quien pincha no está, cualquiera desbloquea la ronda.
  if(op==='void'&&(host||lead&&r.phase==='cueDJ'))return end(0)
  if(r.phase==='cueDJ'&&op==='playingDJ'&&dj===g.loader)return phase('listenDJ',10000)
  if(r.phase==='listenDJ'&&op==='buzzDJ'&&rep>=0){
   check(g.side===null&&Date.now()<r.end)
   g.side=rep
   if(g.hint>=2)phase('replyDJ',40000)
   return
  }
  if(['replyDJ','judgeDJ','disputeDJ'].includes(r.phase)&&op==='voteDJ'&&dj===g.loader){
   const reward=awards[g.hint][Number(g.bounce)]
   check(['0',String(reward)].includes(String(b.id)))
   return Number(b.id)?end(reward):miss()
  }
  check(false,'El turno ha cambiado.')
 }
 function project(v,p){
  const dj=g.djs.indexOf(p),rep=g.reps.indexOf(p)
  Object.assign(v,{stage:9,round:g.round+1,rounds:g.rounds,side:g.side,bounce:g.bounce,
   reps:g.reps.map(x=>x.name),djs:g.djs.map(x=>x.name),rep,dj,loader:g.loader,ms:Math.max(0,r.end-Date.now()),seconds:['spinDJ','hintDJ'].includes(r.phase)?5:r.phase==='replyDJ'?40:r.phase==='listenDJ'&&g.hint<2?10:30})
  if(g.hint&&!['summary','celebrateDJ'].includes(r.phase)){
   v.hintNo=g.hint
   v.reward=awards[g.hint][Number(g.bounce)]
   if(r.phase!=='hintDJ')v.hintText=g.hint===1?'Suena el estribillo':g.hint===2?hints[g.song[0]]:
    'Iniciales · '+g.song[2].split(/, | y /).map(name=>name.split(/[ /&-]+/).filter(Boolean).map(w=>w[0].toUpperCase()+'.').join(' ')).join(' + ')
  }
  if(dj>=0&&r.phase!=='spinDJ'){
   v.title=g.song[1];v.artist=g.song[2];v.voted=g.votes[dj]!==null
   if(dj===g.loader&&r.phase!=='summary'){v.video=g.song[0];v.start=(g.song[g.hint?4:3]||0)+(g.shift||0);v.canSkip=canSkip()}
  }
  if(r.phase==='summary'){
   const points=g.points
   v.roundResult={points,winner:points.some(Boolean)?g.side:null,credit:points.map((n,t)=>Math.round(g.sum[t]/g.rounds)-Math.round((g.sum[t]-n)/g.rounds))}
   v.recap=[{question:'Canción',solution:g.song[1]},{question:'Artista',solution:g.song[2]}]
  }
  return v
 }
 if(!saved)deal()
 return {g,act,tick,project}
}

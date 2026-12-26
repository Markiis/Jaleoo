// Lo que ve el plató. Lo comparten el servidor y la demo con bots.
// Same divisor and rounding as the engine, without committing the points twice.
// Only committed actions on closed questions may carry answer text.
function studioLive(room,v){
 const i=v.stage
 if(!['play','summary'].includes(v.phase)||v.recap)return
 if(i===0&&room.count)return {number:room.count,mark:v.mark}
 if(i===1&&v.phase==='play'&&v.used)return {letter:v.used.slice(-1)}
 if(i===2&&v.mark)return {number:room.game.a.shown,mark:v.mark}
 if(i===3&&v.phase==='summary')return {saved:true}
 if(i===4&&v.phase==='summary'&&room.extra.g.log.length)return {saved:true}
 if(![5,6,7].includes(i))return
 const g=room.extra.g,last=g.log.at(-1)
 if(!last)return
 const live={number:last.number}
 if(i===5||g.tie)return live
 if(last.selected===null)live.mark='skip'
 else if(v.phase==='summary'||(last.question!==g.q&&last.selected!==g.answer&&!g.options.includes(last.selected)))live.selected=last.selected
 return live
}
function studioResult(room,v){
 const i=v.stage
 if(i===9)return {reps:v.reps,bounce:v.bounce,ms:v.ms,hintNo:v.hintNo,hintText:v.hintText,reward:v.reward}
 if(i==null||i===8||v.phase==='empty')return {}
 const g=i>=3?room.extra.g:room
 const result={}
 if(i<=1||i>=3){
  const base=i<=1?room.scores:g.base
  result.totals=base.map((n,t)=>n+Math.round(g.sum[t]/(i===7?1:g.rounds)))
 }
 if(v.phase!=='summary')return result
 if(i===2){
  result.roundWinner=v.winner
 }else if(i===1&&v.roundResult){
  result.points=v.roundResult.points
 }else if(i===3){
  if(g.turn%2)result.points=[...g.points]
 }else if(i===7&&g.tie){
  result.sudden=true
 }else{
  const second=(i<2?room.step:g.turn)%2
  result.points=[0,1].map(t=>t===v.side?v.score:second?g.firstScore:null)
 }
 return result
}
function tvView(room,v,addresses){
 // Opt in only public fields. Never forward the player's or host's payload.
 const out={phase:v.phase,mode:v.mode,names:v.names,scores:v.scores,count:v.players?.length}
 const photos=room.players.filter(p=>p.portrait).map(p=>({name:p.name,photo:p.portrait.id}))
 if(photos.length){out.photos=photos;out.code=room.code}
 if(v.phase==='lobby'){
  out.ip=addresses()[0]
  out.teams=[0,1].map(t=>v.players.filter(p=>p.team===t).map(p=>p.name))
 }else if(v.phase==='done'){
  if(v.mode===8&&v.spy)out.caught=v.spy.caught
  if(v.decider)out.decider=v.decider
  if(v.honours)out.star=v.honours.star.names
  if(v.mode===8&&v.spy)out.recap=[{question:'Infiltrado',solution:v.spy.name},{question:'Palabra secreta',solution:v.spy.word}]
  if(v.mode!==8)out.winner=v.winner??(v.scores[0]===v.scores[1]?null:Number(v.scores[1]>v.scores[0]))
 }else{
  Object.assign(out,studioResult(room,v))
  const live=studioLive(room,v)
  if(live)out.live=live
  if(v.reps){out.reps=v.reps;out.opens=v.opens}
  if(v.stage===7&&v.phase==='summary'){out.level=v.level;if(v.levels)out.levels=v.levels}
  if(v.phase==='summary'&&v.recap){out.recap=v.recap;out.roundResult=v.roundResult}
  if(v.phase==='ready'&&v.stage===5){out.boardType=v.boardType;out.memoryGuide=v.memoryGuide}
  if(v.phase==='observe'&&v.stage===5)out.board=room.extra.g.scene
  if(v.phase==='play'){
   if(v.stage===1){out.topic=v.topic;out.panel=v.mask.includes('_')?v.mask:'…'}
   if(v.stage===6)out.theme=v.theme
  }
  for(const k of ['stage','active','side','round','rounds','seen','voted','hits','bid','misses'])out[k]=v[k]
  if(v.stage===7&&v.tie)out.sudden=true
  if(['play','observe'].includes(v.phase)){
   out.ms=v.ms
   if(v.stage===1)out.solving=v.solving
   if(v.stage===1)out.revealed=[...v.mask].filter(c=>c!=='_'&&c!==' ').length
   if(v.stage===3)out.item=v.item.title
   if([4,5,6,7].includes(v.stage))out.clue=v.q
   if(v.stage===7)out.level=v.level
   if([5,6].includes(v.stage))out.question=v.pos+1
   if(v.stage===4)out.hints=v.hints
  }
 }
 return out
}
if(typeof module!=='undefined')module.exports=tvView

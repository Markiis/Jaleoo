const fs=require('node:fs'),path=require('node:path'),v8=require('node:v8')
const TTL=6*3600000
const TIMED=['play','observe','spinDJ','hintDJ','listenDJ','replyDJ','celebrateDJ']
function roomStore(folder,make){
 const rooms=new Map()
 const file=id=>path.join(folder,id+'.bin')
 function drop(id){
  rooms.delete(id)
  if(folder)fs.rmSync(file(id),{force:true})
 }
 function save(session){
  if(!folder||session.paused)return
  const {game,admin,last}=session
  const {restore,game:bid,extra,...room}=game.room
  const now=Date.now(),timed=TIMED.includes(room.phase)
  if(room.rev===session.savedRev&&now-session.savedAt<(timed?1000:60000))return
  if(room.stage===2&&bid)room.game={a:bid.a}
  if(room.stage>=3&&extra)room.extra={g:extra.g}
  const dest=file(room.code)
  fs.writeFileSync(dest+'.tmp',v8.serialize({format:1,room,admin,last,savedAt:now}),{mode:0o600})
  fs.renameSync(dest+'.tmp',dest)
  session.savedRev=room.rev
  session.savedAt=now
 }
 function resume(session){
  const r=session.game.room
  const elapsed=Math.max(0,Date.now()-session.savedAt)
  if(TIMED.includes(r.phase)){
   if(r.stage===2)r.game.a.end+=elapsed
   else r.end+=elapsed
   if(r.extra?.g.since)r.extra.g.since+=elapsed
  }
  if(r.stage===9&&r.phase==='listenDJ'&&!(r.extra.g.hint>=2)){r.phase=r.extra.g.side==null?'cueDJ':'replyDJ';r.end=r.phase==='cueDJ'?0:Date.now()+40000}
  session.paused=false;r.rev++
 }
 function recover(id){
  const x=v8.deserialize(fs.readFileSync(file(id)))
  if(x.format!==1||x.room.code!==id||!x.admin)throw Error('Formato de sala desconocido')
  if(Date.now()-x.last>TTL)return drop(id)
  const game=make(id,x.room.mode)
  game.room.restore(x.room)
  const paused=!['lobby','done','empty'].includes(x.room.phase)
  rooms.set(id,{game,admin:x.admin,last:x.last,paused,savedAt:x.savedAt,savedRev:x.room.rev})
 }
 if(folder){
  fs.mkdirSync(folder,{recursive:true,mode:0o700})
  for(const name of fs.readdirSync(folder)){
   if(!/^\d{6}\.bin$/.test(name))continue
   try{recover(name.slice(0,6))}catch(e){console.warn('No se pudo recuperar '+name,e.message)}
  }
 }
 setInterval(()=>{for(const [id,x] of rooms)if(Date.now()-x.last>TTL){
  try{drop(id)}catch(e){console.warn(e.message)}
 }},60000).unref()
 return {rooms,save,resume,drop}
}
module.exports=roomStore

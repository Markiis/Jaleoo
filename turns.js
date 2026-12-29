// Shared by the studio, phones and the single-device build.
;(function(){
 if(typeof window==='undefined')return
 // Las animaciones vienen activadas. El ajuste guardado manda, también en la pantalla de plató.
 try{document.documentElement.setAttribute('data-motion',window.localStorage.jaleooMotion||'on')}catch{}
 window.jaleooMoves=()=>{
  const motion=document.documentElement?.getAttribute('data-motion')
  return motion==='on'||motion!=='off'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 }
 let scope,previous,banner,timer
 function close(){
  if(!banner)return
  clearTimeout(timer)
  banner.remove()
  banner=null
 }
 function photoURL(s,name){
  const id=(s.photos||s.players)?.find(p=>p.name===name)?.photo
  return id?'/foto?sala='+encodeURIComponent(s.code)+'&id='+encodeURIComponent(id):''
 }
 window.jaleooFace=(s,name)=>{
  const src=photoURL(s,name)
  return src?'<img class="playerFace" alt="" src="'+src+'">':''
 }
 function show(players,teams,s,heading,next){
  if(document.hidden||!window.jaleooMoves()||!document.body?.append)return
  banner=document.createElement('div')
  banner.className='turnCast'
  banner.setAttribute('role','status')
  const title=document.createElement('strong'),row=document.createElement('div')
  title.textContent=heading
  for(const [side,name] of players){
   const card=document.createElement('section'),team=document.createElement('small'),label=document.createElement('b')
   card.dataset.team=side
   team.textContent=teams?.[side]||('Equipo '+(side?'B':'A'))
   label.textContent=name
   label.style='--n:'+Math.max(...name.split(' ').map(w=>w.length))
   const url=photoURL(s,name)
   if(url){
    const img=document.createElement('img')
    img.src=url;img.alt='';card.append(img)
   }
   card.append(team,label);row.append(card)
  }
  banner.append(title,row);document.body.append(banner)
  timer=setTimeout(()=>{close();next?.()},1750)
 }
 /* Ten steps. 3 and 6 are safe. */
 window.jaleooStairs=(level,tie)=>{
  const value=Number(level)||0
  if(tie)return '<div class="stairs tie" role="img" aria-label="Desempate"><strong>★</strong>Desempate</div>'
  return '<div class="stairs" role="img" aria-label="Nivel '+value+' de 10. Seguros: 3 y 6">'+Array.from({length:10},(_,i)=>{
   const n=i+1
   return '<span class="'+(n<=value?'lit ':'')+(n===value?'here ':'')+(n===value+1?'aim ':'')+(n===3||n===6?'safe':'')+'" style="--i:'+n+'"><b>'+n+'</b></span>'
  }).join('')+'</div>'
 }
 window.jaleooTurn=function(s={}){
  const key=JSON.stringify([s.code,s.stage])
  if(scope!==key||['lobby','done'].includes(s.phase)){close();previous=null;scope=key}
  const one=s.active?[[s.side,s.active]]:null
  const pair=(s.opens||s.stage===2||s.stage===9)&&s.reps?.map((name,i)=>[i,name])
  const players=pair||one
  const intro=s.stage===2?s.phase==='bid'&&!s.bid:s.stage===9?s.phase==='spinDJ':s.phase==='ready'
  if(!intro)close()
  if(!players?.length||s.stage===8)return
  const current=JSON.stringify([players,s.round,one])
  if(current===previous)return
  close()
  previous=current
  // Primero los rivales y después quién abre.
  if(intro)show(players,s.names,s,pair?'Se enfrentan':'Turno de',pair&&one?()=>show(one,s.names,s,'Empieza'):undefined)
 }
})()

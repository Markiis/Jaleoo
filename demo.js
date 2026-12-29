// Partida de muestra: el motor, el móvil y el plató son los de verdad. Solo los jugadores son simulados.
try{document.documentElement.setAttribute('data-motion',localStorage.jaleooMotion||'on')}catch{}
const [tv,phone]=[...document.querySelectorAll('iframe')].map(f=>f.contentWindow)
const caption=document.querySelector('#caption'),owner=document.querySelector('#owner'),pause=document.querySelector('#pause')
const names=[['Ana','Leo'],['Mar','Hugo']]
// Un fallo por turno, para que haya emoción.
const hits=[[1,1,0,1,1,1,1,1,1,1,1,1,1],[1,0,1,1,0,1,1,1,0,1,1,1,1]]
let run=0,paused=false,game,room,seen=''

function show(){
 if(!room)return
 const wide=game.view(true)
 tv.render(tvView(room,wide,()=>[]))
 const who=room.active||room.players[0]
 if(!who)return
 const s=game.view(false,who.key)
 s.tv=true
 const now=[who.id,s.rev,s.phase].join()
 if(now!==seen){seen=now;phone.draw(s);owner.textContent='El móvil de '+who.name}
 phone.clockFace(s,0)
}
// Mientras está en pausa o la pestaña no se ve, el reloj de la partida no corre.
async function wait(ms){
 const mine=run
 let before=performance.now()
 while(ms>0){
  await new Promise(done=>setTimeout(done,100))
  if(mine!==run)throw Error('otra partida')
  const now=performance.now()
  if(!paused&&!document.hidden)ms-=now-before
  else if(room?.end)room.end+=now-before
  before=now
  show()
 }
}
const send=(op,extra={},host=false)=>game.action({op,code:room.code,rev:room.rev,key:room.active?.key,...extra},host)
// Pulsa el botón real del móvil para que se vea y después hace la jugada.
async function tap(op,id){
 const doc=phone.document
 const button=doc.querySelector('#app [data-op="'+op+'"]'+(id===undefined?'':'[data-arg="'+id+'"]'))||doc.querySelector('#app #'+op+' button')
 button?.click()
 await wait(320)
 send(op,op==='solve'?{guess:id}:{id,letter:id})
 show()
}
async function type(text){
 const input=phone.document.querySelector('#app #solve input')
 for(const c of text){if(input)input.value+=c;await wait(70)}
}
const say=text=>caption.textContent=text

async function wheel(){
 const answer=[...new Set(room.panel[1].toUpperCase().normalize('NFC'))].filter(c=>/[A-ZÑ]/.test(c))
 const often=answer.sort((a,b)=>room.panel[1].toUpperCase().split(b).length-room.panel[1].toUpperCase().split(a).length)
 say('Giro clave. El panel sale en la tele y los botones, en el móvil de quien juega.')
 await wait(2600)
 await tap('go')
 for(let i=0;i<3;i++){
  await wait(500);await tap('spin');await wait(500)
  await tap('letter',often[i]);await wait(900)
  if(room.phase!=='play')return
  if(i<2)await tap('passPanel')
 }
 say(room.active.name+' cree que ya lo sabe y se lanza a resolver.')
 await tap('openSolve');await wait(400)
 await type(room.panel[1].toLowerCase())
 await tap('solve',room.panel[1])
}
async function quiz(pace){
 const g=room.extra.g,plan=hits[room.side]
 for(let i=0;room.phase==='play';i++){
  await wait(pace)
  const right=g.options.indexOf(g.answer)
  await tap('answer',plan[i%plan.length]?right:(right+1)%4)
 }
}
// El segundo turno de cada prueba se juega sin enseñarlo, para que todo quepa en un minuto.
function skipTurn(){
 const g=room.extra.g,plan=hits[room.side]
 send('go')
 if(room.phase==='observe'){room.end=Date.now();game.expire()}
 for(let i=0;room.phase==='play';i++){
  const right=g.options.indexOf(g.answer)
  send('answer',{id:plan[i%plan.length]?right:(right+1)%4})
 }
}
async function play(){
 run++;paused=false;pause.textContent='Pausar';seen=''
 // Historial propio: la muestra no gasta las preguntas de quien juega.
 game=offlineEngine(-1,[1,5,6],offlineEngine.blank());room=game.room
 room.code='246810'
 say('Cada persona entra en la sala con su móvil. No hay que instalar nada.')
 for(let i=0;i<4;i++){send('join',{name:names[i%2][i>>1],team:i%2});await wait(600)}
 await wait(900)
 send('start',{},true)
 room.rounds=1
 await wheel()
 say('Cada letra suma. Resolver el panel vale 100 puntos.')
 await wait(3000)
 for(const [title,text] of [['Testigo','La escena solo sale en la tele. Hay que memorizarla antes de que desaparezca.'],['Jeroglíficos','Los emojis salen en las dos pantallas. Solo puede responder quien tiene el turno.']]){
  room.teams.forEach(team=>team.reverse())
  send('next',{},true)
  say(title+'. '+text)
  await wait(2800)
  await tap('go')
  if(room.phase==='observe'){
   room.end=Date.now()+4500
   await wait(4500)
   room.end=Date.now();game.expire()
   say('Ahora toca responder de memoria, sin ayuda del equipo.')
  }
  await quiz(750)
  await wait(700)
  send('next',{},true);skipTurn()
  say('Fin de la prueba. La tele enseña las respuestas y quién se lleva la ronda.')
  await wait(3200)
 }
 send('next',{},true)
 send('select',{p0:room.teams[0][0].id,p1:room.teams[1][0].id},true)
 say('La Escalera. Un finalista por equipo y diez niveles hasta la cima.')
 await wait(2400)
 await tap('go')
 await quiz(250)
 send('next',{},true);skipTurn()
 send('next',{},true)
 say('Y al final, los premios de la noche, listos para compartir.')
 await wait(500)
}
const start=()=>play().catch(e=>{if(e.message!=='otra partida'){console.error(e);say('La muestra no ha podido continuar. Pulsa Repetir.')}})

// Las dos pantallas se dibujan a su tamaño real y se encogen hasta caber.
function fit(){
 for(const box of document.querySelectorAll('figure>div')){
  const [w,h]=box.parentNode.className==='showPhone'?[360,680]:innerWidth<741?[860,484]:[1280,720]
  const space=box.parentNode.getBoundingClientRect(),scale=Math.min(space.width/w,(space.height-42)/h)
  box.style.width=w*scale+'px';box.style.height=h*scale+'px'
  Object.assign(box.firstElementChild.style,{width:w+'px',height:h+'px',transform:'scale('+scale+')'})
 }
}
pause.onclick=()=>{paused=!paused;pause.textContent=paused?'Seguir':'Pausar'}
document.querySelector('#again').onclick=start
window.addEventListener('resize',fit)
fit()
window.addEventListener('load',()=>{
 for(const view of [tv,phone])view.document.documentElement.style.scrollbarWidth='none'
 // El móvil de muestra enseña la pulsación, pero la jugada la manda esta página.
 const app=phone.document.querySelector('#app')
 for(const type of ['click','submit'])app.addEventListener(type,e=>{e.preventDefault();e.stopImmediatePropagation()},true)
 start()
})

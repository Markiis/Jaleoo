const app=document.querySelector('#app'),notice=document.querySelector('#notice')
let code=new URLSearchParams(location.search).get('sala')||''
let key='',state={},busy=false,stamp='',ip='',alertTimer
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={
 spin:'M12 3a9 9 0 1 1-8 5m0-5v5h5M12 9v6m-3-3h6',
 shuffle:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 start:'M4 12h16m-6-6 6 6-6 6',move:'M3 8h17l-4-4M21 16H4l4 4',remove:'M6 6l12 12M6 18 18 6',
 reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',users:'M15 20v-2a6 5 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 6M18 14q4 1 3 6',
 local:'M5 4h14q2 0 2 2v10H3V6q0-2 2-2M1 20h22',hit:'M4 12l5 5L20 6',next:'M4 12h16m-6-6 6 6-6 6'}
const icon=id=>paths[id]?'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[id]+'"/></svg>':''
const btn=(op,text,style='',arg='',disabled=false)=>`<button ${disabled?'disabled ':''}data-op="${op}" data-arg="${arg}" class="${style}">${icon(op)}${text}</button>`
function studioButton(id){
 return '<a class="studioLink" target="jaleoo-plato" href="/plato?sala='+encodeURIComponent(id)+'">'+icon('local')+' Abrir pantalla de plató ↗</a>'
}
function face(s,name){return globalThis.window?.jaleooFace?.(s,name)||''}
function joinForm(s){
 return '<form id="join"><h2>'+(s.host?'Participar también':games[s.mode]||'Gran Jaleoo')+'</h2>'+(s.phase==='lobby'?'':'<p>La partida ya ha empezado. Jugarás a partir del siguiente turno.</p>')+
 '<label>Tu nombre<input name="name" maxlength="22" required autocomplete="nickname"></label>'+
 '<div class="photoChoice"><canvas hidden width="128" height="128"></canvas><label class="filePick">Foto opcional<span aria-hidden="true">Elegir foto</span><input type="file" id="portrait" accept="image/*"></label><button type="button" class="flat" data-op="clearPhoto" hidden>Quitar</button></div>'+
 '<p class="photoInfo">La sala y el plató podrán ver tu foto. Se guardará con la partida en el servidor.</p>'+
 '<p><select aria-label="Equipo" name="team"><option value="-1">Asignar equipo</option><option value="0">Equipo azul</option><option value="1">Equipo coral</option></select></p>'+
 '<button type="submit" class="primary">Unirme a la sala '+s.code+'</button>'+(s.host?'<button type="button" class="flat" data-op="cancelJoin">Volver a la sala</button>':'')+'</form>'
}
async function setPortrait(input){
 const form=input.form,canvas=form.querySelector('canvas'),submit=form.querySelector('[type=submit]')
 const version=form.photoVersion=(form.photoVersion||0)+1
 const file=input.files[0]
 form.photo='';canvas.hidden=true;submit.disabled=!!file
 form.querySelector('[data-op=clearPhoto]').hidden=!file
 if(!file)return
 const url=URL.createObjectURL(file)
 try{
  const img=new Image()
  img.src=url
  await img.decode()
  if(version!==form.photoVersion)return
  const w=img.naturalWidth,h=img.naturalHeight,d=Math.min(w,h)
  const ctx=canvas.getContext('2d',{alpha:false})
  ctx.fillStyle='#192344';ctx.fillRect(0,0,128,128)
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(img,(w-d)/2,(h-d)/2,d,d,0,0,128,128)
  const rgba=ctx.getImageData(0,0,128,128).data
  let rgb=''
  for(let i=0;i<rgba.length;i+=4)rgb+=String.fromCharCode(rgba[i],rgba[i+1],rgba[i+2])
  form.photo=btoa(rgb);canvas.hidden=false
 }catch{
  if(version===form.photoVersion){input.value='';form.querySelector('[data-op=clearPhoto]').hidden=true;warn('No se pudo leer la foto. Prueba otra imagen o entra sin foto.')}
 }finally{
  URL.revokeObjectURL(url)
  if(version===form.photoVersion)submit.disabled=false
 }
}
let gate=''
// Entrada para quien no está en la wifi. La enciende y la apaga quien creó la sala.
function netPanel(net){
 if(!net)return ''
 const start=label=>btn('netOn',label,'flat'),stop=btn('netOff','Cerrar entrada desde Internet','flat')
 const text={
  off:start('Permitir datos móviles'),
  missing:'<p>Falta cloudflared, el programa gratuito de Cloudflare que abre la entrada. Ocupa 56 MB y se guarda en la carpeta de Jaleoo.</p>'+btn('netGet','Descargar y permitir','primary')+btn('netOff','Cancelar','flat'),
  manual:'<p>Instala cloudflared, el programa gratuito de Cloudflare, y vuelve a intentarlo.</p>'+start('Reintentar'),
  loading:'<p>Descargando · '+Number(net.progress||0)+' %</p>'+btn('netOff','Cancelar','flat'),
  starting:'<p>Abriendo la entrada desde Internet…</p>'+btn('netOff','Cancelar','flat'),
  on:'<p><b>Datos móviles permitidos</b></p>'+stop,
  busy:'<p>Cloudflare limita las aperturas seguidas. Puede tardar más de media hora en permitir otra.</p>'+start('Reintentar'),
  error:'<p>No se pudo abrir la entrada. Comprueba la conexión a Internet.</p>'+start('Reintentar')
 }
 return '<div class="netGate" role="status">'+(text[net.state]||'')+'</div>'
}
function lobby(s,reset){
 const host=s.host
 const infoOpen=app.querySelector?.("#roomInfo")?.checked
 // Al abrir la entrada desde Internet, el QR pasa a servir para wifi y para datos.
 if(s.net?.host&&s.net.host!==gate)ip=gate=s.net.host
 if(!s.ips?.includes(ip))ip=s.ips?.[0]
 const far=!!ip&&ip===s.net?.host
 const link=far?'https://'+ip+'/?sala='+s.code:'http://'+ip+(ip?.endsWith('.local')?'':':'+location.port)+'/?sala='+s.code
 const invite=ip?`<aside class="invite"><img alt="Escanea para unirte a la sala" src="/qr?ip=${ip}&sala=${s.code}"><span class="badge">Código de sala</span><strong>${s.code.slice(0,3)} ${s.code.slice(3)}</strong><p>${far?'Escanea el QR con tu móvil, con wifi o con datos.':'Escanea el QR con tu móvil en la misma red wifi.'}</p><details><summary>Conexión manual</summary><code>${link}</code></details>${s.ips.length>1?'<label>Dirección del QR<select id="ip">'+s.ips.map(x=>'<option '+(x===ip?'selected':'')+'>'+x+'</option>').join('')+'</select></label>':''}${netPanel(s.net)}</aside>`:'<aside class="invite">Conecta el portátil a la wifi de los jugadores.</aside>'
 const groups=[0,1].map(t=>s.players.filter(p=>p.team===t))
 const music=s.mode===9||s.program?.includes(9)
 const spy=s.mode===8,duo=!music&&!spy&&s.players.length===2
 const balanced=!music&&!spy&&groups.every(g=>g.length===1)
 const missing=spy?Math.max(0,3-s.players.length):groups.reduce((n,g)=>n+Math.max(0,2-g.length),0)
 const cards=groups.map((g,i)=>`<section><div class="teamTitle"><h2>${s.names[i]}</h2><b>${g.length}</b></div>${g.map(p=>`<div class="person">${face(s,p.name)||'<i>'+esc([...p.name][0].toUpperCase())+'</i>'}<span>${esc(p.name)}${p.name===s.me?' (tú)':''}</span>${host?['move','remove'].map(op=>`<button data-op="${op}" data-arg="${p.id}" title="${op==='move'?'Cambiar de equipo a':'Quitar a'} ${esc(p.name)}">${icon(op)}</button>`).join(''):''}</div>`).join('')}${'<div class="vacant"><i>+</i>Plaza libre</div>'.repeat(Math.max(0,2-g.length))}</section>`).join('')
 const hint=spy?'Mínimo tres personas. Los equipos no cuentan en este juego.':duo?(balanced?"Ensayo con dos móviles disponible. Para una partida normal hacen falta cuatro jugadores.":"Pulsa Repartir al azar para dejar un móvil por equipo y poder ensayar."):s.players.length<4?'Faltan '+(4-s.players.length)+(s.players.length===3?' jugador':' jugadores')+' para empezar.':missing?'Reparte al menos dos personas por equipo.':'Todo listo para empezar.'
 app.innerHTML=`<div class="heading"><div><div class="badge">${games[s.mode]||"Gran Jaleoo"}${host?'':' · '+s.code}</div><h1>Sala de espera</h1></div></div>
 ${host?'<label class="infoToggle"><input type="checkbox" id="roomInfo" '+(infoOpen?"checked":"")+'> Ver QR y opciones · '+s.code+'</label>':""}
 <div class="roomActions">${studioButton(s.code)}${music?btn('testDJ','Probar sonido y pulsador'):''}${host&&!s.me?btn('hostPlay','Participar también'):''}</div>
 ${s.program?'<p>'+s.program.map(i=>games[i]).join(' · ')+'</p>':''}<div class="${host?'board':''}">${host?invite:''}<div class="roster"><div class="teamTitle"><b class="label">${icon('users')} ${s.players.length} ${s.players.length===1?'jugador':'jugadores'}</b>${host?btn('shuffle','Repartir al azar','','',s.players.length===0):''}</div><div class="grid">${cards}</div></div></div>
 <div class="controls"><p>${hint}</p>${s.lead?balanced?btn("practice","Ensayar con 2 móviles","primary"):'<button data-op="start" class="primary" '+(missing?'disabled':'')+'>Empezar partida '+icon('start')+'</button>':''}</div>${reset}`
}

const logo='<div class="logo"><i></i>Jaleoo</div><small class="slogan">Que empiece el lío</small>'
function warn(msg){notice.textContent=msg;clearTimeout(alertTimer);alertTimer=setTimeout(()=>notice.textContent='',3600)}
/* Panel de concurso */
function tiles(text){
 return text.split(' ').map(word=>'<span class="piece" style="--n:'+word.length+'">'+[...word].map(c=>c==='_'?'<i class="blank"></i>':'<i>'+c+'</i>').join('')+'</span>').join(' ')
}
function verdict(s){
 const [title,detail]={
  stalled:['Panel cerrado','Dos turnos seguidos sin letra ni acierto. Cada equipo conserva sus puntos.'],
  solved:['¡Panel resuelto!','La respuesta llegó a tiempo.'],
  complete:['¡Todas las letras!','Has completado el panel.'],
  wrong:['Respuesta incorrecta','La frase no coincide. Conservas los puntos de las letras.'],
  timeout:['Tiempo agotado',s.stage?'El reloj llegó a cero sin recibir una solución a tiempo.':'Fin de los 90 segundos.'],
  void:['Turno anulado','El anfitrión ha anulado este turno.'],
  deck:['Diez tarjetas completadas','Fin del turno de Mímica.']
 }[s.reason]
 return `<div role="status" class="verdict ${s.reason}"><h1>${title}</h1><p>${detail}</p>
 ${s.solution?'<div class="cue">Solución</div><div class="answer">'+s.solution+'</div>':''}
 <div class="award"><b>${s.score}</b> puntos de turno ${s.ms>0?' · '+(Math.ceil(s.ms/100)/10).toLocaleString('es-ES',{minimumFractionDigits:1})+' s restantes':''}</div></div>`
}
let timerId
function clockFace(s,delay){
 clearInterval(timerId)
 const el=document.querySelector('#left')
 if(!el||!['play','observe','spinDJ','hintDJ','listenDJ','replyDJ','celebrateDJ'].includes(s.phase))return
 const until=performance.now()+s.ms-delay/2
 el.setAttribute?.('role','timer')
 const update=()=>{
  const t=Math.max(0,until-performance.now());tickSound(s,t)
  el.textContent=t<10000?(Math.ceil(t/100)/10).toFixed(1).replace('.',','):Math.floor(Math.ceil(t/1000)/60)+':'+String(Math.ceil(t/1000)%60).padStart(2,'0')
  el.classList.toggle('urgent',t<10000)
  el.style.setProperty('--time',100*t/(s.seconds?s.seconds*1000:60000)+'%')
  if(!t)clearInterval(timerId)
 }
 timerId=setInterval(update,80);update()
}

function recentRoom(id){
 try{
  const c=id||localStorage.jaleooRecent
  if(!/^\d{6}$/.test(c))return
  const info=JSON.parse(localStorage['jaleooRoom'+c]||'null')
  if(info&&Date.now()-info.time<21600000)return {...info,code:c}
  if(info)forgetRoom(c)
 }catch{}
}
function rememberRoom(s){
 if(!s.code||(!admin&&!key)||(!s.me&&!s.host))return
 try{
  if(s.phase==='lobby'||s.phase==='done'||s.phase==='empty'){
   if(localStorage.jaleooRecent===s.code)delete localStorage.jaleooRecent
   return
  }
  const prev=recentRoom(s.code)
  if(localStorage.jaleooRecent===s.code&&prev&&prev.admin===admin&&prev.key===key&&prev.me===s.me&&Date.now()-prev.time<30000)return
  localStorage['jaleooRoom'+s.code]=JSON.stringify({admin,key,me:s.me,time:Date.now()})
  localStorage.jaleooRecent=s.code
 }catch{}
}
function forgetRoom(c){
 roomSession.remove('host'+c);roomSession.remove('player'+c)
 try{delete localStorage['jaleooRoom'+c];if(localStorage.jaleooRecent===c)delete localStorage.jaleooRecent}catch{}
}
let recoveryCheck=0
async function refreshRecovery(online=true){
 const seq=++recoveryCheck
 if(offline||app.className!=='menu home')return
 const previous=app.querySelector?.('[data-op="recover"]')
 const saved=recentRoom()
 if(!online||!saved){previous?.remove();return}
 if(previous&&previous.dataset.arg!==saved.code)previous.remove()
 let valid
 try{
  const res=await fetch('/api',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({op:'recoverable',code:saved.code,admin:saved.admin,key:saved.key}),signal:requestSignal(2400)})
  if(res.ok)valid=(await res.json()).recoverable
 }catch{}
 if(seq!==recoveryCheck||app.className!=='menu home')return
 const current=recentRoom()
 if(!current||current.code!==saved.code||current.admin!==saved.admin||current.key!==saved.key)return
 if(valid!==true){
  previous?.remove()
  if(valid===false)forgetRoom(saved.code)
  return
 }
 if(!app.querySelector('[data-op="recover"]'))app.querySelector('footer')?.insertAdjacentHTML('beforebegin',btn('recover','Volver a la sala '+saved.code,'primary',saved.code))
}
function requestSignal(ms){
 if(typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function')return AbortSignal.timeout(ms)
 if(typeof AbortController==='undefined')return undefined
 const controller=new AbortController()
 setTimeout(()=>controller.abort(),ms)
 return controller.signal
}
const roomSession={
 get(name){try{return sessionStorage.getItem(name)||''}catch{return ''}},
 set(name,value){try{sessionStorage.setItem(name,value)}catch{}},
 remove(name){try{sessionStorage.removeItem(name)}catch{}}
}
let requestId=0,polling=false,requestStarted=0,myTurn=false
async function sync(op,extra={}){
 if(busy&&Date.now()-requestStarted>6500){requestId++;busy=false;polling=false}
 if(busy&&!(op&&polling)){if(op){await new Promise(r=>setTimeout(r,120));return sync(op,extra)}return}
 const id=++requestId,started=performance.now();polling=!op;busy=true;requestStarted=Date.now()
 try{
  const res=await fetch(op==='join'&&extra.photo?'/api/foto':'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,key,admin,rev:state.rev,op,...extra}),signal:requestSignal(4500)})
  if(res.ok===false)throw Error('Conexión')
  const s=await res.json();if(id!==requestId)return
  connection(true)
  if(s.error){if(op!=='buzzDJ'&&op!=='next')warn(s.error);return}
  if(s.closed){forgetRoom(code);roomSession.remove('code');state={};await returnHome();warn('Sala y fotos borradas.');return}
  if(s.phase==='entry'){forgetRoom(code);stamp='';warn('Sala no encontrada. Comprueba el código.');entry();return}
  if(s.pin){window.alert('Código de regreso de '+s.name+' · '+s.pin+'\nVálido una vez durante 5 minutos. Compártelo solo con esa persona.');return}
  if(s.admin){admin=s.admin;roomSession.set('host'+s.code,admin)}
  if(s.key){stamp='';key=s.key;roomSession.set('player'+s.code,key)}
  if(s.code&&location.search!=='?sala='+s.code)history.replaceState(null,'','/?sala='+s.code)
  if(s.code){code=s.code;roomSession.set('code',code)}
  
  rememberRoom(s)
  const turn=!!s.mine&&['ready','bid','play'].includes(s.phase)
  if(turn&&!myTurn)globalThis.navigator?.vibrate?.(200)
  myTurn=turn
  state=s
  const tag=[s.code,s.rev,s.phase,s.me,s.ips,s.tv,s.net?.state,s.net?.progress].join('/')
  if(tag!==stamp){if(!s.me&&((s.phase==='lobby'&&document.querySelector('#join'))||(!s.host&&document.querySelector('#rejoin')&&!['lobby','done','paused'].includes(s.phase)))&&stamp.startsWith(s.code+'/')){stamp=tag}else{draw(s);stamp=tag}}
  clockFace(s,performance.now()-started)
 }catch(e){if(id===requestId)connection(false)}
 finally{if(id===requestId)busy=false}
}
function nextLabel(s){
 if(s.stage===7)return !s.recap?'Siguiente finalista':'Continuar'
 if(!s.recap)return 'Siguiente turno'
 if(s.round<s.rounds)return 'Siguiente ronda'
 if(s.mode!==-1)return 'Ver clasificación'
 const sequence=s.program||[0,1,2,3,4,5,6,7]
 const next=sequence[sequence.indexOf(s.stage)+1]
 return next===7?'Elegir finalistas':next===undefined?'Siguiente prueba':'Siguiente · '+games[next]
}
function roundBanner(s){
 if(!s.roundResult)return ''
 if(s.stage===9&&s.roundResult.winner===null)return '<div class="roundWin"><strong>Sin aciertos · 0 puntos</strong></div>'
 const {winner:w,points,credit}=s.roundResult
 const tie=w===null
 const label=tie?'Empate en la ronda':'Gana la ronda'
 const name=tie?'Ambos equipos':s.names[w]
 const n=points[w??0]
 const detail=tie?'Cada equipo obtiene '+n+' pts':s.names[1-w]+' · '+points[1-w]+' pts'
 const add=points.some((p,t)=>credit[t]!==p)?'<div>Al marcador · '+s.names.map((name,t)=>esc(name)+' +'+credit[t]).join(' / ')+'</div>':''
 return '<div class="roundWin win'+w+'"><small>'+label+'</small><strong>'+esc(name)+' · '+n+' pts</strong><div>'+esc(detail)+'</div>'+add+'</div>'
}
function roundReview(s){
 if(s.phase!=='summary')return ''
 if(!s.recap)return '<p>Soluciones al terminar ambos turnos.</p>'
 if(!s.recap.length||s.stage===3)return ''
 return '<details><summary>Soluciones de la ronda</summary>'+s.recap.map((x,i)=>'<div class="solution"><p>'+(s.names[x.side]?esc(s.names[x.side])+' · ':'')+esc(x.question)+'<br><b>'+esc(x.solution)+'</b></p>'+btn('flag','¿Un error?','flat',i)+'</div>').join('')+'</details>'
}
function musicUI(s){
 const f=s.phase,player=s.rep>=0,dj=s.dj>=0,plays=dj&&s.dj===s.loader
 const who=esc(s.reps[s.side]||''), pair=s.reps.map(esc).join(' · ')
 const time='<div class="rail"><div id="left"></div><b>'+pair+'</b></div>'
 let html='<div class="tag">Dale al Play · '+s.round+'/'+s.rounds+'</div>'
 if(f!=='summary'&&globalThis.window?.jaleooFace&&s.players?.some(p=>p.photo)){
  const reps=s.side==null?s.reps:[s.reps[s.side]]
  html+='<div class="photoDuel">'+reps.map(name=>'<span>'+window.jaleooFace(s,name)+esc(name)+'</span>').join('')+'</div>'
 }
 if(f==='summary')return roundBanner(s)+html+'<h2>'+esc(s.recap[0].solution)+'</h2><p>'+esc(s.recap[1].solution)+'</p>'+(s.lead?btn('next',nextLabel(s),'primary'):'')
 html+='<p>'+(dj?'Eres DJ · Mantén tu pantalla en privado':player?'Representas al '+esc(s.names[s.rep].toLowerCase()):'En juego · '+pair)+'</p>'
 if(f==='spinDJ')return html+(dj?'<div class="discDJ" aria-hidden="true"></div><h2>Sorteando canción</h2>':'<h2>Preparando la ronda</h2>')+time+'<p>DJ · '+s.djs.map(esc).join(' y ')+'</p>'
 if(plays&&s.video)html='<div id="djHeading">'+html
 if(s.hintNo&&f!=='hintDJ')html+='<div class="badge">Pista '+s.hintNo+' de 3 · Canto · '+s.reward+' pts</div><h2>'+esc(s.hintText)+'</h2>'
 if(dj)html+='<h2>'+esc(s.title)+'</h2><p>'+esc(s.artist)+'</p>'
 if(plays&&s.video){
   html+='</div><div id="djSlot">'+btn('loadDJ','Mostrar vídeo aquí','primary')+'<p>Pulsa para cargar YouTube aquí. Después toca ▶ dentro del vídeo sin salir de Jaleoo.</p><p><a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">Condiciones de YouTube</a> · <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacidad de Google</a></p></div><p id="djNotice" role="status"></p>'
  html+='<div id="djControls">'
 }
 if(f==='hintDJ')html+=time+'<div class="screen hintAlert"><h1>¡Atención! Pista '+s.hintNo+' de 3</h1><p>'+(s.hintNo===1?'Vuelve la música':'Pista escrita')+' · '+s.reward+' puntos</p></div>'+(player?btn('buzzDJ','Preparado','buzzerDJ teamDJ'+s.rep,'',true):'')
 else if(f==='celebrateDJ'){
  html+=time+'<h1>¡Acierto!</h1><h2>'+who+'</h2>'
  if(plays)html+='<p>Si la música no arranca, pulsa reproducir en el vídeo.</p>'
  if(plays||s.host)html+=btn('skipSongDJ','Pasar canción','primary')
 }else if(f==='cueDJ'){
  if(plays)html+=btn('playInsideDJ','▶ Reproducir aquí','primary')+'<details><summary>¿No suena o no aparecen los pulsadores?</summary><p>Si la música ya suena en otro equipo, activa el reloj. El audio externo se pausa a mano al llegar a cero. También puedes cargar un archivo desde el reproductor.</p><p><a href="https://www.youtube.com/watch?v='+s.video+'&t='+s.start+'" target="_blank" rel="noopener">Abrir en YouTube</a></p>'+btn('manualDJ','Activar pulsadores · 10 s')+btn('loadDJ','Recargar reproductor')+'</details>'+btn('swapDJ','Pasar el reproductor al otro DJ','flat')
  else html+='<p>Reproduce '+esc(s.djs[s.loader])+'</p><h2>Espera a que suene la música</h2>'+(player?btn('buzzDJ','Preparado','buzzerDJ teamDJ'+s.rep,'',true):'')
  if(plays||s.host)html+=s.hintNo?btn('skipClipDJ','No carga · Pasar a la segunda pista','flat'):btn('changeDJ','Vídeo no disponible · Cambiar canción','flat')
 }else if(f==='listenDJ'){
  html+=time
  if(s.side!=null)html+='<h2>'+(s.rep===s.side?'¡Has pulsado primero!':'Cantará '+who)+'</h2><p>Espera a que termine el fragmento.</p>'
  else html+=(player?btn('buzzDJ','¡La sé!','buzzerDJ teamDJ'+s.rep):'<h2>¿Quién pulsa primero?</h2>')+(s.canSkip?btn('laterDJ','No suena la canción · Adelantar 15 s','flat'):'')
 }else if(['replyDJ','judgeDJ','disputeDJ'].includes(f)){
  if(f==='replyDJ')html+=time
  if(s.rep===s.side)html+='<h1>'+(s.bounce?'¡Rebote! ':'')+'¡A cantar!</h1><p>Canta un fragmento para que el DJ lo reconozca.</p>'
  else if(player&&!s.bounce)html+='<h1>Espera al rebote</h1>'
  else html+='<h2>Canta '+who+'</h2>'
  if(plays){
   const pts=s.reward||(s.bounce?50:100)
   html+=btn('voteDJ','Acierto · '+pts+' puntos','primary',pts)+btn('voteDJ','Fallo','flat',0)
  }
 }
 if(s.host&&f!=='celebrateDJ'||s.lead&&f==='cueDJ')html+=btn('void','Anular ronda','flat')
 return html+(plays&&s.video?'</div>':'')
}
let rehearsing=false
// Vídeo de discográfica: el ensayo debe fallar si la partida va a fallar.
const demoVideo='kJQP7kiw5Fk'
// YouTube rechaza la música de discográficas (error 150) en páginas con IP numérica.
// Solo el reproductor se carga con un nombre que apunta a ese mismo equipo.
function djHost(){
 const {hostname:h,port}=location
 if(!/^\d+(\.\d+){3}$/.test(h))return ''
 return 'http://'+(h==='127.0.0.1'?'localhost':h.replaceAll('.','-')+'.sslip.io')+(port?':'+port:'')
}
function soundcheck(){
 globalThis.window?.JaleooSound?.scene({stage:9,phase:'check'},true)
 if(document.querySelector('#checkDJ'))return
 app.innerHTML='<section id="checkDJ"><small>Dale al Play</small><h1>Ensayo individual</h1><p>Prueba el volumen con un vídeo de ejemplo. No afecta a la partida. Al cargarlo conectarás con YouTube.</p><div id="djSlot">'+btn('loadDJ','Cargar YouTube')+'</div><p id="djNotice" role="status">Pulsa reproducir en el vídeo.</p><p>Puedes probar el pulsador incluso sin vídeo. Al pulsar se pausa la reproducción.</p>'+btn('checkBuzz','¡La sé!','primary')+'<p id="checkResult" role="status"></p>'+btn('endTest','Volver a la sala')+'</section>'
}
async function checkBuzz(){
 const result=document.querySelector('#checkResult')
 if(!result||result.dataset.busy)return
 result.dataset.busy='1'
 document.querySelector('#djFrame')?.contentWindow?.postMessage('pause','*')
 result.textContent='Pulsación detectada…'
 const start=performance.now()
 try{
  const res=await fetch('/health',{method:'HEAD',cache:'no-store',signal:requestSignal(2400)})
  if(res.status!==204)throw Error()
  result.textContent='Pulsador activo · Ida y vuelta al servidor en '+Math.round(performance.now()-start)+' ms'
 }catch{result.textContent='El servidor no responde. Revisa la conexión y vuelve a pulsar.'}
 finally{delete result.dataset.busy}
}
function loadDJ(){
 const slot=document.querySelector('#djSlot')
 const id=rehearsing?demoVideo:state.video
 if(!slot||!id)return
 const video=document.createElement('iframe')
 video.id='djFrame';video.title='YouTube · Reproductor del DJ'
 video.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';video.referrerPolicy='strict-origin-when-cross-origin'
 const path='/dj#'+id+(rehearsing?':0:demo':':'+state.start+(state.phase==='celebrateDJ'?':encore':''))
 video.src=djHost()+path
 // Algunos routers no resuelven nombres que apuntan a la red local.
 if(djHost())setTimeout(()=>{if(document.querySelector('#djFrame')===video&&!video.dataset.loaded)video.src=path},6000)
 if(rehearsing)setTimeout(()=>{if(document.querySelector('#djFrame')===video&&rehearsing){const n=document.querySelector('#djNotice');if(!n.dataset.played)n.textContent='Si el vídeo no carga, comprueba Internet o prueba otro dispositivo.'}},12000)
 slot.replaceChildren(video)
 const note=document.querySelector('#djNotice')
 if(note)note.textContent='Pulsa ▶ dentro del vídeo. Si no carga, elige un archivo de audio.'
 video.scrollIntoView?.({block:'nearest'})
 setTimeout(()=>{if(document.querySelector('#djFrame')===video&&state.phase==='cueDJ'){const note=document.querySelector('#djNotice');if(!video.dataset.ready)note.textContent=state.hintNo?'Si no carga, cambia de DJ o pasa a la segunda pista.':'Si el vídeo no carga, pasa el reproductor al otro DJ o cambia de canción.'}},12000)
}
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('message',e=>{
 const frame=document.querySelector('#djFrame')
 if(!frame||e.source!==frame.contentWindow||!e.data||e.data.id!==(rehearsing?demoVideo:state.video))return
 if(['loaded','ready'].includes(e.data.dj))frame.dataset[e.data.dj]='1'
 if(e.data.dj==='loaded')return
 const text=document.querySelector('#djNotice')
 const blocked=e.data.dj==='error'&&[101,150].includes(e.data.code)
 if(rehearsing){
  if(e.data.dj==='ready'){text.textContent='Reproductor listo. Pulsa ▶ para probar el sonido.';return}
  text.dataset.played='1'
  text.textContent=e.data.dj==='playing'?'Vídeo en marcha. Comprueba el volumen.':e.data.dj==='ended'?'Fin del ejemplo.':blocked?'YouTube bloquea la música en esta conexión. En la partida usa «Abrir en YouTube» o un archivo de audio.':'No se pudo reproducir el vídeo. Prueba otro dispositivo.'
  return
 }
 if(e.data.dj==='ready'){
  text.textContent='Reproductor listo. Toca ▶ en el vídeo.'
  if(frame.dataset.wanted&&state.phase==='cueDJ')frame.contentWindow.postMessage('start','*')
  delete frame.dataset.wanted
  return
 }
 if(e.data.dj==='playing')text.textContent=''
 if(e.data.dj==='playing'&&['replyDJ','judgeDJ','disputeDJ'].includes(state.phase))frame.contentWindow.postMessage('pause','*')
 if(e.data.dj==='playing'&&state.phase==='cueDJ')sync('playingDJ',{rev:state.rev})
 if(['error','ended'].includes(e.data.dj))text.textContent=state.phase==='celebrateDJ'?'Pulsa Pasar canción para continuar.':state.hintNo?'No hay reproducción. Pasa a la segunda pista.':blocked?'YouTube no permite este vídeo aquí. Cambia de canción o ábrelo en YouTube.':'Vídeo no disponible. Usa un archivo local, cambia de DJ o cambia de canción.'
})
function keepPlayer(s){
 const frame=document.querySelector('#djFrame')
 if(!frame?.getAttribute)return false
 const controls=document.querySelector('#djControls')
 const src=frame.getAttribute('src').replace(/^http.*(?=\/dj#)/,'')
 if(s.video&&controls&&(s.phase==='celebrateDJ'?src.split(':')[0]==='/dj#'+s.video:src==='/dj#'+s.video+':'+s.start)){
  const rendered=musicUI(s)
  const heading=document.querySelector('#djHeading')
  if(heading)heading.innerHTML=rendered.split('</div><div id="djSlot">')[0].replace('<div id="djHeading">','')
  const content=rendered.split('<div id="djControls">')[1]
  if(content){
   controls.innerHTML=content.slice(0,-6)
   if(s.phase==='celebrateDJ'&&!frame.dataset.celebrated){
    frame.dataset.celebrated='1'
    frame.contentWindow.postMessage('celebrate','*')
   }else if(['replyDJ','judgeDJ','disputeDJ'].includes(s.phase))frame.contentWindow.postMessage('pause','*')
   return true
  }
 }
 frame.contentWindow?.postMessage('pause','*')
 return false
}

/* Decorado de cada prueba, marcador y herramientas del anfitrión */
function decor(set){if(document.body?.dataset)document.body.dataset.set=set}
const bug=document.querySelector('#scorebug')
function scorebug(s){
 const visible=s?.names?.length===2&&s.scores?.length===2&&s.stage!=null&&s.stage!==8&&!['lobby','done','empty'].includes(s.phase)
 bug.hidden=!visible
 if(!visible)return
 const turn=['ready','play','observe','bid','replyDJ'].includes(s.phase)?s.side:null
 bug.innerHTML=s.names.map((name,t)=>'<div class="team'+t+(t===turn?' on':'')+'"><span>'+esc(name.replace('Equipo ',''))+'</span><b>'+Number(s.scores[t])+'</b></div>').join('')
 bug.setAttribute?.('aria-label','Marcador. '+s.names.map((name,t)=>name+' '+Number(s.scores[t])+' puntos'+(t===turn?', en juego':'')).join('. '))
}
function dropList(s){
 if(s.stage===8)return ''
 const leaving=s.players.filter(p=>p.gone)
 return '<details class="recoverSeat"><summary>Quitar jugador</summary><p>Si alguien se ha ido. Sale al terminar el turno en curso.'+(leaving.length?' Saliendo: '+leaving.map(p=>esc(p.name)).join(', ')+'.':'')+'</p>'+s.players.filter(p=>p.name!==s.me&&!p.gone).map(p=>btn('remove',esc(p.name),'flat',p.id)).join('')+'</details>'
}
// Lo que necesita saber quien espera: cuándo le toca y cómo va su equipo.
function waitCard(s){
 if(screen==='local'||!s.me||s.mine||s.stage===8||s.dj>=0||s.rep>=0||['lobby','done','paused','empty','select'].includes(s.phase))return ''
 const team=s.players?.find(p=>p.name===s.me)?.team
 if(team===undefined)return ''
 const playing=(s.stage===1||s.stage===2)&&s.phase!=='summary'&&s.reps?.includes(s.me)
 const text=s.late?'Entras en el siguiente turno':playing?'Juegas esta ronda':s.next===1?'Te toca a continuación':s.next?'Te toca dentro de '+s.next+({1:' paneles',2:' rondas'}[s.stage]||' turnos'):s.next===0?'No te toca más en esta prueba':''
 return '<aside class="waitCard">'+(text?'<strong>'+text+'</strong>':'')+'<p>'+[team,1-team].map(t=>'<span>'+esc(s.names[t])+(t===team?' · tu equipo':'')+' <b>'+Number(s.scores[t])+'</b></span>').join('')+'</p></aside>'
}
function hostTools(){
 const tools=[...app.querySelectorAll('[data-op=void],[data-op=pause],[data-op=reset],.recoverSeat')].filter(el=>!el.closest('#djControls'))
 if(!tools.length)return
 const box=document.createElement('div')
 box.className='hostTools'
 box.setAttribute('role','group');box.setAttribute('aria-label','Opciones de la partida')
 box.append(...tools);app.append(box)
}
// Rebuilding the screen drops keyboard focus. Return it to the same control or to the new question.
function restoreFocus(held){
 if(!held||app.contains(document.activeElement))return
 const same=['hit','skip','defer'].includes(held)&&app.querySelector('[data-op='+held+']:enabled')
 const target=same||app.querySelector('.question,.finalQ,.screen,h1,.chyron,h2,.tag')
 if(!target)return
 if(!same)target.tabIndex=-1
 target.focus({preventScroll:true})
}
function draw(s){
 const held=app.contains?.(document.activeElement)&&(document.activeElement.dataset.op||'other')
 paint(s)
 if(held)restoreFocus(held)
}
function paint(s){
 globalThis.window?.jaleooTurn?.(s)
 decor(s.phase==='done'||(s.stage??s.mode)===-1?'home':s.stage??s.mode)
 scorebug(s)
 if(rehearsing&&s.phase==='lobby'&&(s.mode===9||s.program?.includes(9)))return soundcheck()
 rehearsing=false
 globalThis.window?.JaleooSound?.scene(s,screen==='room')
 if(s.stage===9&&keepPlayer(s))return
 if(s.phase==='paused'){
  clearInterval(timerId)
  const title=games[s.stage]||games[s.mode]||'Gran Jaleoo'
  return page('<small>'+(screen==='local'?'Partida local':'Sala '+esc(s.code))+'</small><h1>Partida en pausa</h1><h2>'+esc(title)+'</h2><p>'+s.names.map((name,i)=>esc(name)+' · '+s.scores[i]+' pts').join(' &nbsp; / &nbsp; ')+'</p>'+(s.lead?'<p>Cuando todo el mundo esté listo, reanuda el turno.</p>'+btn('resume','Reanudar partida','primary'):'')+btn('menu','Menú principal','flat'))
 }
 if(s.phase==='empty')return page('<h1>'+(s.storage?'No se pudo guardar el historial':'Sin retos nuevos')+'</h1><p>'+esc(games[s.stage]||'Jaleoo')+' · '+(s.storage?'Comprueba el almacenamiento antes de continuar.':'La partida se ha detenido para evitar repeticiones. El historial se conserva.')+'</p>'+btn('menu','Menú principal','primary'))
 renderState(s)
 if(app.children&&document.createElement){
  app.insertAdjacentHTML?.('beforeend',waitCard(s))
  if(s.phase!=='lobby')hostTools()
  if(s.phase==='summary'||s.phase==='done')layoutResults(s)
 }
 // Toda pantalla de turno tiene un título para quien usa lector de pantalla.
 const tag=app.querySelector?.('.tag')
 if(tag&&!app.querySelector('h1')){tag.setAttribute('role','heading');tag.setAttribute('aria-level','1')}
 onScene(s)
 if(s.phase==='done'&&(s.spy||s.scores[0]!==s.scores[1]||Number.isInteger(s.winner)))celebrate()
 if(s.stage!=null&&s.phase!=='done'){
  if(tag)tag.insertAdjacentHTML('afterbegin',glyph(s.stage===9?11:s.stage))
 }
}
function layoutResults(s){
 const panels=[...app.children].filter(el=>el.matches('details:not(.recoverSeat),table.breakdown'))
 if(!panels.length)return
 const main=document.createElement('div'),side=document.createElement('div')
 main.className='resultMain';side.className='resultSide'
 for(const el of [...app.children])if(!el.matches('.hostTools'))(panels.includes(el)?side:main).append(el)
 app.prepend(main,side);app.classList.add('resultSplit')
 const toggle=document.createElement('button')
 toggle.type='button';toggle.className='resultSwitch flat'
 side.id='resultDetails'
 toggle.setAttribute('aria-controls',side.id)
 const title=s.phase==='done'?'Ver desglose':'Ver respuestas'
 toggle.textContent=title
 toggle.setAttribute('aria-expanded','false')
 toggle.onclick=()=>{
  const visible=app.classList.toggle('showDetails')
  toggle.textContent=visible?'Volver al resultado':title
  toggle.setAttribute('aria-expanded',String(visible))
  if(visible&&!side.querySelector('details[open]')&&side.querySelector('details'))side.querySelector('details').open=true
 }
 app.prepend(toggle)
 for(const panel of panels){
  if(panel.tagName!=='DETAILS')continue
  panel.name='round-reviews'
  const rows=[...panel.children].filter(el=>el.tagName!=='SUMMARY')
  const size=globalThis.innerWidth<=740?1:rows.some(el=>el.textContent.length>130)?2:3
  if(rows.length<=size)continue
  const pages=Math.ceil(rows.length/size)
  let current=0
  const nav=document.createElement('div')
  nav.className='resultPages'
  nav.innerHTML='<button type="button" aria-label="Página anterior">‹</button><output aria-live="polite"></output><button type="button" aria-label="Página siguiente">›</button>'
  const show=delta=>{
   current=(current+delta+pages)%pages
   rows.forEach((row,i)=>row.hidden=Math.floor(i/size)!==current)
   nav.querySelector('output').textContent=(current+1)+' / '+pages
  }
  nav.firstElementChild.onclick=()=>show(-1)
  nav.lastElementChild.onclick=()=>show(1)
  panel.append(nav);show(0)
 }
}
function renderState(s){
 app.className=s.phase==='lobby'&&(s.me||s.host)?'lobby':s.phase+' side'+s.side
 topLink.textContent='Menú principal'
 if(s.phase==='entry'){
  app.innerHTML=logo+'<form id="enter"><label>Código de sala<input name="code" inputmode="numeric" pattern="[0-9]{6}" required></label><button class="primary">Entrar</button></form>';return
 }
 if(!s.host&&!s.me){
  app.innerHTML=logo+(s.phase==='lobby'?joinForm(s):s.phase==='done'?'<h2>Partida terminada</h2>':(s.open?joinForm(s):'')+'<details class="comeBack"'+(s.open?'':' open')+'><summary>Ya estaba jugando: recuperar mi puesto</summary><form id="rejoin"><h2>Recuperar mi puesto</h2><p>Pide al anfitrión que pulse «Recuperar jugador» y elija tu nombre.</p><label>Código de regreso<input name="pin" maxlength="8" minlength="8" autocomplete="off" autocapitalize="characters" required></label><button class="primary">Volver a jugar</button></form></details>');return
 }
 const score='<div class="grid scorecard">'+s.names.map((n,i)=>'<section>'+n+'<h2>'+s.scores[i]+'</h2></section>').join('')+'</div>'
 const pause=s.host&&s.phase!=='lobby'&&s.phase!=='done'?btn('pause','Pausar partida','flat'):''
 const reset=pause+(s.host&&!offline&&screen!=='local'&&s.phase!=='lobby'?(s.phase==='done'?'':'<details class="recoverSeat"><summary>Recuperar jugador</summary><p>Elige quién ha perdido el acceso. Al usar el código se cerrará su sesión anterior.</p>'+s.players.filter(p=>p.name!==s.me).map(p=>btn('ticket',esc(p.name),'flat',p.id)).join('')+'</details>'+dropList(s))+btn('reset','Volver a la sala','flat'):s.lead&&s.phase==='done'&&screen!=='local'?btn('reset','Volver a la sala','flat'):'')
 const wipe=s.host&&!offline&&screen!=='local'?btn('close','Borrar sala y fotos','flat'):''
 if(s.phase==='lobby')return lobby(s,wipe)
 if(s.phase==='done'){app.innerHTML=results(s,score)+reset+wipe;return}
 if(s.stage===9){
  app.innerHTML=musicUI(s)+reset
  if(['cueDJ','hintDJ'].includes(s.phase)&&s.video&&s.dj===s.loader&&document.querySelector('#djSlot')?.replaceChildren)loadDJ()
  return
 }
 if(s.stage>=3){if(s.stage===7)app.className+=' grandStage';app.innerHTML=roundBanner(s)+extraUI(s)+roundReview(s)+reset;return}
 if(s.stage===2){
  app.innerHTML=roundBanner(s)+bidScreen(s,btn,esc)+roundReview(s)+(s.host&&s.phase==='play'?btn('void','Anular turno','flat'):'')+omit(s)+reset
  return
 }
 let html='<div class="tag">'+(s.practice?'Ensayo · ':'')+(s.stage?'Giro clave · '+s.round+'/'+s.rounds:'Mímica · '+s.round+'/'+s.rounds)+'</div>'+(s.stage&&s.phase==='ready'?versus(s):'<h2 class="chyron">'+face(s,s.active)+'<span>'+esc(s.active)+'</span> <small>'+s.names[s.side]+'</small></h2>')
 if(s.phase==='ready')html+=s.mine?'<p>'+(s.stage?'Compartís un panel. Gira y elige una letra. Después, resuelve por 100 puntos o pasa el turno. Puedes resolver sin descubrir ninguna letra.':s.practice?'Solo tú ves la palabra. Haz el gesto para que la otra persona adivine o simula el resultado con Acierto y Pasar.':'Mira la palabra sin enseñarla. Tu equipo adivina tus gestos. Si aciertan la idea, cuenta. Por ejemplo, «trepar» vale para «escalar».')+'</p>'+btn('go','Empezar · '+s.seconds+' s','primary'):'<p>Esperando a que empiece el jugador desde su móvil.</p>'
 html+=omit(s)
 if(s.phase==='summary')html+=verdict(s)+(s.stage?'':undoButton(s,btn))+(s.lead?btn('next',nextLabel(s),'primary'):'')
 if(s.phase==='play'){
  html+='<div class="rail"><div id="left"></div><b>'+s.score+' pts</b></div>'
  if(!s.stage)html+=s.mine?'<div class="screen"><h1>'+esc(s.word)+'</h1><p>Se aceptan sinónimos</p></div><div class="calls">'+btn('hit','Acierto','primary')+btn('skip','Pasar')+'</div>':'<div class="screen"><h1>¡Atención al mimo!</h1></div>'
  else{
   html+='<div class="screen panel"><div class="cue">'+s.topic+'</div><div id="mask">'+tiles(s.mask)+'</div></div><p class="letter-status" role="status">'+(s.message||'')+'</p>'
   if(s.mine){
    const draft=document.querySelector('#solve input')?.value||''
    html+=s.solving?'<form id="solve"><input name="guess" maxlength="120" autocapitalize="off" autocomplete="off" aria-label="Solución" required placeholder="Frase completa" value="'+esc(draft)+'"><button class="primary">Resolver</button></form>'+btn('passPanel','Pasar turno','flat'):
     (s.value?'<div id="letterPick"><b class="prize">+'+s.value+' por aparición</b><div id="keys">'+[...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'].map(c=>s.used.includes(c)?'<button disabled>'+c+'</button>':btn('letter',c,'',c)).join('')+'</div></div>':s.afterLetter?'':btn('spin','Girar','primary'))+btn('openSolve','Resolver el panel · 40 s',s.afterLetter?'primary':'flat')+(s.afterLetter?btn('passPanel','Pasar turno','flat'):'')
   }else if(s.solving)html+='<p>'+esc(s.active)+' va a resolver el panel.</p>'
  }
  if(!s.stage)html+=undoButton(s,btn)
  if(s.host)html+=btn('void','Anular turno','flat')
 }
 app.innerHTML=roundBanner(s)+html+roundReview(s)+reset
 app.querySelector('#solve input')?.focus?.({preventScroll:true})
 const notice=app.querySelector('.letter-status')
 if(notice?.textContent)setTimeout(()=>{notice.textContent=''},850)
}
app.onchange=e=>{if(e.target.id==='portrait')return setPortrait(e.target);if(e.target.id==='ip'){ip=e.target.value;draw(state)}}
let ignoreAnswerUntil=0
app.onclick=e=>{
 const b=e.target.closest('[data-op]');if(!b)return
 const {op,arg}=b.dataset
 if(op==='clearPhoto'){const input=b.form.querySelector('#portrait');input.value='';return setPortrait(input)}
 if(op==='cancelJoin'){if(confirm('¿Descartar tus datos y volver a la sala?'))draw(state);return}
 const selecting=(op==='answer'||op==='skip')&&state.stage>=5
 if(selecting){
  if(performance.now()<ignoreAnswerUntil)return
  ignoreAnswerUntil=performance.now()+320
 }
 const choice=op==='answer'?b.textContent:undefined
 backwards=op==='menu'||b.textContent.trim()==='Volver'
 if(!['answer','hit','skip','defer'].includes(op))ping(backwards?'back':op==='hint'?'hint':'tap')
 if(op==='menu')return returnHome()

 if(screen==='room'&&!connected)return
 if(op==='testDJ'&&state.phase==='lobby'){rehearsing=true;return draw(state)}
 if(op==='endTest'&&!confirm('¿Salir del ensayo y volver a la sala?'))return
 if(op==='endTest'){rehearsing=false;return draw(state)}
 if(op==='checkBuzz'&&rehearsing)return checkBuzz()
 if(op==='manualDJ'&&state.phase==='cueDJ')return sync('playingDJ',{rev:state.rev})
 if(op==='playInsideDJ'){
  const frame=document.querySelector('#djFrame')
  if(!frame)return loadDJ()
  // YouTube tarda en cargar: guarda la pulsación hasta que esté listo.
  if(!frame.dataset.ready){frame.dataset.wanted='1';document.querySelector('#djNotice').textContent='Cargando… Sonará en cuanto esté listo.';return}
  frame.contentWindow.postMessage('start','*')
  return
 }
 if(op==='loadDJ')return loadDJ()
 if(op==='skipClipDJ'&&!confirm('¿Pasar a la pista de 25 puntos?'))return
 if(op==='changeDJ'&&!confirm('¿Descartar este vídeo y sortear otra canción?'))return
 if(op==='hostPlay'){app.innerHTML=joinForm(state);return}
 if(op==='watchDemo'){location.href='demo.html';return}
 if(op==='share')return shareResult(state,winnerTitle(state)).catch(e=>{if(e.name!=='AbortError')warn('No se pudo crear la imagen.')})
 if(op==='flag'){b.disabled=true;return flagQuestion(Number(arg))}
 if(op==='copyFlags')return copyFlags()
 if(op==='clearFlags'){if(confirm('¿Borrar los avisos guardados?')){try{delete localStorage.jaleooFlags}catch{}statistics()}return}
 if(op==='stats')return statistics()
 if(op==='motion')return openPreferences()
 if(op==='program')return chooseProgram()
 if(op==='lesson')return teach(Number(arg))
 if(op==='watchGuide')return watchGuide()
 if(op==='guide')return guideMenu()
 if(op==='choose')return choose(Number(arg))
 if(op==='catalog')return catalog()
 if(op==='ticket')return sync('ticket',{player:arg})
 if(op==='recover')return enterRoom(arg)
 if(op==='netOn'&&!confirm('Mientras esté encendido, cualquiera con el enlace podrá llegar a esta sala desde Internet. La conexión pasa por Cloudflare. ¿Continuar?'))return
 if(['netOn','netGet','netOff'].includes(op))return sync('tunnel',{on:op!=='netOff',agreed:op==='netGet'})
 if(op==='entry')return entry()
 if(op==='single')return localSetup()
 if(op==='create'){code=admin=key='';screen='room';stamp='';b.disabled=true;return sync('create',{mode,program:mode===-1?program:undefined}).finally(()=>b.disabled=false)}
 if(screen==='local'){
  if(op==='void'&&!confirm('¿Anular el turno?'))return
  return localSync(op,{id:arg,letter:arg,choice,rev:state.rev})
 }
 if(op==='reset'&&!confirm(state.phase==='done'?'¿Volver a la sala con los mismos jugadores?':'¿Terminar la partida para todos y volver a la sala? Se perderá el progreso.'))return
 if(op==='close'&&!confirm('¿Borrar la sala? La partida y las fotos se eliminan para todos.'))return
 if(op==='remove'&&state.phase!=='lobby'){if(!confirm('¿Quitar a '+b.textContent+' de la partida? Saldrá al terminar el turno en curso.'))return}
 else if(['void','remove'].includes(op)&&!confirm('¿Confirmas esta acción?'))return
 b.disabled=true;const rev=state.rev
 sync(op,{id:arg,letter:arg,choice,rev}).finally(()=>setTimeout(()=>b.disabled=false,350))
}
app.onsubmit=e=>{
 e.preventDefault();if(screen==='room'&&!connected)return;if(!['answer','solve'].includes(e.target.id))ping('tap');const form=new FormData(e.target),data=Object.fromEntries(form)
 if(e.target.id==='program'){
  const picked=form.getAll('stage').map(Number)
  if(!picked.length)return warn('Selecciona al menos una prueba antes de la final.')
  program=picked;return choose(-1)
 }
 if(e.target.id==='enter'&&e.submitter?.value==='watch'){
  window.open('/plato?sala='+encodeURIComponent(data.code),'_blank','noopener,noreferrer')
  return
 }
 if(e.target.id==='enter')return enterRoom(data.code)
 if(e.target.id==='single'){try{localStart(data)}catch(error){warn(error.message)}return}
 if(screen==='local'){if(e.target.id==='solve')data.guess=e.target.querySelector('input').value;return localSync(e.target.id,data)}
 if(e.target.id==='join'){
  if(e.target.querySelector('[type=submit]').disabled)return
  if(e.target.photo)data.photo=e.target.photo
 }
 if(data.team)data.team=Number(data.team)
 if(e.target.id==='solve'){
  data.guess=e.target.querySelector('input').value.trim()
  const submit=e.target.querySelector('button')
  if(submit.disabled)return
  submit.disabled=true;submit.textContent='Enviando…'
  sync('solve',{...data,rev:state.rev}).finally(()=>{submit.disabled=false;submit.textContent='Resolver'})
 }else sync(e.target.id,data)
}


function undoButton(s,button){
 if(!s.canUndo||!(s.mine||s.host))return ''
 return button('undo','Deshacer «'+({hit:'Acierto',skip:s.stage===2?'Fallo':'Pasar',defer:'Pasar'}[s.mark])+'»','flat')
}
// Si falta quien tiene el turno, cualquiera lo salta. Su propia pantalla solo ofrece empezar.
function omit(s){return s.phase==='ready'&&(s.host||s.lead&&!s.mine)?btn('void','Omitir turno por ausencia','flat'):''}
function bidScreen(s,button,escapeName){
 const e=escapeName, team=e(s.names[s.side]),speaker=e(s.active)
 const label='<div class="tag">'+(s.practice?'Ensayo · ':'')+'La Puja · Ronda '+s.round+(s.rounds?' de '+s.rounds:'')+'</div>'
 const reps='<div class="duel">'+s.reps.map((p,i)=>'<div class="'+(i===s.side?'on':'')+'">'+e(s.names[i])+'<b>'+face(s,p)+e(p)+'</b></div>').join('')+'</div>'
 const target='<div class="goal">'+s.bid+'<span> / 12</span></div>'
 const rules='<p>Dos palabras de pista como máximo. Todo tu equipo puede responder. Pasa sin penalización. Las pendientes vuelven después de la palabra 12. Una infracción cuenta como fallo definitivo.</p>'
 if(s.phase==='bid'){
  const controls=s.mine?'<div class="offers">'+Array.from({length:12-s.bid},(_,i)=>button('bid',s.bid+i+1,'',s.bid+i+1)).join('')+'</div>'+(s.bid?button('pass','Me planto · juega el rival','primary'):''):'<p>Esperando la decisión de '+speaker+'.</p>'
  return label+reps+(s.bid?'<p>'+e(s.names[1-s.side])+' apuesta</p>'+target:'<p>'+(s.round===1?'Sorteo inicial':'Inicio alterno')+' · Abre '+team+'</p>')+
   (s.list?'<div class="lexicon">'+s.list.map(w=>'<span>'+w+'</span>').join('')+'</div>':'')+
   (s.mine?'<p>¿Cuántas podéis acertar? Con 12 jugáis directamente.</p>':'')+controls
 }
 if(s.phase==='ready')return label+'<h2>Juega '+team+'</h2>'+target+'<p>Margen de fallos · '+(12-s.bid)+'</p>'+rules+(s.mine?button('go','Empezar · '+s.seconds+' s','primary'):'<p>Esperando a '+speaker+'</p>')
 if(s.phase==='play')return label+'<h2 class="chyron"><span>'+speaker+'</span> <small>'+team+'</small></h2><div class="rail"><div id="left"></div><b>'+s.hits+' / '+s.bid+' aciertos</b></div><p class="facts"><span>'+(s.review?'Repaso':'Primera vuelta')+' · Palabra '+(s.wordIndex+1)+'/12</span> <span>Pendientes: '+s.pending+'</span> <span>Fallos restantes: '+(12-s.bid-s.misses)+'</span></p>'+
  (s.mine?'<div class="screen"><h1>'+s.word+'</h1></div><div class="auction-actions">'+button('hit','Acierto','primary')+(s.review&&s.pending===1?'<button disabled>Última pendiente</button>':button('defer','Pasar'))+button('skip','Fallo')+'</div>':s.practice?'<p>El portavoz simula los aciertos y fallos.</p>':'<p>Solo responde '+team+'.</p>')+undoButton(s,button)
 const reason={limit:'Objetivo fuera de alcance',target:'¡Apuesta superada!',timeout:'Tiempo agotado',void:'Turno anulado'}
 return label+'<h2>'+reason[s.reason]+'</h2><p>'+s.hits+' de '+s.bid+' aciertos · '+s.misses+' fallos</p><p>Rondas ganadas · '+s.wins.join(' – ')+'</p>'+undoButton(s,button)+(s.lead?button('next',nextLabel(s),'primary'):'')
}

const games=['Mímica','Giro clave','La Puja','A ojo','Desbloquea','Testigo','Jeroglíficos','La Escalera','El infiltrado']
const instructions=[
 'Todos haréis de mimo por turnos. Haz gestos sin hablar. Tu equipo tiene 90 segundos para adivinar diez tarjetas. Aceptad sinónimos y expresiones equivalentes.',
 '30 s por turno. Gira y elige una letra (hasta 70 puntos). Resuelve por 100 cuando quieras, aunque falten letras, con 40 s propios, o pasa el turno. Fallar o agotar el tiempo da paso al rival. Dos turnos sin letra ni acierto cierran el panel.',
 'Los portavoces pujan por 12 palabras. El equipo ganador tiene 90 segundos si apuesta hasta 6 palabras y 120 si apuesta más. Puedes pasar y volver a las pendientes sin perder tiempo extra. Máximo dos palabras por pista.',
 'Estima en gramos el peso de referencia del objeto en 45 segundos. Los pesos son orientativos. Las dos estimaciones se revelan juntas.',
 'Descubre una palabra con hasta tres pistas. Puedes ganar 100, 60 o 30 puntos. Tienes 60 segundos y un intento.',
 'Memoriza doce casillas con dibujos, palabras, símbolos o números durante 20 segundos. Después tendrás 90 segundos para responder cinco preguntas.',
 'Descifra cinco pistas de cinco temas distintos en 75 segundos. Cada acierto suma 20 puntos.',
 'Sube diez niveles en 120 segundos. Los niveles 3 y 6 son seguros. Fallar resta ocho segundos y pasar, cinco.',
 'Una persona desconoce la palabra. Dad una pista por persona y votad en secreto. Mínimo tres jugadores.'
]
let mode=-1,screen='menu',admin='',localGame=null,localKey='',localReveal=false
const demo=document.documentElement?.hasAttribute?.('data-demo')===true
const offline=demo||location.pathname.endsWith('local.html')||location.protocol==='file:'
/* Pictogramas originales. Retícula de 48 unidades. */
const marks=[
 '<path d="M5 10Q19 15 33 8L34 20Q35 36 22 42Q8 39 7 24Z"/><path d="M12 21q3-4 6-1m6-1q2-4 6-1M15 28q8 8 13-2" class="accent"/><path d="M36 5l4-2m-2 9h6m-7 6 5 4"/>',
 '<circle cx="23" cy="25" r="18"/><circle cx="23" cy="25" r="5"/><path d="M23 7v13m0 10v13M5 25h13m10 0h13M10 12l9 9m8 8 9 9M10 38l9-9"/><path class="accent" d="M42 5 30 9l8 8Z"/>',
 '<rect x="5" y="6" width="25" height="23" rx="6" transform="rotate(-12 17 17)"/><path d="m18 30 2 11q4 4 7-1l-2-12M33 15l7 4q4 2 2 7l-6 10-6-3"/><path class="accent" d="m13 19 4-6 6 4m-6-4 2 9M34 7l3-4m2 9 5-2"/>',
 '<path d="M10 17h28l5 23H5Z"/><circle cx="24" cy="25" r="10"/><path class="accent" d="M24 25l5-5M8 7l4 5h24l4-5M24 8V5"/>',
 '<rect x="8" y="20" width="30" height="22" rx="5"/><path d="M15 20v-7a9 9 0 0 1 18 0"/><path class="accent" d="M23 31v5m-2-7a2 2 0 1 1 4 0 2 2 0 0 1-4 0M38 14l5-2m-7-5 3-4"/>',
 '<path d="M3 24Q24-3 45 24Q24 51 3 24Z"/><circle class="accent" cx="24" cy="24" r="7"/><path d="M5 13V6h8m22 0h8v7M5 35v7h8m22 0h8v-7"/>',
 '<rect x="4" y="5" width="17" height="16" rx="3"/><rect x="27" y="5" width="16" height="16" rx="3"/><rect x="4" y="27" width="17" height="16" rx="3"/><path d="M10 13h5m-2.5-2.5v5M9 38l4-6 4 6Z"/><circle cx="35" cy="13" r="3"/><path class="accent" d="M30 31a5 5 0 1 1 8 4l-3 2m0 5h.1"/>',
 '<path d="M4 40V30h10V20h10V10h8m10 9v21H4"/><path class="accent" d="M9 18 22 5M11 5h11v11M37 5v8m-4-4h8"/>',
 '<path d="M5 21h38M11 20l5-14 8 4 8-4 5 14M13 38l-5 4m27-4 5 4"/><circle class="accent" cx="15" cy="30" r="6"/><circle class="accent" cx="33" cy="30" r="6"/><path d="M21 30q3-3 6 0"/>',
 '<path d="M12 6h24v13a12 12 0 0 1-24 0ZM12 10H4q0 14 10 14m22-14h8q0 14-10 14M24 31v9m-10 2h20"/><path class="accent" d="m24 11 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z"/>',
 '<rect x="5" y="5" width="15" height="15" rx="4"/><rect x="5" y="28" width="15" height="15" rx="4"/><rect x="28" y="28" width="15" height="15" rx="4"/><path class="accent" d="m35 3 9 9-9 9-9-9Z"/>'
]
const shortRules=['Actúa sin hablar','Un panel, dos rivales','Apuesta por tu equipo','Calcula el peso','Descubre la palabra','Memoriza la escena','Descifra las pistas','Sube hasta la cima','Descubre quién finge']
if(!offline){
 games.push('Dale al Play')
 instructions[5]+=' En sala el tablero solo sale en el plató.'
 instructions.push('Los dos DJ ven la canción. Al DJ de turno se le carga YouTube dentro de la sala. Pulsa durante los 10 segundos de música y espera a que termine. El primero canta hasta 40 segundos. El DJ que reproduce decide. Acierto 100 puntos, rebote 50. Todos representáis a vuestro equipo en dos canciones. Primero suena una estrofa. Hay tres pistas con valor decreciente, con cinco segundos de aviso. La primera es el estribillo. Tras acertar suenan hasta 30 segundos más.')
 shortRules.push('Pulsadores · Solo en sala')
}
const glyph=i=>`<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true">${i===11?'<path d="M17 33V11l23-5v21M17 17l23-5"/><circle cx="11" cy="34" r="6"/><circle class="accent" cx="34" cy="28" r="6"/>':marks[i]}</svg>`
const chevron='<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>'
let audioCtx,soundOn=true
try{soundOn=localStorage.jaleooAudio!=='off'}catch{}
const mixer=document.querySelector('#mixer')
const soundBank={tap:[620,890],back:[610,445],yes:[523,659,784],no:[330,247],finish:[392,523,659,784,659,784,1046,1318],tick:[880],go:[440,880],hint:[587,740]}
function ping(cue='tap'){
 if(!soundOn||typeof window==='undefined')return
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 try{
  audioCtx??=globalThis.window?.JaleooSound?.context()||new Audio()
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})
  const light=cue==='tap'||cue==='back'||cue==='tick'
  soundBank[cue].forEach((hz,i)=>{
   const start=audioCtx.currentTime+i*(light?.027:cue==='finish'?.125:.083)
   const end=start+(light?.066:.23)
   const tone=audioCtx.createOscillator(),gain=audioCtx.createGain()
   tone.type=cue==='no'?'triangle':'sine'
   tone.frequency.value=hz
   gain.gain.setValueAtTime(.0001,start)
   gain.gain.exponentialRampToValueAtTime(light?.032:.055,start+.006)
   gain.gain.exponentialRampToValueAtTime(.0001,end)
   tone.connect(gain);gain.connect(audioCtx.destination)
   tone.start(start);tone.stop(end+.01)
  })
 }catch{}
}
function updateMixer(){
 const title=soundOn?'Silenciar efectos':'Activar efectos'
 mixer.title=title
 mixer.setAttribute?.('aria-label',title)
 mixer.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(soundOn?'M15 9q3 3 0 6m3-9q6 6 0 12':'M16 9l6 6m-6 0 6-6')+'"/></svg>'
}
mixer.onclick=()=>{
 soundOn=!soundOn
 try{localStorage.jaleooAudio=soundOn?'on':'off'}catch{}
 updateMixer();if(soundOn)ping('yes')
}
updateMixer()
let backwards=false,lastScene='',lastBeat='',lastAnswer='',lastChallenge='',motionMode='on'
try{motionMode=localStorage.jaleooMotion||'on'}catch{}
document.documentElement?.setAttribute('data-motion',motionMode)
const moving=new Set()
const settings=document.querySelector('#settings')
const movement=document.querySelector('#movement'),effects=document.querySelector('#effects')
function refreshPreferences(){
 document.querySelector('#phoneChoice').hidden=offline
 movement.value=motionMode
 effects.value=soundOn?'yes':'no'
 document.querySelector('#motion-info').textContent=motionMode==='auto'&&!motionAllowed()?'Tu dispositivo reduce el movimiento. Elige «Activadas» para ver todas las animaciones.':'Los cambios se guardan en este dispositivo.'
}
function openPreferences(){
 refreshPreferences()
 if(settings.showModal)settings.showModal()
 else{
  settings.setAttribute('open','')
  settings.close=()=>settings.removeAttribute('open')
  settings.querySelector('form').onsubmit=e=>{e.preventDefault();settings.close()}
 }
 if(motionAllowed())settings.animate?.([{opacity:0,transform:'scale(.96) translateY(10px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'})
}
document.querySelector('#options').onclick=()=>{ping('tap');openPreferences()}
effects.onchange=()=>{if((effects.value==='yes')!==soundOn)mixer.onclick()}
movement.onchange=()=>{
 motionMode=movement.value
 document.documentElement?.setAttribute('data-motion',motionMode)
 try{localStorage.jaleooMotion=motionMode}catch{}
 stopMotion();refreshPreferences()
 if(motionAllowed())settings.querySelector('.primary')?.animate?.([{transform:'scale(.95)'},{transform:'scale(1.03)'},{transform:'none'}],{duration:290})
}
settings.onclose=()=>{backwards=true;ping('back');animateIn()}
function motionAllowed(){
 return motionMode==='on'||(motionMode!=='off'&&!globalThis.window?.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}
function playMotion(node,frames,options){
 if(!node?.animate)return
 const animation=node.animate(frames,options)
 moving.add(animation)
 animation.onfinish=animation.oncancel=()=>moving.delete(animation)
}
function stopMotion(){
 for(const animation of moving)animation.cancel()
 moving.clear()
}
function showIdent(){
 const layer=document.querySelector('#show-ident')
 if(!layer?.animate)return
 const duration=2050
 const move=(node,frames)=>playMotion(node,frames,{duration,easing:'linear'})
 const opening='cubic-bezier(.15,.8,.25,1)'
 move(layer,[
  {transform:'translateX(-110%)',easing:opening},
  {transform:'translateX(0)',offset:.18},
  {transform:'translateX(0)',offset:.82,easing:'cubic-bezier(.6,0,.9,.45)'},
  {transform:'translateX(110%)'}
 ])
 const lockup=layer.querySelector('.ident-brand')
 const center='translateX(calc(50% - .5em))'
 move(lockup,[{transform:center},{transform:center,offset:.34,easing:opening},{transform:'translateX(0)',offset:.65},{transform:'translateX(0)'}])
 move(lockup.querySelector('i'),[
  {transform:'rotate(-600deg) scale(.5)',easing:'ease-out'},
  {transform:'rotate(-180deg) scale(1.13)',offset:.34,easing:'ease-in-out'},
  {transform:'rotate(12deg) scale(.98)',offset:.63},
  {transform:'rotate(0) scale(1)',offset:.72},{transform:'rotate(0) scale(1)'}
 ])
 move(lockup.querySelector('b'),[
  {clipPath:'inset(0 100% 0 0)',transform:'translateX(-.14em)'}, {clipPath:'inset(0 100% 0 0)',transform:'translateX(-.14em)',offset:.345,easing:opening},
  {clipPath:'inset(0 0% 0 0)',transform:'translateX(0)',offset:.65},{clipPath:'inset(0 0% 0 0)',transform:'translateX(0)'}
 ])
 move(app,[{opacity:0},{opacity:0,offset:.6},{opacity:1,offset:.82},{opacity:1}])
}
function animateIn(kind='inside'){
 const dir=backwards?-1:1
 backwards=false
 stopMotion()
 if(!app.animate||!motionAllowed())return
 if(kind==='intro'||kind==='ident')return showIdent()
 const quick=kind==='quick'
 const targets=app.querySelectorAll?.(quick?'.grid button,.auction-actions button,.offers button,button[data-op=hit],button[data-op=skip],.memory div':'.launchActions button,.catalog button,:scope > button,:scope > form,:scope > details,.roster section,.scorecard section,.verdict,.award,.record')||[]
 Array.from(targets).slice(0,12).forEach((el,i)=>{
  const frames=quick?[{opacity:.82,transform:'translateY(4px)'},{opacity:1,transform:'none'}]:
   [{opacity:.2,transform:'translateY(23px) scale(.96)'},{opacity:1,transform:'translateY(-2px) scale(1.005)',offset:.8},{opacity:1,transform:'none'}]
  playMotion(el,frames,{duration:quick?145:325,delay:quick?0:(kind==='cut'?300:0)+Math.min(i,8)*20,fill:'backwards',easing:'cubic-bezier(.18,.75,.22,1)'})
 })
 if(kind==='cut')playMotion(app.querySelector('.brand-lockup i,:scope > .glyph'),[{transform:'rotate(-125deg) scale(.6)'},{transform:'rotate(6deg) scale(1.04)',offset:.78},{transform:'none'}],{duration:430,delay:275,fill:'backwards',easing:'ease-out'})
 const ease='cubic-bezier(.22,.75,.22,1)'
 if(quick){
  const prompt=app.querySelector('.question,#mask,.memory,.goal,h1')||app
  playMotion(prompt,[{opacity:.68,transform:'translateY(9px) scale(.98)'},{opacity:1,transform:'none'}],{duration:210,easing:ease})
  return
 }
 if(kind!=='cut'){
  playMotion(app,[{opacity:.7,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:155,easing:ease})
  return
 }
 const layer=document.querySelector('#jaleoo-cut')
 if(layer?.animate){
  const at=x=>'translate3d('+x*dir+'%,0,0)'
  playMotion(layer,[{transform:at(-110)},{transform:at(-3),offset:.39},{transform:at(3),offset:.57},{transform:at(110)}],{duration:500,easing:'cubic-bezier(.37,0,.63,1)'})
  playMotion(layer.firstElementChild,[{transform:'rotate('+(-160*dir)+'deg) scale(.55)'},{transform:'rotate(0deg) scale(1.05)',offset:.52},{transform:'rotate('+(160*dir)+'deg) scale(.6)'}],{duration:500,easing:'ease-in-out'})
 }
 playMotion(app,[{opacity:0,transform:'translateX('+dir*26+'px)'},{opacity:0,offset:.38},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
}

function resultCue(s){
 if(s.phase==='done')return 'finish'
 if(s.phase==='summary'&&['timeout','void','Tiempo agotado','Turno anulado'].includes(s.reason))return 'no'
 if(s.feedback)return s.feedback.passed?'back':s.feedback.correct?'yes':'no'
 if(s.phase==='summary'){
  if(s.stage===1)return ['solved','complete'].includes(s.reason)?'yes':'no'
  if(s.stage===2)return s.reason==='target'?'yes':'no'
  if(s.stage===3)return 'hint'
 }
 if(s.mine&&s.mark)return s.mark==='hit'?'yes':s.stage===2&&s.mark==='skip'?'no':'back'
}
function onScene(s){
 const scene=[s.code,s.stage,s.phase,s.active,s.round,s.me].join('|')
 const challenge=JSON.stringify([s.word,s.q,s.pos,s.hints,s.mask,s.value,s.bid,s.role,!!s.voters,s.level,s.hits,s.pending])
 const changed=lastScene!==scene
 if(changed){
  const [previousCode,previousStage]=lastScene.split('|')
  const change=s.mode===-1&&previousCode===String(s.code??'')&&previousStage&&(Number(previousStage)<s.stage||previousStage==='9'&&s.stage===7)&&['ready','bid','select','spinDJ'].includes(s.phase)
  lastScene=scene;lastBeat=''
  animateIn(change?'ident':['play','observe','bid'].includes(s.phase)?'quick':'inside')
 }else if(['play','bid','roles','vote'].includes(s.phase)&&lastChallenge!==challenge){
  animateIn('quick')
 }
 lastChallenge=challenge
 const token=scene+'|'+s.rev
 if(token===lastAnswer)return
 lastAnswer=token
 const cue=resultCue(s)
 if(cue&&(s.mine||s.phase==='summary'||s.phase==='done'))ping(cue)
 else if(changed&&s.phase==='play')ping('go')
 else if(changed&&s.phase==='hintDJ'){ping('hint');globalThis.navigator?.vibrate?.(300)}
}
function answerReview(log){
 return '<details class="review" open><summary>Respuestas del turno</summary>'+log.map((x,i)=>{
  const label=x.selected===null?'Pasada':x.correct?'Acierto':'Fallo'
  const points=x.points>0?'+'+x.points:String(x.points)
  const picked=x.selected===undefined?'':x.selected===null?'Sin respuesta':esc(x.selected)
  return '<div class="record"><div><b>'+(i+1)+'. '+(x.theme?esc(x.theme)+' · ':'')+esc(x.question)+'</b><p>'+(picked?'Respuesta: '+picked+' · ':'')+'Solución: '+esc(x.solution)+'</p></div><strong class="'+(x.correct?'right':'miss')+'">'+label+' · '+points+' pts</strong></div>'
 }).join('')+'</details>'
}
function progressStrip(s){
 const symbols={correct:'✓',wrong:'×',skip:'–',now:'',empty:''}
 const labels={correct:'acertada',wrong:'fallada',skip:'pasada',now:'actual',empty:'pendiente'}
 return '<div class="trail">'+Array.from({length:5},(_,i)=>{
  const result=s.progress[i]||(s.pos===i?'now':'empty')
  return '<span class="'+result+'" aria-label="Pregunta '+(i+1)+', '+labels[result]+'">'+symbols[result]+'</span>'
 }).join('')+'<b>'+s.score+' pts</b></div>'
}

function tickSound(s,t){globalThis.window?.JaleooSound?.tick(t)}

function statistics(){
 let stats=[0,0]
 const flags=savedFlags()
 try{stats=JSON.parse(localStorage.jaleooStats||'[0,0]')}catch{}
 page('<small>Historial local</small><h1>Estadísticas</h1><p>Duelos de Mímica terminados en este dispositivo</p><h2>'+stats[0]+'</h2><p>Aciertos entre ambos equipos</p><h2>'+stats[1]+'</h2>'+(flags.length?'<label for="flags">Preguntas con posibles errores · '+flags.length+'</label><textarea id="flags" readonly rows="4">'+esc(flags.join('\n'))+'</textarea>'+btn('copyFlags','Copiar avisos')+btn('clearFlags','Borrar avisos','flat'):'')+btn('menu','Volver'))
}
const topLink=document.querySelector('.toplink')
const live=document.querySelector('.live')
let connected=true,checking=false,engineLoad
const connectionNote=document.querySelector('#connection')
function connection(ok){
 connected=ok
 if(offline||screen==='local'||screen==='setup'&&typeof offlineEngine==='function'){
  statusText('Un dispositivo')
  connectionNote.hidden=offline||ok
  connectionNote.textContent=offline||ok?'':'Servidor desconectado. Puedes seguir jugando en este dispositivo.'
  return
 }
 if(screen==='room'&&!ok){globalThis.window?.JaleooSound?.scene({offline:true},true);clearInterval(timerId);stamp='';document.querySelector('#djFrame')?.contentWindow?.postMessage('pause','*')}
 if(ok)statusText('En línea')
 else{live.textContent='Sin conexión';live.classList.add('off')}
 connectionNote.hidden=ok
 connectionNote.textContent=ok?'':screen==='room'?'Servidor desconectado. Revisa la conexión. Intentando reconectar…':'Servidor desconectado. Revisa la conexión wifi y el portátil.'
}
async function checkServer(){
 if(offline||screen==='room'||checking||document.hidden)return
 checking=true
 let ok=false
 try{ok=(await fetch('/health',{method:'HEAD',cache:'no-store',signal:requestSignal(2400)})).status===204}
 catch{}finally{checking=false}
 if(screen!=='room'&&ok!==connected)connection(ok)
 await refreshRecovery(ok)
}
function statusText(t){live.textContent=t;live.classList.remove('off')}
function page(html,transition='inside'){
 globalThis.window?.JaleooSound?.scene({},screen==='room')
 decor(localGame&&screen==='local'?localGame.room.stage??mode:'home');scorebug()
 lastScene='';app.className='menu';app.innerHTML=html;scrollTo(0,0)
 const heading=app.querySelector?.('h1')
 if(heading&&document.activeElement===document.body){heading.tabIndex=-1;heading.focus?.({preventScroll:true})}
 if(transition)animateIn(transition)
}
function guideMenu(){
 const rules=['Formad dos equipos y elegid las pruebas. Cada ronda suma puntos. Elegid a un representante para La Escalera. Gana el equipo con más puntos al terminar.',...instructions]
 page('<div class="toprow"><h1>Cómo jugar</h1>'+btn('menu','Volver','flat')+'</div><div class="guideChoices">'+btn('watchGuide','▶ Ver vídeo · 5 min 25 s','primary')+btn('lesson','Probar el tutorial','',0)+'</div><p>En local, pasad el móvil. En la misma wifi, usad el QR o el código.</p><section class="guideRules"><label for="rulePick">Consultar reglas</label><select id="rulePick">'+['Gran Jaleoo',...games].map(n=>'<option>'+n+'</option>').join('')+'</select><p aria-live="polite" id="ruleText"></p></section>'+btn('motion','Ajustes de sonido y animaciones','flat'))
 app.className='menu guideMenu'
 const picker=app.querySelector('#rulePick')
 picker.onchange=()=>app.querySelector('#ruleText').textContent=rules[picker.selectedIndex]
 picker.onchange()
}
function watchGuide(){
 const chapters=[["Gran Jaleoo",0],["Mímica",41],["Giro clave",63],["La Puja",86],["A ojo",120],["Desbloquea",143],["Testigo",166],["Jeroglíficos",200],["Dale al Play",222],["El infiltrado",256],["La Escalera",279]]
 const stamp=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
 page('<div class="guideHead"><h1>Cómo jugar</h1>'+btn('guide','Volver','flat')+'</div><video id="guideFilm" aria-label="Guía visual de Gran Jaleoo y los diez minijuegos" playsinline controls preload="metadata"></video><div class="guideBar"><label>Capítulo<select id="guideChapter">'+chapters.map(([name,t],i)=>'<option value="'+i+'">'+stamp(t)+' · '+name+'</option>').join('')+'</select></label><label>Velocidad<select id="guideRate"><option value="1">Normal</option><option value="0.75">Pausada</option><option value="0.5">Muy pausada</option></select></label></div><p>La Escalera ha cambiado y el vídeo aún no: solo son seguros los niveles 3 y 6, y fallar resta 8 segundos.</p><p id="filmNotice" role="status" hidden></p>')
 app.className='menu film'
 const video=app.querySelector('#guideFilm'),list=app.querySelector('#guideChapter'),rate=app.querySelector('#guideRate')
 const play=()=>video.play()?.catch(()=>{})
 video.onerror=()=>{const el=app.querySelector('#filmNotice');if(el){el.hidden=false;el.textContent='No se ha podido abrir el vídeo. Vuelve para consultar las reglas o probar el tutorial.'}}
 video.ontimeupdate=()=>{if(document.activeElement!==list)list.value=String(chapters.reduce((n,x,i)=>video.currentTime>=x[1]?i:n,0))}
 list.onchange=()=>{video.currentTime=chapters[Number(list.value)][1];list.blur();play()}
 rate.onchange=()=>{video.playbackRate=Number(rate.value)}
 const music=paused=>{
  if(video.isConnected)window.JaleooSound?.scene(paused?{}:{phase:'guideVoice'})
 }
 video.onplay=()=>music(false)
 video.onpause=video.onended=()=>music(true)
 video.src='/guia.mp4?duelo=3'
 play()
}
/* Disco de Jaleoo con el aro de bombillas. */
const disc='<svg viewBox="0 0 400 400"><circle class="rim" cx="200" cy="200" r="198"/>'+Array.from({length:28},(_,i)=>{
 const a=i*Math.PI/14
 return '<circle class="bulb" cx="'+(200+181*Math.cos(a)).toFixed(1)+'" cy="'+(200+181*Math.sin(a)).toFixed(1)+'" r="8"/>'
}).join('')+'<circle class="body" cx="200" cy="200" r="160"/><path class="shine" d="M72 170A132 132 0 0 1 230 72"/>'+[[137,137],[263,137],[137,263],[263,263]].map(([x,y])=>'<circle class="hole" cx="'+x+'" cy="'+y+'" r="29"/>').join('')+'<circle class="core" cx="200" cy="200" r="37"/></svg>'
function homeScreen(){
 globalThis.window?.jaleooTurn?.()
 rehearsing=false
 const first=!app.className,returning=!first&&app.className!=='menu home'
 screen='menu';clearInterval(timerId);localGame=null;state={};stamp='';key=admin=code=''
 if(offline)statusText('Un dispositivo');else connection(connected)
 page('<section class="launch"><div class="brand-lockup"><h1 class="logo"><i aria-hidden="true">'+disc+'</i><span>Jaleoo</span></h1><p>Que empiece el lío</p></div><nav class="launchActions" aria-label="Jugar"><button data-op="choose" data-arg="-1"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h12v5q0 7-6 7T6 8zM6 5H2q0 6 5 6m11-6h4q0 6-5 6M12 15v6m-5 0h10"/></svg>Gran Jaleoo</button><button data-op="catalog"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 5h10q4 0 5 12 0 6-6-1H8q-6 7-6 1Q3 5 7 5zM6 10h4M8 8v4m7-1h.1m2-2h.1"/></svg>Juego libre</button>'+(demo?'<button data-op="watchDemo">'+icon('start')+'Ver una partida</button>':offline?'':'<button data-op="entry"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 3 6 21M18 3l-4 18M4 8h17M3 16h17"/></svg>Unirme a una sala</button>')+'</nav><footer>'+btn('guide','Cómo jugar','flat')+(offline?btn('stats','Estadísticas','flat'):'')+(offline&&!demo&&location.protocol.startsWith('http')?'<a href="/">Volver a las salas</a>':'')+'</footer></section>',first?'intro':returning?'cut':'inside')
 app.className='menu home'
 if(!offline)refreshRecovery()
}
function catalog(){
 page('<div class="toprow"><div><small>Juego libre</small><h1>Elige una prueba</h1></div>'+btn('menu','Volver','flat')+'</div><div class="catalog">'+games.map((n,i)=>'<button data-op="choose" data-arg="'+i+'" data-set="'+i+'">'+glyph(i===9?11:i)+'<span><b>'+n+'</b><em>'+shortRules[i]+'</em></span>'+chevron+'</button>').join('')+'</div>',app.className==='menu home'?'cut':'inside')
 app.className='menu library'
}
let program=[0,1,2,3,4,5,6],installEvent
function chooseProgram(){
 let rows=games.slice(0,7).map((name,i)=>'<label>'+glyph(i)+'<span>'+name+'</span><input type="checkbox" name="stage" value="'+i+'" '+(program.includes(i)?'checked':'')+'></label>').join('')
 if(!offline)rows+='<label>'+glyph(11)+'<span>Dale al Play · Solo en sala, 4+ e internet</span><input type="checkbox" name="stage" value="9" '+(program.includes(9)?'checked':'')+'></label>'
 page('<small>Gran Jaleoo</small><h1>Elige las pruebas</h1><form id="program">'+rows+'<p>La Escalera siempre cierra el concurso.</p><button class="primary">Guardar selección</button></form>'+btn('choose','Cancelar','flat',-1))
}
function teach(step=0){
 const steps=[
  ['Elige cómo jugar','En un dispositivo os pasáis el móvil. En una sala, el anfitrión muestra el código y los demás entran desde la misma red wifi, o con datos móviles si se permite.',btn('lesson','Probar una pregunta','primary',1)],
  ['Jeroglíficos','¿Qué deporte representa el dibujo?','<div class="practice-art">🏓</div>'+['Tenis de mesa','Fútbol','Natación'].map((n,i)=>btn('lesson',n,'',i?2:3)).join('')],
  ['Otra oportunidad','Fíjate en la pala y la pelota. No pierdes puntos por practicar.',btn('lesson','Volver a intentarlo','primary',1)],
  ['¡Acierto!','En Jeroglíficos habrías sumado 20 puntos. En las pruebas individuales nadie puede ayudarte. En Mímica y La Puja adivina todo tu equipo.',btn('lesson','Ver la final','primary',4)],
  ['La Escalera','Cada equipo elige un finalista. Hay 120 segundos para subir diez niveles. Fallar resta ocho segundos y pasar, cinco. ¿Dónde quedas si fallas desde el nivel 5?',btn('lesson','Nivel 4','',6)+btn('lesson','Nivel 0','',5)],
  ['Hay niveles seguros','Al fallar pierdes ocho segundos y bajas un escalón, salvo si estás en el 3 o el 6.',btn('lesson','Probar otra vez','primary',4)],
  ['¡Listo para jugar!','Bajas un escalón hasta el 4. La final vale hasta 300 puntos. La práctica no modifica el historial ni el marcador.',btn('menu','Ir al menú','primary')]
 ]
 const [title,text,controls]=steps[step]
 page('<small>Tutorial · '+[1,2,2,3,4,4,5][step]+' de 5</small><h1>'+title+'</h1><p>'+text+'</p>'+controls+(step!==6?btn('menu','Salir del tutorial','flat'):''))
}
function records(s){
 if(!s.breakdown?.length)return ''
 const lines=s.breakdown.map(x=>'<tr><th scope="row">'+games[x.stage]+'</th><td>'+x.points[0]+'</td><td>'+x.points[1]+'</td></tr>').join('')
 const extra=s.metrics?.length===2?'<tr><th>Aciertos '+(s.decider==='Muerte súbita'?'en desempate':'en la final')+'</th>'+s.metrics.map(x=>'<td>'+x.correct+'</td>').join('')+'</tr>'+[['Nivel','level'],['Fallos','errors'],['Pases','passes']].map(([label,key])=>'<tr><th>'+label+'</th>'+s.metrics.map(x=>'<td>'+(x[key]??'—')+'</td>').join('')+'</tr>').join('')+'<tr><th>Tiempo medio por acierto</th>'+s.metrics.map(x=>'<td>'+(x.correct?(x.time/x.correct/1000).toFixed(3).replace('.',',')+' s':'—')+'</td>').join('')+'</tr>':''
 return '<table class="breakdown"><thead><tr><th>Prueba</th><th>Azul</th><th>Coral</th></tr></thead><tbody>'+lines+extra+'</tbody></table>'
}
function celebrate(){
 if(!motionAllowed()||!document.createElement||!app.append)return
 const burst=document.createElement('div')
 burst.className='confetti';burst.setAttribute('aria-hidden','true')
 app.append(burst)
 for(let i=0;i<48;i++){
  const bit=document.createElement('i')
  bit.style.left=(i*37%100)+'%';burst.append(bit)
  playMotion(bit,[{transform:'translate(0,-5vh)'},{transform:'translate('+((i%11)-5)*3+'vw,108vh) rotate('+(i*97%900+250)+'deg)'}],{duration:1200+i%6*150,delay:i%9*70,easing:'ease-in'})
 }
 setTimeout(()=>burst.remove(),2700)
}
function setupDisplay(){
 if(typeof window==='undefined'||!window.addEventListener)return
 const wide=document.querySelector('#wide'),install=document.querySelector('#install'),info=document.querySelector('#install-info')
 const root=document.documentElement
 const activeFull=()=>document.fullscreenElement||document.webkitFullscreenElement
 const full=root?.requestFullscreen||root?.webkitRequestFullscreen
 wide.hidden=!full||!(document.fullscreenEnabled??document.webkitFullscreenEnabled)
 wide.onclick=async()=>{
  try{
   if(activeFull())await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
   else await full.call(root)
   settings.close()
  }catch{warn('Este navegador no permite la pantalla completa.')}
 }
 for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>wide.textContent=activeFull()?'Salir de pantalla completa':'Pantalla completa')
 install.hidden=offline||!!window.matchMedia?.('(display-mode: standalone)').matches
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;info.hidden=true})
 window.addEventListener('appinstalled',()=>{install.hidden=true;info.hidden=true})
 install.onclick=async()=>{
  if(installEvent){
   const event=installEvent;installEvent=null
   try{await event.prompt();return}catch{}
  }
  info.hidden=false
  info.textContent=window.isSecureContext?'Busca «Instalar» o «Añadir a pantalla de inicio» en el menú del navegador. Si aún no aparece, recarga la página.':'Para instalar desde el móvil necesitas HTTPS. En el portátil abre Jaleoo desde localhost o 127.0.0.1.'
 }
 // Por el túnel no: gastaría datos móviles en guardar la versión sin conexión de una dirección que cambia.
 if(!offline&&window.isSecureContext&&!location.hostname.endsWith('.trycloudflare.com')&&window.navigator?.serviceWorker){
  window.navigator.serviceWorker.register('/sw.js').catch(()=>{info.textContent='No se pudo preparar el modo sin conexión.';info.hidden=false})
 }
}
setupDisplay()
function choose(n){
 mode=n
 page('<div class="medal">'+glyph(n===-1?9:n===9?11:n)+'</div><small>'+(n===-1?'Dos equipos · '+(300+100*program.length).toLocaleString('es-ES')+' puntos':'Juego libre')+'</small><h1>'+(games[n]||'Gran Jaleoo')+'</h1><p>'+(instructions[n]||program.map(i=>games[i]).join(' · ')+' y La Escalera como final de 300 puntos.')+'</p>'+
 (n===-1?btn('program','Elegir pruebas · '+program.length+' de '+(offline?7:8)):'')+(offline?'':btn('create','Crear sala','primary')+btn('entry','Unirme a una sala'))+(n===9||n===-1&&program.includes(9)?'<p>La prueba musical requiere una sala con cuatro móviles e internet.</p>':btn('single','Jugar en un dispositivo',offline?'primary':''))+btn(n===-1?'menu':'catalog','Volver','flat'),n===-1&&app.className==='menu home'?'cut':'inside')
 app.className='menu detail'
 decor(n===-1?'home':n)
}
function entry(){
 screen='menu';page('<h1>Unirme a una sala</h1><form id="enter"><label>Código de seis cifras<input name="code" inputmode="numeric" pattern="[0-9]{6}" required></label><button class="primary">Buscar sala</button><button value="watch">Ver en pantalla de plató</button></form>'+btn('menu','Volver','flat'),/^menu (home|detail)$/.test(app.className)?'cut':'inside')
}
function localSetup(){
 screen='setup'
 if(typeof history!=='undefined'&&!history.state?.jaleooSetup)history.pushState({jaleooSetup:true},'')
 connection(connected)
 if(typeof offlineEngine!=='function'){
  if(!engineLoad)engineLoad=new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src='/single.js'
   script.onload=()=>typeof offlineEngine==='function'?resolve():reject()
   script.onerror=reject
   document.head.append(script)
  })
  const selectedMode=mode
  page('<p role="status">Preparando partida…</p>'+btn('menu','Volver','flat'),false)
  return engineLoad.then(()=>{
   if(screen==='setup'&&mode===selectedMode)localSetup()
  }).catch(()=>{engineLoad=null;if(screen==='setup'){connection(false);returnHome();if(offline)warn('No se pudo cargar el juego. Revisa la conexión e inténtalo de nuevo.')}})
 }
 page('<small>Partida local</small><h1>'+(games[mode]||'Gran Jaleoo')+'</h1><p>Escribe los nombres separados por comas. '+(mode===8?'Mínimo tres personas.':'Con una persona por equipo puedes ensayar.')+'</p><form id="single">'+(mode===8?'<label>Participantes<input name="a" required placeholder="Marcos, Ana, Luis"></label>':'<label>Equipo azul<input name="a" required placeholder="Marcos, Ana"></label><label>Equipo coral<input name="b" required placeholder="Luis, Julia"></label>')+'<button class="primary">Preparar partida</button></form>'+btn('menu','Volver','flat'))
}
function localStart(data){
 const groups=[data.a,data.b||''].map(s=>s.split(',').map(x=>x.trim()).filter(Boolean))
 if(mode===8?groups[0].length<3:groups.some(g=>!g.length)||(groups.some(g=>g.length<2)&&groups.some(g=>g.length>1)))throw Error('Indica al menos dos nombres por equipo o uno en cada uno para ensayar.')
 const game=offlineEngine(mode,program)
 const send=(op,fields={})=>game.action({op,code:'local',rev:game.room.rev,...fields},true)
 groups.forEach((g,team)=>g.forEach(name=>send('join',{name,team})))
 send(groups[0].length===1?'practice':'start')
 localGame=game;localReveal=false;screen='local';stamp='';localSync()
 if(offlineEngine.temporary?.())warn('Historial temporal. Al cerrar la página podrán repetirse preguntas.')
}
function localSync(op,fields={}){
 const game=localGame
 if(!game)return
 const r=game.room
 try{
  game.expire()
  if(op==='reveal')localReveal=true
  else if(op){
   const saveStats=op==='next'&&r.stage===0&&r.step===r.rounds*2-1
   game.action({...fields,code:'local',rev:fields.rev??r.rev,key:localKey,op},true)
   if(saveStats)try{
    const t=JSON.parse(localStorage.jaleooStats||'[0,0]')
    localStorage.jaleooStats=JSON.stringify([t[0]+1,t[1]+(r.scores[0]+r.scores[1])/10])
   }catch{}
   if(['seen','vote','next','repeat'].includes(op))localReveal=false
  }
  const stampNow='local'+r.rev+'/'+localReveal
  if(stampNow===stamp)return
  stamp=stampNow
  if(r.phase==='empty'||r.paused)return draw(game.view(true,localKey,'local'))
  if(r.stage===8&&['roles','vote'].includes(r.phase)){
   const p=r.players.find(p=>!(r.phase==='roles'?r.extra.g.seen:r.extra.g.votes).has(p.id))
   localKey=p.key
   if(!localReveal)return page('<small>El infiltrado</small><h1>'+esc(p.name)+'</h1><p>Solo tú debes mirar la pantalla.</p>'+btn('reveal',r.phase==='roles'?'Ver mi papel':'Votar','primary'))
  }else if(r.stage===2){
   const a=r.game.a;localKey=a.reps[a.side].key
   globalThis.window?.jaleooTurn?.({code:r.code,stage:2,phase:r.phase,bid:a.bid,round:a.round,side:a.side,active:a.reps[a.side].name,reps:a.reps.map(p=>p.name),names:r.names})
   if(r.phase==='bid'&&!localReveal)return page('<h2>Solo para los portavoces</h2><h1>'+a.reps.map(p=>esc(p.name)).join(' y ')+'</h1>'+btn('reveal','Ver las 12 palabras','primary'),mode===-1&&lastScene.split('|')[1]==='1'?'ident':'inside')
  }else localKey=r.active?.key
  state=game.view(true,localKey,'local');draw(state);clockFace(state,0)
 }catch(e){warn(e.message)}
}

function finalTurn(s){
 const playing=s.phase==='play'
 const actions=playing?(s.mine?'<div class="finalOptions choices">'+s.options.map((x,i)=>btn('answer',esc(x),'',i)).join('')+'</div>'+(s.tie?'':btn('skip','Pasar · −5 s','flat')):''):(s.mine?btn('go','Empezar · '+s.seconds+' s','primary'):'<p>Esperando a '+esc(s.active)+'</p>')
 return '<section class="finalShow">'+(globalThis.window?.jaleooStairs?.(s.level,s.tie)||'')+'<div class="finalText"><div class="finalKicker">La Escalera · '+(s.tie?'Desempate':'Gran final')+'</div>'+(playing?'<div class="finalId">'+face(s,s.active)+esc(s.active)+' · '+esc(s.names[s.side])+'<b id="left"></b></div>':versus(s))+(playing?'<div class="finalMeter">'+(s.tie?'Muerte súbita':s.score+' pts · Nivel '+s.level+' de 10'+(s.feedback&&!s.feedback.correct&&!s.feedback.passed?' · Fallo: −8 s':''))+'</div><h2 class="finalQ">'+esc(s.q)+'</h2>':'<h2 class="finalQ">'+(s.tie?'Una pregunta por finalista':'Alcanza el nivel 10')+'</h2><p>'+(s.tie?'Gana quien acierte antes.':instructions[7])+'</p>')+actions+'</div></section>'+(s.host&&playing?btn('void','Anular turno','flat'):'')
}
function extraUI(s){
 if(s.stage===7&&['play','ready'].includes(s.phase))return finalTurn(s)

 const host=s.host,who=esc(s.active||'')
 let html='<div class="tag">'+games[s.stage]+(s.stage<7?' · '+s.round+'/'+s.rounds:'')+'</div>'
 if(s.stage===8){
  if(s.phase==='roles')return html+(s.role?'<div class="screen"><h1>'+esc(s.role)+'</h1></div>'+btn('seen','Ocultar y continuar','primary'):'<p>Papeles vistos · '+s.seen+' / '+s.players.length+'</p>')
  if(s.phase==='debate')return html+'<h1>Ronda de pistas</h1><p>Por orden, decid una palabra relacionada sin revelar la respuesta. Después, debatid quién improvisa.</p><p>'+s.players.map(p=>esc(p.name)).join(' · ')+'</p>'+(s.lead?btn('next','Abrir votación','primary'):'')
  return html+(s.voters?'<h2>¿Quién es el infiltrado?</h2>'+s.voters.map(p=>btn('vote',esc(p.name),'',p.id)).join(''):'<h2>Votos · '+s.voted+' / '+s.players.length+'</h2>')
 }
 if(s.phase==='select')return html+'<h1>Elegid finalistas</h1><p>'+instructions[7]+'</p>'+(s.lead?'<form id="select">'+s.names.map((n,i)=>'<label>'+n+'<select name="p'+i+'">'+s.players.filter(p=>p.team===i).map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join('')+'</select></label>').join('')+'<button class="primary">Confirmar finalistas</button></form>':'')
 html+=s.phase==='ready'?versus(s):'<h2 class="chyron">'+face(s,s.active)+'<span>'+who+'</span> <small>'+s.names[s.side]+'</small></h2>'
 if(s.phase==='summary'){
  html+='<h1>'+(s.reason==='answer'?'Respuesta registrada':s.reason)+'</h1>'
  if(s.stage===3){
   if(s.est)html+='<h2>Peso de referencia · '+s.grams+' g</h2>'+s.est.map((x,i)=>'<p>'+s.names[i]+' · '+(x===null?'Sin respuesta':x+' g')+' · '+s.points[i]+' puntos</p>').join('')
   else html+='<p>Se revelará el peso después del segundo turno.</p>'
  }else{
   if(s.stage===7&&!s.tie)html+='<h2>Nivel alcanzado · '+s.level+' / 10</h2>'+(s.levels?'<p>'+s.names.map((n,t)=>esc(n)+' · Nivel '+s.levels[t]).join(' / ')+'</p>':'')
   if(s.solution)html+='<h2>'+esc(s.solution)+'</h2>'
   if(!s.tie)html+='<div class="award"><b>'+s.score+'</b> puntos · '+s.correct+([5,6].includes(s.stage)?' de 5':'')+' aciertos</div>'
   if(s.stage===7&&!s.tie)html+='<p>Fallos · '+s.errors+' · Pases · '+s.passes+'</p>'
   if(s.stage===7&&s.correct)html+='<p>Tiempo medio de acierto · '+(s.time/s.correct/1000).toFixed(3).replace('.',',')+' s</p>'
   if(s.log.length)html+=answerReview(s.log)
  }
  return html+(s.lead?btn('next',nextLabel(s),'primary'):'')
 }
 if(s.stage===5&&s.phase==='ready'&&s.memoryGuide){
  return html+'<section class="memoryGuide"><small>Qué debes recordar</small><h2>'+esc(s.boardType)+'</h2><p>'+esc(s.memoryGuide)+'</p></section><p>20 s para memorizar · 90 s para 5 preguntas</p>'+(s.tv===false?'<p><b>El tablero solo sale en el plató. Ábrelo en la tele o en el portátil.</b></p>'+(s.lead?studioButton(s.code):''):s.tv?'<p><b>Mira la pantalla grande. El tablero no sale en el móvil.</b></p>':'')+(s.mine?btn('go','Memorizar · 20 s','primary','',s.tv===false):'<p>Esperando a '+who+'</p>')+omit(s)
 }
 if(s.phase==='ready')html+='<p>'+(s.tie?'Muerte súbita. Una pregunta por finalista. Gana quien acierte antes.':instructions[s.stage])+'</p>'+(s.mine?btn('go','Empezar · '+(s.stage===5?20:s.seconds)+' s','primary'):'<p>Esperando a '+who+'</p>')
 else{
  html+='<div class="rail"><div id="left"></div><b>'+(s.stage===7?'Nivel '+s.level+' · ':s.stage===3?'Peso en gramos':s.stage===4?'Pista '+s.hints+'/3':s.phase==='observe'?'Memoriza':'Pregunta '+(s.pos+1)+'/5')+(s.stage===7?s.score+' pts':'')+'</b></div>'
  if(s.phase==='observe'&&!s.scene)html+='<div class="screen"><h1>Mira el plató</h1><p>'+esc(s.boardType)+' · El tablero está en la pantalla grande.</p></div>'
  else if(s.phase==='observe')html+='<div class="cue">'+s.boardType+'</div><div class="memory">'+s.scene.map((x,i)=>'<div style="--n:'+[...x].length+'"><sup>'+(i+1)+'</sup><span class="'+(/^[a-záéíóúñü0-9]+$/i.test(x)?'memoryText':'memoryIcon')+'">'+esc(x)+'</span></div>').join('')+'</div>'
  else{
   if(s.progress)html+=progressStrip(s)
   html+='<div class="screen">'
   if(s.theme)html+='<div class="rebus-theme">'+esc(s.theme)+'</div>'
   if(s.item)html+='<h1>'+s.item.icon+'</h1><h2>'+s.item.title+'</h2><p>Peso orientativo en gramos · 1 kg = 1.000 g</p>'
   else html+='<h2 class="question'+(s.theme?' rebus-clue'+([...s.q.replace(/\u200d.|[\uFE0F\u20E3]/gu,'')].length>7?' long-code':''):'')+'">'+esc(s.q).replaceAll(' · ','&nbsp;· ')+'</h2>'
   html+='</div>'

   if(s.mine){
    if(s.stage<=4){
     if(s.stage===4&&s.hints<3)html+=btn('hint','Otra pista · '+(s.hints===1?60:30)+' puntos')
     const draft=app.querySelector('#answer input')?.value||''
     html+='<form id="answer"><input name="guess" aria-label="Respuesta" autocomplete="off" required '+(s.stage===3?'type="number" min="0" max="99999" inputmode="numeric" placeholder="Gramos"':'placeholder="Palabra"')+' value="'+esc(draft)+'"><button class="primary">Confirmar</button></form>'
    }else{
     html+='<div class="grid choices">'+s.options.map((x,i)=>btn('answer',esc(x),'',i)).join('')+'</div>'
     if(s.stage>=6&&!s.tie)html+=btn('skip',s.stage===7?'Pasar · −5 s':'Pasar','flat')
    }
   }
  }
 }
 return html+(s.phase==='ready'?omit(s):host?btn('void','Anular turno','flat'):'')
}
// Quién se enfrenta y quién abre, fijo en pantalla hasta que empiece el turno.
function versus(s){
 if(!s.reps)return ''
 return '<div class="duel">'+s.reps.map((name,t)=>'<div class="'+(t===s.side?'on':'')+'">'+esc(s.names[t])+'<b>'+face(s,name)+esc(name)+'</b></div>').join('')+'</div><p class="opener"><b>'+(s.opens?'Empieza ':'Turno de ')+esc(s.active)+'</b></p>'
}
const prizeNames=['Gesto de oro','Mente de panel','Pico de oro','Báscula humana','Llave maestra','Memoria de elefante','Cerebro emoji','Piernas de acero','','Oído absoluto']
const people=names=>new Intl.ListFormat('es').format(names)
function honoursPanel(s){
 if(!s.honours)return ''
 return '<details class="review"><summary>Premios de la noche</summary>'+s.honours.prizes.map(x=>'<div class="record"><div><b>'+prizeNames[x.stage]+'</b><p>'+games[x.stage]+'</p></div><strong>'+esc(people(x.names))+'</strong></div>').join('')+'</details>'
}
/* La imagen se dibuja en el propio dispositivo y nadie la recibe hasta que se comparte. */
async function shareResult(s,title){
 const w=1080,h=1350,canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 canvas.width=w;canvas.height=h
 const sky=c.createRadialGradient(w/2,h*.3,60,w/2,h*.4,h*.8)
 sky.addColorStop(0,'#1f50ea');sky.addColorStop(1,'#0f2fb8')
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 c.textAlign='center';c.textBaseline='middle'
 // Encoge el texto hasta que cabe.
 const write=(text,x,y,size,max,color='#fff')=>{
  do c.font='900 '+size+'px Archivo,system-ui,sans-serif';while(c.measureText(text).width>max&&(size-=2)>18)
  c.fillStyle=color;c.fillText(text,x,y,max)
 }
 const box=(x,y,bw,bh,color)=>{c.fillStyle=color;c.beginPath();c.roundRect?c.roundRect(x,y,bw,bh,36):c.rect(x,y,bw,bh);c.fill()}
 write('Jaleoo',w/2,100,84,900);write('Que empiece el lío',w/2,170,32,900,'#ffd028')
 write(title,w/2,280,76,980)
 s.names.forEach((name,t)=>{
  box(60+t*490,350,470,250,t?'#ff7a5c':'#1d4dff')
  write(name,295+t*490,410,40,420,t?'#0d1238':'#fff');write(String(s.scores[t]),295+t*490,510,130,420,t?'#0d1238':'#fff')
 })
 const {star,prizes}=s.honours
 box(60,640,960,150,'#ffd028')
 write('Estrella de la noche',w/2,680,34,900,'#0d1238');write(people(star.names),w/2,740,56,900,'#0d1238')
 const step=Math.min(100,480/prizes.length)
 prizes.forEach((x,i)=>{
  const y=850+i*step
  c.textAlign='left';write(prizeNames[x.stage],70,y,38,440,'#ffd028')
  c.textAlign='right';write(people(x.names),1010,y,38,480)
 })
 const blob=await new Promise(done=>canvas.toBlob(done,'image/png'))
 const file=new File([blob],'jaleoo-resultado.png',{type:'image/png'})
 if(navigator.canShare?.({files:[file]}))return navigator.share({files:[file],title:'Jaleoo'})
 // Sin HTTPS, como en una sala, el navegador no deja compartir: se descarga.
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download=file.name;link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),10000)
 warn('Imagen guardada en las descargas.')
}
/* Avisos de preguntas con errores. Se quedan en este dispositivo. */
function savedFlags(){try{const list=JSON.parse(localStorage.jaleooFlags||'[]');return Array.isArray(list)?list:[]}catch{return []}}
function flagQuestion(i){
 const x=state.recap?.[i]
 if(!x)return
 const line=games[state.stage]+' · '+x.question+' → '+x.solution,list=savedFlags()
 try{
  if(!list.includes(line))localStorage.jaleooFlags=JSON.stringify([...list,line].slice(-200))
  warn('Apuntado. Está en Estadísticas.')
 }catch{warn('Este navegador no permite guardar avisos.')}
}
async function copyFlags(){
 const box=app.querySelector('#flags')
 try{await navigator.clipboard.writeText(box.value)}
 catch{box.select();document.execCommand('copy')}
 warn('Avisos copiados.')
}
function winnerTitle(s){
 return s.winner===0||s.winner===1?'Gana el '+s.names[s.winner].toLowerCase():s.scores[0]===s.scores[1]?'Empate':'Gana el '+s.names[Number(s.scores[1]>s.scores[0])].toLowerCase()
}
function results(s,score){
 let title=winnerTitle(s)
 if(s.spy){title=s.spy.caught?'¡Infiltrado descubierto!':'Gana el infiltrado';score='<p>Infiltrado · '+esc(s.spy.name)+'</p><h2>'+s.spy.word+'</h2>'}
 return '<div class="medal">'+glyph(s.spy?8:9)+'</div><small>'+(s.practice?'Ensayo · ':'')+(games[s.mode]||'Gran Jaleoo')+'</small><h1>'+title+'</h1>'+score+(s.decider?'<p>Decisión · '+s.decider+'</p>':'')+(s.honours?'<p class="star">Estrella de la noche <b>'+esc(people(s.honours.star.names))+'</b></p>'+btn('share','Compartir resultado','flat'):'')+honoursPanel(s)+records(s)+(s.lead&&s.mode!==-1?btn('repeat','Otra partida','primary'):'')+btn('menu','Menú principal','flat')
}

function enterRoom(id){
 const cached=recentRoom(id)
 code=id;admin=roomSession.get('host'+id)||cached?.admin||'';key=roomSession.get('player'+id)||cached?.key||''
 screen='room';stamp='';return sync()
}
async function returnHome(){
 if((screen==='local'||screen==='room'&&state.phase)&&state.phase!=='done'&&!confirm('¿Volver al menú principal?'))return
 if(screen==='room'&&connected&&state.phase==='lobby'&&state.me&&!state.host){
  await sync('leave');roomSession.remove('player'+code);forgetRoom(code)
 }
 if(typeof history!=='undefined'&&history.state?.jaleooSetup){leavingLocal=true;history.back();return}
 if(!offline)history.replaceState(null,'','/')
 ++requestId;busy=false;polling=false;homeScreen()
}
topLink.textContent='Menú principal'
topLink.onclick=e=>{e.preventDefault();backwards=true;ping('back');returnHome()}
if(typeof window!=='undefined'&&window.addEventListener){
 window.addEventListener('popstate',e=>{
  if(e.state?.jaleooSetup){localSetup();return}
  if(screen!=='local'&&screen!=='setup')return
  if(screen==='local'&&state.phase!=='done'&&!leavingLocal&&!confirm('¿Volver al menú principal?')){
   history.pushState({jaleooSetup:true},'');return
  }
  leavingLocal=false;backwards=true;homeScreen();checkServer()
 })
 if(offline)document.addEventListener?.('visibilitychange',()=>{if(!document.hidden&&screen==='local'){stamp='';localSync()}})
 if(!offline){
  window.addEventListener('offline',()=>connection(false))
  window.addEventListener('online',()=>{connection(true);refreshRoom()})
  const refreshRoom=()=>{
   if(document.hidden)return
   if(screen==='local'){stamp='';localSync();return}
   if(screen!=='room'){checking=false;checkServer();return}
   if(polling||Date.now()-requestStarted>4500){requestId++;busy=false;polling=false}
   stamp='';sync()
  }
  document.addEventListener('visibilitychange',refreshRoom)
  window.addEventListener('pageshow',refreshRoom)
  setInterval(checkServer,3500)
 }
}
let leavingLocal=false
if(typeof document.addEventListener==='function'){
 document.addEventListener('click',event=>{
  const button=event.target.closest?.('button:not(:disabled),summary,a')
  if(!button||!button.animate||!motionAllowed())return
  const box=button.getBoundingClientRect()
  const x=event.detail?event.clientX:box.left+box.width/2
  const y=event.detail?event.clientY:box.top+box.height/2
  const wave=document.createElement('span')
  wave.className='click-wave'
  wave.setAttribute('aria-hidden','true')
  wave.style.left=x+'px';wave.style.top=y+'px'
  document.body.append(wave)
  const ripple=wave.animate([{opacity:1,transform:'scale(.24)'},{opacity:0,transform:'scale(1.45)'}],{duration:330,easing:'ease-out'})
  ripple.onfinish=ripple.oncancel=()=>wave.remove()
 },true)
}
const selection=new URLSearchParams(location.search).get('modo')
if(offline&&/^(?:-1|[0-8])$/.test(selection)){mode=Number(selection);localSetup()}
else if(code&&!offline)enterRoom(code)
else homeScreen()
setInterval(()=>{if(screen==='room')sync();else if(screen==='local'&&localGame)localSync()},300)

// Fit the play area without clipping controls or changing the browser zoom.
if(typeof ResizeObserver==='function'&&typeof document!=='undefined'){
 const surface=document.querySelector('main')
 if(surface){
  let pending
  const fit=()=>{
   pending=0
   surface.style.zoom=''
   if(innerWidth<741||innerHeight>innerWidth||innerHeight<640)return
   const overflow=document.body.offsetHeight-innerHeight
   if(overflow>0&&surface.offsetHeight>0){
    const ratio=(surface.offsetHeight-overflow-4)/surface.offsetHeight
    surface.style.zoom=String(Math.max(.72,Math.min(1,ratio)))
   }
  }
  const schedule=()=>{if(!pending)pending=requestAnimationFrame(fit)}
  const observer=new MutationObserver(changes=>{if(changes.some(c=>!c.target.closest?.("#left,#clock")))schedule()})
  observer.observe(surface,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open']})
  for(const name of ['resize','fullscreenchange','webkitfullscreenchange'])window.addEventListener(name,schedule)
  document.fonts?.ready.then(schedule)
  schedule()
 }
}

function setupFootGuide(){
 const bar=document.getElementById?.('footGuide')
 if(!bar?.querySelector)return
 const tips=[
  'En Gran Jaleoo puedes elegir qué pruebas jugar antes de empezar.',
  'En La Puja puedes pasar una palabra y volver a ella al terminar la lista.',
  'En Giro clave puedes resolver en cualquier momento, aunque falten letras. Tendrás 40 segundos.',
  'En Testigo lee la consigna antes de memorizar. En sala el tablero solo sale en el plató.',
  'En La Escalera los niveles 3 y 6 son seguros. Fallar resta 8 segundos y pasar, 5.',
  'En Desbloquea puedes pedir otra pista, pero ganarás menos puntos.',
  'En A ojo escribe el peso en gramos. Acertar el peso exacto da más puntos.'
 ]
 if(!offline&&!globalThis.window?.matchMedia?.('(max-width:740px)').matches)tips.unshift('Abre el plató en el portátil para que el público pueda seguir la partida.')
 let index=0
 function show(delta){
  index=(index+delta+tips.length)%tips.length
  bar.querySelector('#footIndex').textContent=(index+1)+' / '+tips.length
  bar.querySelector('#footTip').textContent=tips[index]
  if(delta)ping('tap')
 }
 bar.querySelector('#footPrev').onclick=()=>show(-1)
 bar.querySelector('#footNext').onclick=()=>show(1)
 show(0)
 const shortcut=bar.querySelector('#footWide'),full=document.querySelector('#wide')
 function updateShortcut(){
  shortcut.hidden=full.hidden
  shortcut.title=document.fullscreenElement||document.webkitFullscreenElement?'Salir de pantalla completa':'Pantalla completa'
  shortcut.setAttribute('aria-label',shortcut.title)
 }
 shortcut.onclick=()=>full.click()
 for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,updateShortcut)
 updateShortcut()
}
setupFootGuide()

// Jaleoo · pistas locales y mezclador de la sala
;(function(){
 if(typeof window==='undefined'||!document.addEventListener)return
 const $=id=>document.getElementById(id)
 if(!document.getElementById||!$('musicVolume'))return
 // Las pantallas de la partida de muestra van en silencio.
 if(/[?&]mudo\b/.test(window.location?.search))window.AudioContext=window.webkitAudioContext=undefined
 const tv=!!$('stage'),store=tv?'jaleooStudioMix':'jaleooMix'
 let prefs={volume:32,mute:false,clock:true,phone:false}
 try{Object.assign(prefs,JSON.parse(localStorage[store]||'{}'))}catch{}
 const volume=$('musicVolume'),mute=$('musicMute'),clock=$('clockSound'),phone=$('phoneMusic')
 let ctx,bus,noise,job,target=-1,master,tracks=[],scene={},room=false,beat=0,section=-1,phrase=0
 const music=['/trivia.mp3','/countdown.mp3',null,'/high-stakes.mp3']
 const buffers=[]
 let selected=-1,pressure=false
 function load(i){
  if(!buffers[i])buffers[i]=fetch(music[i]).then(r=>{
   if(!r.ok)throw Error('Audio no disponible')
   return r.arrayBuffer()
  }).then(data=>new Promise((resolve,reject)=>ctx.decodeAudioData(data,resolve,reject))).catch(err=>{buffers[i]=null;throw err})
  return buffers[i]
 }
 function startMusic(i){
  const tr=tracks[i]
  if(tr.source||tr.loading)return
  tr.loading=true
  load(i).then(buffer=>{
   tr.loading=false
   if(selected!==i||!target||tr.source)return
   const src=ctx.createBufferSource()
   src.buffer=buffer;src.loop=true;src.connect(tr.channel)
   tr.source=src;tr.start=ctx.currentTime
   src.start(0,tr.offset%buffer.duration)
  }).catch(()=>{tr.loading=false})
 }
 function stopTrack(tr){
  if(!tr.source)return
  tr.offset=tr===tracks[3]?0:(tr.offset+ctx.currentTime-tr.start)%tr.source.buffer.duration
  tr.source.stop();tr.source.disconnect();tr.source=null
 }
 function mix(i){
  if(i===selected)return
  selected=i
  const now=ctx.currentTime
  tracks.forEach((tr,n)=>{
   const gain=tr.channel.gain,active=n===i
   clearTimeout(tr.timer)
   if(gain.cancelAndHoldAtTime)gain.cancelAndHoldAtTime(now)
   else{const current=gain.value;gain.cancelScheduledValues(now);gain.setValueAtTime(current,now)}
   gain.linearRampToValueAtTime(Number(active),now+1.2)
   if(!active&&tr.source)tr.timer=setTimeout(()=>stopTrack(tr),1250)
  })
  if(i>=0&&i!==2)startMusic(i)
  if(i===2){
   const tr=tracks[2]
   tr.next=now+.02;tr.step=0
   bus=tr.channel
   const schedule=()=>{
    if(tr.next<ctx.currentTime)tr.next=ctx.currentTime+.02
    while(tr.next<ctx.currentTime+.14){
     lobbyBar(tr.step++,tr.next)
     tr.next+=60/94/4
    }
   }
   schedule();job=setInterval(schedule,55)
  }else if(job){clearInterval(job);job=null}
 }
 const pick=n=>Math.floor(Math.random()*n)
 function tone(out,at,hz,level,len,type='sine',attack=.008,bend=0){
  const voice=ctx.createOscillator(),amp=ctx.createGain()
  voice.type=type;voice.frequency.setValueAtTime(hz,at)
  if(bend)voice.frequency.exponentialRampToValueAtTime(bend,at+len*.6)
  amp.gain.setValueAtTime(.00001,at)
  amp.gain.exponentialRampToValueAtTime(level,at+attack)
  amp.gain.exponentialRampToValueAtTime(.00001,at+len)
  voice.connect(amp);amp.connect(out);voice.start(at);voice.stop(at+len+.01)
 }
 function brush(out,at,hz,level,len){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain()
  src.buffer=noise;filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=1.6
  amp.gain.setValueAtTime(level,at);amp.gain.exponentialRampToValueAtTime(.00001,at+len)
  src.connect(filter);filter.connect(amp);amp.connect(out);src.start(at);src.stop(at+len)
 }
 const freq=n=>440*2**((n-69)/12)
 // Sala abierta · a slower, syncopated electric piano and mallet theme.
 const lobbyChords=[[43,54,59,62,69],[40,55,59,62,66],[36,55,59,64,67],[38,54,60,64,69],
 [35,54,57,62,66],[33,55,60,64,71],[40,56,59,62,66],[38,55,60,62,69]]
 const lobbyForms=[[0,1,2,3,4,6,5,3],[0,4,5,7,2,4,1,3],[2,3,4,1,5,4,2,7]]
 const hooks=[[71,74,76,74,69],[79,76,74,71,69],[74,71,69,67,71]]
 let waiting=false,form=0,hook=0
 function lobbyBar(n,t){
  const bar=Math.floor(n/16)%8,i=n%16
  if(!i&&!bar){form=(form+1+pick(2))%3;hook=(hook+1+pick(2))%3}
  const [bass,...keys]=lobbyChords[lobbyForms[form][bar]]
  if([0,5,11].includes(i))keys.forEach((v,k)=>{
   const at=t+.011*k
   tone(bus,at,freq(v),.065,i?.79:1.55)
   tone(bus,at,freq(v+12),.016,.26,'triangle')
  })
  if(i===0||i===7||i===10)tone(bus,t,freq(bass+(i===7?7:0)),.16,.85,'triangle')
  if(i===0||i===10)tone(bus,t,108,.14,.27,'sine',.006,51)
  if(i===4||i===12){brush(bus,t,2100,.075,.19);tone(bus,t,810,.032,.06)}
  if(i%4===2)brush(bus,t+.018,6400,.045,.12)
  const pos=[0,3,6,9,14].indexOf(i)
  if(pos>=0&&bar%2===0){
   const f=freq(hooks[(hook+bar/2)%3][pos])
   tone(bus,t,f,.088,.85)
   tone(bus,t,f*3,.018,.15)
   tone(bus,t+.32,f,.019,.54)
  }else if(bar%2&&bar!==7&&[6,10].includes(i)){
   tone(bus,t,freq(keys[i===6?2:1]+12),.052,.82)
  }
 }
 function update(){
  if(!ctx)return
  const stop=ctx.state!=='running'||document.hidden||prefs.mute||!prefs.volume||scene.stage===9||scene.phase==='guideVoice'||scene.phase==='paused'||scene.offline||(room&&!tv&&!prefs.phone&&!(waiting&&scene.host))
  const level=stop?0:prefs.volume/100*(['play','observe','bid'].includes(scene.phase)?.43:.78)
  if(level!==target){
   target=level
   master.gain.setTargetAtTime(level,ctx.currentTime,stop?.025:.22)
  }
  mix(!level?-1:waiting?2:scene.stage===7&&scene.phase==='play'?3:pressure?1:0)
  if(level&&scene.stage===7&&scene.phase==='ready'&&!buffers[3])load(3).catch(()=>{})
  if(level&&scene.phase==='play'&&!pressure&&!buffers[1])load(1).catch(()=>{})
 }
 function unlock(){
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  try{
   if(!ctx){
    ctx=new Audio()
    ctx.onstatechange=update
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination)
    tracks=[0,1,2,3].map(()=>{
     const channel=ctx.createGain()
     channel.connect(master);channel.gain.value=0
     return {channel,offset:0}
    })
    noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.2),ctx.sampleRate)
    const data=noise.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   }
   if(ctx.state!=='running')ctx.resume().then(update).catch(()=>{})
   update()
  }catch{}
 }
 function sync(save){
  if(save)try{localStorage[store]=JSON.stringify(prefs)}catch{}
  volume.value=prefs.volume
  $('musicLevel').textContent=prefs.volume+' %'
  mute.textContent=prefs.mute?'Activar música':'Silenciar música'
  mute.setAttribute('aria-pressed',String(prefs.mute))
  clock.checked=prefs.clock
  if(phone)phone.checked=prefs.phone
  update()
 }
 volume.oninput=()=>{prefs.volume=Number(volume.value);prefs.mute=false;unlock();sync(true)}
 mute.onclick=()=>{prefs.mute=!prefs.mute;unlock();sync(true)}
 clock.onchange=()=>{prefs.clock=clock.checked;sync(true)}
 if(phone)phone.onchange=()=>{prefs.phone=phone.checked;sync(true)}
 sync(false)
 for(const type of ['pointerup','touchend','keydown','click'])document.addEventListener(type,unlock,true)
 function autoStart(){
  if(!document.hidden&&!prefs.mute&&prefs.volume>0)unlock()
  else update()
 }
 document.addEventListener('visibilitychange',autoStart)
 autoStart()
 window.addEventListener('pagehide',()=>{if(ctx)ctx.suspend().catch(()=>{})})
 window.addEventListener('pageshow',e=>{if(e.persisted)autoStart()})
 window.JaleooSound={
  context:()=>ctx,
  scene(s,isRoom=false){
   if(s.phase!==scene.phase||s.round!==scene.round||s.active!==scene.active||s.side!==scene.side)beat=0
   waiting=s.phase==='lobby'
   pressure=s.phase==='play'&&(s.stage===7||s.ms>0&&s.ms<=15000)
   scene=s;room=isRoom;update()
  },
  tick(ms){
   if(scene.phase==='play'&&!pressure&&ms>0&&ms<=15000){pressure=true;update()}
   const b=Math.ceil(ms/1000)
   if(!ctx||document.hidden||!prefs.clock||b<=0||b>5||beat&&b>=beat)return
   if(!['play','observe','replyDJ'].includes(scene.phase))return
   if(!tv&&!scene.mine&&!(scene.phase==='replyDJ'&&scene.rep===scene.side))return
   beat=b
   const t=ctx.currentTime+.004,hz=b%2?1750:1200
   brush(ctx.destination,t,hz,.24,.055)
   tone(ctx.destination,t,hz,.084,.085,'sine',.002,hz*.81)
   tone(ctx.destination,t+.003,hz*.51,.038,.105)
  }
 }
})()

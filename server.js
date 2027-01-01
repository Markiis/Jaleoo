const http=require('node:http'),os=require('node:os'),fs=require('node:fs')
const {randomUUID,randomInt}=require('node:crypto')
const QR=require('./qr'),{words,panels,mimeGroups}=require('./data')
let port=Number(process.env.PORT||3210)
// Con el puerto 80 y mDNS en marcha, jaleoo.local va delante de las direcciones IP.
let named=false
const ips=()=>Object.values(os.networkInterfaces()).flat().filter(i=>i.family==='IPv4'&&!i.internal&&!i.address.startsWith('169.254.')).map(i=>i.address)
const addresses=()=>{const list=ips();return named&&list.length?['jaleoo.local',...list]:list}
function qr(url){
 const q=new QR(0,1);q.addData(url);q.make()
 const w=q.getModuleCount()+8
 let path=''
 q.modules.forEach((row,y)=>row.forEach((on,x)=>{if(on)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}))
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+w+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'"/></svg>'
}

const createEngine=require('./engine'),tvView=require('./tele')
const {local,known,limiter}=require('./guard')
// Códigos equivocados y salas nuevas, por dirección.
const guesses=limiter(20,60000),creations=limiter(30,600000)
const SLOW='Demasiados intentos. Espera un minuto.'
const path=require('node:path')
const historyFile=path.join(__dirname,'.jaleoo-history.json')
const historyData=process.env.JALEOO_TEST!=='1'&&fs.existsSync(historyFile)?JSON.parse(fs.readFileSync(historyFile,'utf8')):{}
if(!historyData||Array.isArray(historyData)||typeof historyData!=='object')throw Error('Historial dañado. Recupera la copia de seguridad.')
let dirty=false
const library=require('./variety')(historyData,()=>{dirty=true},true)
function persist(){
 if(!dirty||process.env.JALEOO_TEST==='1')return
 fs.writeFileSync(historyFile+'.tmp',JSON.stringify(historyData))
 fs.renameSync(historyFile+'.tmp',historyFile)
 dirty=false
}
const makeGame=(id,mode,program)=>createEngine(id,mode,{program,randomInt,randomUUID,addresses,words,panels,mimeGroups,library,auction:require('./auction')})
const {rooms,save,resume,drop}=require('./rooms')(process.env.JALEOO_TEST==='1'?null:path.join(__dirname,'.jaleoo-rooms'),makeGame)
function check(condition,msg='Acción no disponible'){if(!condition)throw Error(msg)}

const files={'/dj':'dj.html','/plato':'plato.html','/single.js':'single.js','/studio.css':'studio.css','/':'index.html','/local.html':'local.html','/app.js':'app.js'}
// Only accept fixed-size RGB pixels. No uploaded file headers or metadata survive.
function portrait(rgb){
 check(typeof rgb==='string'&&/^[A-Za-z0-9+/]{65536}$/.test(rgb),'Foto no válida')
 const pixels=Buffer.from(rgb,'base64'),rows=Buffer.alloc(385*128)
 for(let y=0;y<128;y++)pixels.copy(rows,385*y+1,384*y,384*(y+1))
 function chunk(type,data){
  const out=Buffer.alloc(data.length+12)
  out.writeUInt32BE(data.length);out.write(type,4);data.copy(out,8)
  let c=-1
  for(const byte of out.subarray(4,-4)){
   c^=byte
   for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)
  }
  out.writeUInt32BE((~c)>>>0,out.length-4)
  return out
 }
 const header=Buffer.alloc(13)
 header.writeUInt32BE(128);header.writeUInt32BE(128,4);header[8]=8;header[9]=2
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',require('node:zlib').deflateSync(rows)),chunk('IEND',Buffer.alloc(0))])
}
// Salas que admiten gente de fuera de la wifi, y solo mientras el túnel está abierto.
const tunnel=require('./tunnel')((req,res)=>handle(req,res,true))
const outside=session=>!!session?.outside&&tunnel.state==='on'
const doors=session=>outside(session)?[tunnel.host,...addresses()]:addresses()
// Al borrar una sala se espera un poco para que los móviles de fuera se enteren.
const closeIdle=()=>{if(tunnel.state!=='off'&&![...rooms.values()].some(x=>x.outside&&Date.now()-x.last<1800000))tunnel.stop()}
setInterval(closeIdle,60000).unref()
// Las direcciones IPv6 de un mismo móvil cambian: cuenta la red, no cada una.
const caller=ip=>ip?.includes(':')?ip.split(':').slice(0,4).join(':'):ip||'fuera'
async function handle(req,res,remote=false){
 res.setHeader('Cache-Control','no-store')
 const send=(data,type='application/json')=>{res.setHeader('Content-Type',type+'; charset=utf-8');res.end(type==='application/json'?JSON.stringify(data):data)}
 try{
  const from=remote?caller(req.headers['cf-connecting-ip']):req.socket.remoteAddress
  if(remote?!tunnel.host||req.headers.host!==tunnel.host:!local(from)||!known(req.headers.host)){res.writeHead(403,{'Content-Type':'text/plain; charset=utf-8'});return res.end('Abre Jaleoo con la dirección que sale en pantalla, desde la misma wifi.')}
  res.setHeader('X-Content-Type-Options','nosniff')
  if(remote)res.setHeader('X-Robots-Tag','noindex')
  const url=new URL(req.url,'http://localhost'),host=!remote&&from==='127.0.0.1'
  // Desde fuera solo existen las salas que se han abierto.
  const visit=id=>{const s=rooms.get(id);return remote&&!outside(s)?undefined:s}
  // /dj se enmarca desde otro nombre del mismo equipo (ver djHost en app.js).
  if(url.pathname!=='/dj')res.setHeader('X-Frame-Options','SAMEORIGIN')
  if(url.pathname==='/guia.mp4'){
   const file=path.join(__dirname,'guia.mp4'),size=fs.statSync(file).size
   const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'')
   const start=range?(range[1]?Number(range[1]):Math.max(0,size-Number(range[2]))):0
   const end=range&&range[1]&&range[2]?Math.min(size-1,Number(range[2])):size-1
   if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
   const headers={'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':end-start+1,'Cache-Control':'private, max-age=3600'}
   if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+size
   res.writeHead(range?206:200,headers)
   if(req.method==='HEAD')return res.end()
   const stream=fs.createReadStream(file,{start,end})
   res.on('close',()=>stream.destroy())
   return stream.on('error',()=>res.destroy()).pipe(res)
  }
  if(['/favicon.svg','/favicon.ico'].includes(url.pathname))return send(fs.readFileSync(__dirname+'/favicon.svg'),'image/svg+xml')
  if(url.pathname==='/trivia.mp3'||url.pathname==='/countdown.mp3'||url.pathname==='/high-stakes.mp3'){
   const file=path.join(__dirname,url.pathname==='/trivia.mp3'?'Trivia Groove.mp3':url.pathname==='/high-stakes.mp3'?'High Stakes.mp3':'Countdown Thrill.mp3')
   res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':fs.statSync(file).size,'Cache-Control':'private, max-age=86400'})
   return fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
  }
  const asset={'/turns.js':'text/javascript','/soundtrack.js':'text/javascript','/sw.js':'text/javascript','/manifest.webmanifest':'application/manifest+json','/jaleoo-192.png':'image/png','/jaleoo-512.png':'image/png','/archivo.woff2':'font/woff2'}
  if(Object.hasOwn(asset,url.pathname))return send(fs.readFileSync(path.join(__dirname,url.pathname.slice(1))),asset[url.pathname])
  if(url.pathname==='/health'&&req.method==='HEAD'){res.writeHead(204);return res.end()}
  if(Object.hasOwn(files,url.pathname))return send(fs.readFileSync(__dirname+'/'+files[url.pathname]),url.pathname==='/studio.css'?'text/css':url.pathname.endsWith('.js')?'text/javascript':'text/html')
  if(url.pathname==='/qr'){
   const id=url.searchParams.get('sala');check(!guesses.full(from),SLOW)
   const session=visit(id)
   if(!session)guesses.hit(from,id)
   check(session)
   const ip=url.searchParams.get('ip');check(doors(session).includes(ip))
   return send(qr(ip===tunnel.host?'https://'+ip+'/?sala='+id:'http://'+ip+(ip.endsWith('.local')?'':':'+port)+'/?sala='+id),'image/svg+xml')
  }
  if(url.pathname==='/foto'){
   const p=visit(url.searchParams.get('sala'))?.game.room.players.find(x=>x.portrait&&x.portrait.id===url.searchParams.get('id'))
   if(!p){res.writeHead(404);return res.end()}
   res.setHeader('Content-Type','image/png')
   res.setHeader('Cross-Origin-Resource-Policy','same-origin')
   return res.end(p.portrait.data)
  }
  const withPhoto=url.pathname==='/api/foto'
  check((withPhoto||url.pathname==='/api')&&req.method==='POST'&&req.headers['content-type']==='application/json')
  check(!req.headers.origin||req.headers.origin===(remote?'https://':'http://')+req.headers.host)
  if(host)check(['127.0.0.1','localhost'].some(h=>req.headers.host===h+':'+port||named&&req.headers.host===h))
  let raw='';for await(const chunk of req){raw+=chunk;check(raw.length<(withPhoto?69632:4096))}

  const b=JSON.parse(raw)
  if(withPhoto)check(b.op==='join')
  const photo=withPhoto?portrait(b.photo):null
  // Desde fuera se entra y se juega: la llave de quien dirige no vale.
  if(remote)delete b.admin
  if(b.op==='create'){
   check(!remote,'Las salas se crean desde la wifi del anfitrión.')
   check(Number.isInteger(b.mode)&&b.mode>=-1&&b.mode<=9)
   check(!creations.full(from),'Demasiadas salas nuevas. Espera unos minutos.')
   let id;do{id=String(randomInt(100000,1000000))}while(rooms.has(id))
   creations.hit(from,id)
   const game=makeGame(id,b.mode,b.program)
   const admin=randomUUID()
   rooms.set(id,{game,admin,last:Date.now()})
   save(rooms.get(id))
   return send({...game.view(true),admin})
  }
  const session=visit(b.code)
  // Checking the home screen must not refresh a room's inactivity deadline.
  if(b.op==='recoverable'){
   const r=session?.game.room
   const recoverable=!!r&&Date.now()-session.last<21600000&&
    !['lobby','done','empty'].includes(r.phase)&&
    (session.admin===b.admin||r.players.some(p=>p.key===b.key))
   return send({recoverable})
  }
  // Tras muchos fallos solo pasan quienes ya tienen llave: así no se pueden adivinar códigos.
  const inside=!!session&&(session.admin===b.admin||!!b.key&&session.game.room.players.some(p=>p.key===b.key))
  check(inside||!guesses.full(from),SLOW)
  if(!session){guesses.hit(from,String(b.code));return send({phase:'entry'})}
  if(b.op==='close'){check(b.admin===session.admin);drop(b.code);setTimeout(closeIdle,5000).unref();return send({closed:true})}
  session.last=Date.now()
  const {room,view,action,expire}=session.game
  const owner=b.admin===session.admin
  if(b.op==='tunnel'){
   check(owner)
   session.outside=b.on===true
   if(session.outside)tunnel.start(b.agreed===true);else closeIdle()
   b.op=undefined
  }
  // A display may be the only open client. Commit deadline transitions
  // before processing a stale input, even if its revision is rejected.
  if(!session.paused){
   const rev=room.rev
   expire()
   if(room.rev!==rev){
    try{persist();save(session)}catch{room.phase='empty';room.storage=true;room.rev++}
   }
  }
  // A host can privately hand a seat back to a player on another device.
  if(b.op==='ticket'||b.op==='rejoin'){
   check(!session.paused&&!['lobby','done','empty'].includes(room.phase),'No hay una partida activa.')
   session.tickets??=new Map()
   if(b.op==='ticket'){
    check(owner)
    const p=room.players.find(x=>x.id===b.player)
    check(p,'Jugador no encontrado')
    const pin=randomUUID().slice(0,8).toUpperCase()
    session.tickets.set(p.id,{pin,until:Date.now()+300000})
    return send({pin,name:p.name})
   }
   const pin=String(b.pin||'').trim().toUpperCase()
   const p=room.players.find(x=>{
    const t=session.tickets.get(x.id)
    return t&&t.until>Date.now()&&t.pin===pin
   })
   if(!p)guesses.hit(from,pin)
   check(p,'Código de regreso incorrecto o caducado.')
   session.tickets.delete(p.id)
   p.key=randomUUID();room.rev++
   save(session)
   return send({...view(false,p.key,b.code),key:p.key})
  }
  if(b.op==='watch'){
   // Un plató en una pestaña tapada no enseña el tablero.
   if(b.visible!==false)session.watched=Date.now()
   if(session.paused)return send({phase:'paused',mode:room.mode,names:room.names,scores:room.scores})
   return send(tvView(room,view(true),()=>doors(session)))
  }
  if(session.paused){
   const p=room.players.find(x=>x.key===b.key)
   if(b.op==='resume'&&(owner||p)){
    resume(session);save(session);b.op=undefined
   }else{
    return send({phase:'paused',code:b.code,host:owner,lead:owner||!!p,me:p?.name,mode:room.mode,stage:room.stage,rev:room.rev,names:room.names,scores:room.scores})
   }
  }
  if(b.op==='join')check(room.players.length<60,'La sala está llena.')
  const tv=Date.now()-(session.watched||0)<4000
  if(b.op==='go'&&room.stage===5&&room.phase==='ready')check(tv,'El tablero sale en el plató. Ábrelo antes de empezar.')
  const late=room.phase==='summary'&&room.reason==='timeout'&&b.op==='solve'&&room.stage===1&&b.key===room.active.key
  const key=b.op&&!late?action(b,owner):null
  if(b.op==='reset'||b.op==='repeat')session.tickets?.clear()
  if(photo&&key)room.players.find(p=>p.key===key).portrait={id:randomUUID(),data:photo}
  try{persist();save(session)}catch{
   room.phase='empty';room.storage=true;room.rev++
  }
  const shown=view(owner,key||b.key,b.code)
  if(shown.stage===5)shown.tv=tv
  if(shown.ips){
   shown.ips=doors(session)
   shown.net={state:session.outside?tunnel.state:'off',progress:tunnel.progress,...(outside(session)?{host:tunnel.host}:{})}
  }
  send({...shown,key})
 }catch(e){send({error:e.code?'No se pudo completar la acción.':e.message})}
}
const server=http.createServer((req,res)=>handle(req,res))
server.on('error',error=>{
 if(error.code==='EADDRINUSE' && port!==0){
  console.warn('El puerto '+port+' está ocupado. Buscando otro libre…')
  port=0
  server.listen(0,'0.0.0.0')
  return
 }
 console.error('No se pudo iniciar Jaleoo:',error.message)
 process.exitCode=1
})
server.once('listening',()=>{
 port=server.address().port
 const url='http://127.0.0.1:'+port
 console.log('Jaleoo '+url)
 let opened=false
 const open=address=>{
  if(opened||!process.argv.includes('--open')||process.platform!=='win32')return
  opened=true
  require('node:child_process').execFile('cmd.exe',['/d','/c','start','',address],{windowsHide:true},error=>{
   if(error)console.log('Abre esta dirección en el navegador: '+address)
  })
 }
 if(process.env.JALEOO_TEST==='1')return open(url)
 // Sin el puerto 80, sin mDNS o sin red todo sigue como antes: por dirección IP.
 const web=http.createServer(server.listeners('request')[0])
 web.on('error',()=>{console.log('El puerto 80 está ocupado: se usará la dirección IP.');open(url)})
 web.listen(80,'0.0.0.0',()=>require('./mdns').start(()=>{
  named=true;console.log('Móviles y portátil: http://jaleoo.local')
  open(ips().length?'http://jaleoo.local':url)
 },()=>open(url)))
})
server.listen(port,'0.0.0.0')

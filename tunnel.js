// Entrada desde Internet para quien juega con datos móviles. Apagada hasta que el anfitrión la enciende.
// El programa gratuito de Cloudflare abre la salida sin tocar el router. Llega por un puerto propio: así nada de fuera pasa por ser de casa.
const http=require('node:http'),https=require('node:https'),fs=require('node:fs'),path=require('node:path')
const {spawn}=require('node:child_process'),{createHash}=require('node:crypto')
const {Resolver}=require('node:dns').promises
const folder=path.join(__dirname,'.jaleoo-tunel'),exe=process.platform==='win32'?'cloudflared.exe':'cloudflared'
// shortcut: descarga solo para Windows de 64 bits y versión fija. En otros sistemas vale el cloudflared instalado. Cloudflare da soporte a cada versión un año: renovar versión y huella juntas.
const release={
 url:'https://github.com/cloudflare/cloudflared/releases/download/2026.12.2/cloudflared-windows-amd64.exe',
 bytes:56006800,
 sha256:'6957105acaf646bd45a85f651057bde93738a7124dc41d6324f8abfe530a7264'
}
const fits=process.platform==='win32'&&process.arch==='x64'
function find(){
 if(process.env.JALEOO_TEST==='1'&&process.env.JALEOO_TUNNEL)return [process.execPath,process.env.JALEOO_TUNNEL]
 const file=[folder,...(process.env.PATH||'').split(path.delimiter)].filter(Boolean).map(d=>path.join(d,exe)).find(f=>fs.existsSync(f))
 return file&&[file]
}
// Solo queda en la carpeta si la huella coincide con la publicada por Cloudflare.
async function download(progress,get=fetch,to=folder,want=release){
 const res=await get(want.url)
 if(!res.ok)throw Error('Descarga no disponible')
 fs.mkdirSync(to,{recursive:true})
 const tmp=path.join(to,exe+'.tmp'),hash=createHash('sha256'),out=fs.openSync(tmp,'w',0o700)
 let bytes=0
 try{
  for await(const chunk of res.body){
   bytes+=chunk.length
   if(bytes>want.bytes)throw Error('Tamaño inesperado')
   hash.update(chunk);fs.writeSync(out,chunk);progress(Math.floor(100*bytes/want.bytes))
  }
 }finally{fs.closeSync(out)}
 if(hash.digest('hex')!==want.sha256){fs.rmSync(tmp,{force:true});throw Error('La descarga no coincide con la original')}
 fs.renameSync(tmp,path.join(to,exe))
}
const pause=ms=>new Promise(r=>setTimeout(r,ms))
// Una petición completa de ida y vuelta por Internet. Con ip no pasa por la memoria de direcciones del equipo.
const probe=(host,ip)=>new Promise(done=>{
 const req=https.request({host,path:'/health',method:'HEAD',agent:false,timeout:4000,...(ip&&{lookup:(name,o,cb)=>o.all?cb(null,[{address:ip,family:4}]):cb(null,ip,4)})},res=>{res.resume();done(res.statusCode===204)})
 req.on('timeout',()=>req.destroy()).on('error',()=>done(false)).end()
})
// Cloudflare anuncia la dirección antes de que funcione, y quien entra antes de tiempo recuerda el fallo un minuto.
// Se pregunta a los servidores de origen, que no guardan memoria, hasta que tres visitas seguidas llegan a Jaleoo.
async function reachable(host,alive){
 const ask=ip=>{const r=new Resolver({timeout:2000,tries:1});if(ip)r.setServers([ip]);return r}
 let origin=[]
 try{
  const names=await ask().resolveNs('trycloudflare.com')
  origin=(await Promise.all(names.map(n=>ask().resolve4(n)))).flat().map(ask)
 }catch{}
 const start=Date.now()
 for(let hits=0;alive()&&Date.now()-start<90000;await pause(1000)){
  const found=await Promise.all(origin.map(r=>r.resolve4(host).catch(e=>['ENOTFOUND','ENODATA'].includes(e.code)?[]:null)))
  const answers=found.filter(Boolean)
  // Hay redes que no dejan preguntar fuera: ahí se espera un margen y se prueba con la del equipo.
  const ready=answers.length?answers.every(x=>x.length):Date.now()-start>20000
  hits=ready&&await probe(host,answers[0]?.[0])?hits+1:0
  if(hits===3)return true
 }
 return false
}
module.exports=function makeTunnel(handler){
 const t={state:'off',host:'',start,stop}
 let child,server,turn=0
 process.on('exit',()=>child?.kill())
 function stop(state='off'){
  turn++
  child?.kill();server?.close();server?.closeAllConnections()
  child=server=undefined
  t.host='';t.state=state;delete t.progress
 }
 async function start(agreed){
  if(['loading','starting','on'].includes(t.state))return
  stop();const mine=turn
  try{
   if(!find()){
    if(!fits||!agreed){t.state=fits?'missing':'manual';return}
    t.state='loading';t.progress=0
    await download(n=>{t.progress=n})
    if(mine!==turn)return
    delete t.progress
   }
   t.state='starting'
   server=http.createServer(handler)
   await new Promise((done,fail)=>server.once('error',fail).listen(0,'127.0.0.1',done))
   if(mine!==turn)return
   open(mine)
  }catch(e){
   console.warn('Acceso con datos móviles:',e.message)
   if(mine===turn)stop('error')
  }
 }
 function open(mine){
  const [command,...first]=find()
  const run=child=spawn(command,[...first,'tunnel','--no-autoupdate','--url','http://127.0.0.1:'+server.address().port],{stdio:['ignore','ignore','pipe']})
  let log='',host,asked=false
  const fail=()=>{
   clearTimeout(limit);if(mine!==turn)return
   console.warn('Acceso con datos móviles:',log.trim().split('\n').at(-1)||'sin respuesta')
   // Cloudflare limita cuántas direcciones nuevas se piden seguidas.
   stop(/status 429/.test(log)?'busy':'error')
  }
  const limit=setTimeout(fail,45000)
  run.on('error',fail).on('close',fail)
  run.stderr.setEncoding('utf8').on('data',text=>{
   if(mine!==turn||asked)return
   log=(log+text).slice(-8000)
   host=/https:\/\/([a-z0-9-]+\.trycloudflare\.com)/.exec(log)?.[1]||host
   if(host&&/Registered tunnel connection/.test(log)){
    asked=true;clearTimeout(limit)
    t.host=host
    const check=process.env.JALEOO_TEST==='1'&&process.env.JALEOO_TUNNEL?Promise.resolve(true):reachable(host,()=>mine===turn)
    check.then(ok=>{if(mine===turn){if(ok)t.state='on';else fail()}})
   }
  })
 }
 return t
}
module.exports.download=download

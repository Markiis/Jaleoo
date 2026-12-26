const fs=require('node:fs')
const read=file=>fs.readFileSync(__dirname+'/'+file,'utf8')
const runtime=[read('data.js').split('module.exports')[0],read('variety.js'),read('auction.js'),read('ladder.js'),read('engine.js'),`
let localHistory={},snapshot='',blocked=false,temporary=false
try{
 try{snapshot=localStorage.jaleooHistory||'{}'}catch{temporary=true;snapshot='{}'}
 localHistory=JSON.parse(snapshot)
 if(!localHistory||typeof localHistory!=='object'||Array.isArray(localHistory))throw Error()
}catch{blocked=true;localHistory={}}
const offlineLibrary=makeLibrary(localHistory,data=>{
 try{
  if(temporary)return
  if(blocked||(localStorage.jaleooHistory||'{}')!==snapshot)throw Error()
  const next=JSON.stringify(data)
  try{localStorage.jaleooHistory=next}catch{temporary=true;return}
  snapshot=next
 }catch{throw Object.assign(Error('Historial no disponible'),{storage:true})}
},true)
offlineEngine.temporary=()=>temporary
// Preguntas sin historial, para la partida de muestra.
offlineEngine.blank=()=>makeLibrary({},()=>{},true)
function offlineEngine(mode,program,library=offlineLibrary){
 return createEngine('local',mode,{program,words,panels,mimeGroups,auction,library,addresses:()=>[],randomUUID:()=>String(Math.random()),randomInt:(a,b)=>b===undefined?Math.floor(Math.random()*a):a+Math.floor(Math.random()*(b-a))})
}`].join('\n;\n')
// Dirección final de la web. La vista previa de WhatsApp o LinkedIn necesita la ruta completa.
const site='https://markiis.github.io/Jaleoo/'
const preview=(title,text,page='')=>[['og:type','website'],['og:site_name','Jaleoo'],['og:locale','es_ES'],['og:title',title],['og:description',text],['og:url',site+page],['og:image',site+'compartir.jpg'],['og:image:width','1200'],['og:image:height','630'],['og:image:alt','Jaleoo en la tele y en un móvil a la vez']].map(([k,v])=>'<meta property="'+k+'" content="'+v+'">').join('')+'<meta name="twitter:card" content="summary_large_image"><meta name="description" content="'+text+'">'
const media={'trivia.mp3':'Trivia Groove.mp3','countdown.mp3':'Countdown Thrill.mp3','high-stakes.mp3':'High Stakes.mp3','guia.mp4':'guia.mp4'}
const embed=name=>'data:'+(name.endsWith('4')?'video/mp4':'audio/mpeg')+';base64,'+fs.readFileSync(__dirname+'/'+media[name]).toString('base64')
const source=read('turns.js')+'\n;\n'+['trivia.mp3','countdown.mp3','high-stakes.mp3'].reduce((s,name)=>s.replace('/'+name,embed(name)),read('soundtrack.js'))+'\n;\n'+runtime+'\n;\n'+read('app.js').replace("video.src='/guia.mp4?duelo=3'",()=>"video.src='"+embed('guia.mp4')+"'")
new Function(source)
fs.writeFileSync(__dirname+'/single.js','(()=>{\n'+runtime+'\nwindow.offlineEngine=offlineEngine\n})()')
fs.writeFileSync(__dirname+'/local.html',read('index.html').replace(/<link rel="(?:manifest".*?png|preload".*?crossorigin)"?>/g,'').replace('/favicon.svg','data:image/svg+xml;base64,'+Buffer.from(read('favicon.svg')).toString('base64')).replace('<link rel="stylesheet" href="/studio.css">',()=>'<style>'+read('studio.css').replace('/archivo.woff2',()=>'data:font/woff2;base64,'+fs.readFileSync(__dirname+'/archivo.woff2').toString('base64'))+'</style>').replace('<script src="/turns.js"></script><script src="/soundtrack.js"></script><script src="/app.js"></script>',()=>'<script>'+source+'</script>'))

const revision=require('node:crypto').createHash('sha256').update(read('local.html')).digest('hex').slice(0,12)
fs.writeFileSync(__dirname+'/sw.js',read('sw.js').replace(/jaleoo-local-[a-f0-9]+'/,"jaleoo-local-"+revision+"'"))

// Versión para un alojamiento estático, bajo cualquier ruta y sin servidor de salas.
// Las tres páginas comparten estilos, letra y código: se descargan una vez y las preguntas, solo al jugar.
const relative=text=>text.replace(/(["'(])\/(?=[\w-]+\.(?:js|css|svg|woff2|mp3|mp4)\b)/g,'$1')
const out=(name,text)=>fs.writeFileSync(__dirname+'/web/'+name,relative(text))
fs.rmSync(__dirname+'/web',{recursive:true,force:true})
fs.mkdirSync(__dirname+'/web')
out('index.html',read('index.html')
 .replace(/<link rel="manifest".*?png">/,'<link rel="prefetch" href="/single.js">')
 .replace('<html lang="es">','<html lang="es" data-demo>')
 .replace('href="/local.html"','href="./"')
 .replace('<title>',preview('Jaleoo · Que empiece el lío','Un concurso de la tele para jugar en casa. Nueve pruebas por equipos, gratis y sin registro.')+'<title>'))
out('demo.html',read('demo.html').replace('<title>',preview('Jaleoo · Una partida en un minuto','Mira cómo se juega: la tele y el móvil a la vez, con jugadores simulados.','demo.html')+'<title>'))
out('plato.html',read('plato.html').replace(/^if\(\/.*watch\(\)\r?\nelse .*$/m,''))
for(const name of ['studio.css','turns.js','soundtrack.js','app.js','single.js','tele.js','demo.js','favicon.svg'])out(name,read(name))
for(const name of ['archivo.woff2','compartir.jpg'])fs.copyFileSync(__dirname+'/'+name,__dirname+'/web/'+name)
fs.copyFileSync(__dirname+'/letra/LICENSE',__dirname+'/web/archivo-LICENSE.txt')
for(const name in media)fs.copyFileSync(__dirname+'/'+media[name],__dirname+'/web/'+name)

const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const dir=__dirname+'/web/',read=name=>fs.readFileSync(dir+name,'utf8')
const web=read('index.html')
assert(web.includes('data-demo')&&web.includes('og:image'))
// Funciona bajo cualquier ruta: nada apunta a la raíz y todo lo enlazado existe.
for(const page of ['index.html','demo.html','plato.html','studio.css','app.js','soundtrack.js']){
 const text=read(page)
 assert(!/["'(]\/[\w-]+\.(?:js|css|svg|woff2|mp3|mp4)\b/.test(text),'Ruta absoluta en '+page)
 for(const [,name] of text.matchAll(/["'(]([\w-]+\.(?:js|css|svg|woff2|mp3|mp4|jpg))\b/g))if(name!=='sw.js')assert(fs.existsSync(dir+name),page+' pide '+name)
}
// La portada no descarga las preguntas ni la música hasta que hacen falta.
assert(!web.includes('<script src="single.js"'))
const first=['index.html','studio.css','archivo.woff2','favicon.svg','turns.js','soundtrack.js','app.js'].reduce((n,name)=>n+fs.statSync(dir+name).size,0)
assert(first<350000,'La portada pesa '+first)
// Mismo motor que el servidor, cargado como lo hace el navegador.
const source='(function(window){'+read('single.js')+'})(globalThis);'+['turns.js','soundtrack.js','app.js'].map(read).join('\n;\n')
const els={}
const document={documentElement:{hasAttribute:k=>k==='data-demo',setAttribute(){}},querySelector:k=>els[k]??={classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},querySelector(){}}}
const ctx={document,localStorage:{},location:{protocol:'https:',pathname:'/portfolio/jaleoo/',search:'?modo=otro'},URLSearchParams,performance,clearInterval,setInterval(){},clearTimeout,setTimeout(){},scrollTo(){},assert}
vm.runInNewContext(source+`
assert(offline&&demo)
assert(!app.innerHTML.includes('href="/"'))
assert(!app.innerHTML.includes('data-op="entry"'))
assert(app.innerHTML.includes('Gran Jaleoo'))
for(let i=-1;i<9;i++){
 homeScreen();choose(i)
 assert(!app.innerHTML.includes('data-op="create"'))
 localSetup()
 localStart(i===8?{a:'Ana,Leo,Mar'}:{a:'Ana',b:'Mar'})
 assert.equal(localGame.room.stage,Math.max(0,i))
 assert(!notice.textContent)
}
`,ctx)
console.log('OK: web estática ligera, ruta anidada y 10 inicios locales')

const restricted={...ctx,document:{...document},localStorage:undefined}
vm.runInNewContext(source+`
choose(0);localSetup();localStart({a:'Ana',b:'Luis'})
assert(offlineEngine.temporary())
assert.equal(localGame.room.phase,'ready')
localSync('go');localSync('hit')
assert.equal(state.score,10)
`,restricted)
console.log('OK: partida local con almacenamiento bloqueado')

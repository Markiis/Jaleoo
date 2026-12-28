const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const {spawn}=require('node:child_process'),{once}=require('node:events')
const client=fs.readFileSync(__dirname+'/app.js','utf8')
const ctx={games:['Mímica','Giro clave','La Puja','A ojo'],app:{},screen:'room',connected:true,state:{rev:100},FormData:class extends Array{constructor(){super()}},sync:async(op,x)=>{ctx.sent={op,...x}}}
vm.runInNewContext(client.slice(client.indexOf('function nextLabel('),client.indexOf('function roundBanner('))+client.slice(client.indexOf('app.onsubmit='),client.indexOf('function bidScreen(')),ctx)
const end={mode:-1,stage:2,recap:[],round:3,rounds:3}
assert.equal(ctx.nextLabel(end),'Siguiente · A ojo')
assert.equal(ctx.nextLabel({...end,program:[2,7]}),'Elegir finalistas')
assert.equal(ctx.nextLabel({...end,mode:2}),'Ver clasificación')
assert.equal(ctx.nextLabel({...end,round:2}),'Siguiente ronda')
assert.equal(ctx.nextLabel({...end,recap:null}),'Siguiente turno')
const child=spawn(process.execPath,['server.js'],{cwd:__dirname,env:{...process.env,PORT:'0',JALEOO_TEST:'1'}})
async function run(){
 const url=String((await once(child.stdout,'data'))[0]).trim().split(' ')[1]
 const post=async data=>(await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})).json()
 // Con «nosniff», un script servido como página no se ejecuta.
 for(const file of ['/app.js','/single.js','/turns.js','/soundtrack.js'])assert.match((await fetch(url+file)).headers.get('content-type'),/^text\/javascript/,file)
 const {code,admin}=await post({op:'create',mode:1})
 const users=[]
 for(const team of [0,1])users.push(await post({op:'join',team,name:'P'+team,code}))
 const start=await post({op:'practice',admin,code,rev:users[1].rev})
 const player=start.players.find(p=>p.name===start.active)
 const old=users.find(p=>p.me===start.active).key
 const ticket={op:'ticket',player:player.id,code}
 assert((await post(ticket)).error)
 const {pin}=await post({...ticket,admin})
 assert.match(pin,/^[A-F0-9]{8}$/)
 const back=await post({op:'rejoin',code,pin:pin.toLowerCase()})
 assert.equal(back.me,start.active);assert(back.mine)
 assert.equal(back.players.length,2)
 assert(!(await post({code,key:old})).me)
 assert((await post({op:'rejoin',code,pin})).error)
 const play=await post({op:'go',code,key:back.key,rev:back.rev})
 assert(play.ms>28000&&play.ms<=30000)
 const guess='  pIÑa Y CaFé  '
 ctx.app.onsubmit({preventDefault(){},target:{id:'solve',querySelector:q=>q==='input'?{value:guess}:{}}})
 assert.equal(ctx.sent.guess,guess.trim())
 assert.equal(ctx.sent.op,'solve')
 const data=require('./data'),make=require('./engine')
 const game=make('g',1,{...data,...require('node:crypto'),addresses:()=>[]})
 const r=game.room,send=(op,fields={})=>game.action({op,key:r.active?.key,rev:r.rev,code:'g',...fields},true)
 for(const team of [0,1])send('join',{name:'P'+team,team})
 send('practice');send('go')
 r.panel=['Frase','PIÑA Y CAFÉ']
 send('solve',{guess:ctx.sent.guess});assert.equal(r.score,100)
 assert.equal(r.reason,'solved')
 console.log('OK: reingreso, caducidad por uso, etiquetas y formulario de Giro clave')
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>child.kill())

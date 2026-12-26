const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {spawn}=require('node:child_process'),{once}=require('node:events')
const elements={},events={},document={
 querySelector:n=>elements[n]??={classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},querySelector(){}},
 addEventListener(k,f){events[k]=f},createElement:()=>({}),
 head:{async append(tag){
  try{const source=await (await fetch(url+tag.src)).text();vm.runInContext(source,ctx);tag.onload()}catch(e){tag.onerror()}
 }}
}
const history={state:null,pushState(s){this.state=s},replaceState(s){this.state=s},back(){this.state=null;events.popstate({state:null})}}
let url,server
const ctx=vm.createContext({document,location:{pathname:'/',protocol:'http:',search:''},sessionStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}},localStorage:{},history,URLSearchParams,scrollTo(){},performance,clearInterval,clearTimeout,setInterval(){},setTimeout(){},AbortSignal,fetch:(path,opt)=>fetch(url+path,opt),addEventListener:(k,fn)=>events[k]=fn,confirm:()=>true})
ctx.window=ctx
async function start(port){
 server=spawn(process.execPath,['server.js'],{cwd:__dirname,env:{...process.env,PORT:String(port),JALEOO_TEST:'1'},windowsHide:true})
 const out=String((await once(server.stdout,'data'))[0])
 url=out.match(/http:\/\/127\.0\.0\.1:\d+/)[0]
}
async function stop(){const end=once(server,'exit');server.kill();await end;server=null}
async function test(){
 await start(0)
 const port=new URL(url).port
 vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx)
 const main=elements['#app'],live=elements['.live'],banner=elements['#connection']
 assert.equal(live.textContent,'En línea')
 let button=null
 main.querySelector=q=>q==='footer'?{insertAdjacentHTML(pos,html){
  assert.match(html,/Volver a la sala/)
  button={dataset:{arg:ctx.localStorage.jaleooRecent},remove(){button=null}}
 }}:q.includes('recover')?button:null
 ctx.choose(-1);await ctx.returnHome();await ctx.refreshRecovery()
 assert(!button&&!ctx.localStorage.jaleooRecent)
 ctx.choose(1)
 await main.onclick({target:{closest:()=>({dataset:{op:'create'},textContent:'Crear sala'})}})
 assert.equal(vm.runInContext('state.phase',ctx),'lobby')
 assert(!ctx.localStorage.jaleooRecent)
 await ctx.returnHome();await ctx.refreshRecovery()
 assert(!button)
 const data=await (await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'create',mode:1})})).json()
 ctx.localStorage.jaleooRecent=data.code
 ctx.localStorage['jaleooRoom'+data.code]=JSON.stringify({admin:data.admin,time:Date.now()})
 ctx.homeScreen()
 assert(!button)
 await ctx.refreshRecovery()
 assert(!button&&!ctx.localStorage.jaleooRecent)
 const post=async fields=>(await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:data.code,...fields})})).json()
 let lobby
 for(const team of [0,1])lobby=await post({op:'join',name:'Test'+team,team})
 assert.equal((await post({op:'recoverable',admin:data.admin})).recoverable,false)
 const readyGame=await post({op:'practice',admin:data.admin,rev:lobby.rev})
 assert.equal(readyGame.phase,'ready')
 ctx.sessionStorage['host'+data.code]=data.admin
 await ctx.enterRoom(data.code)
 vm.runInContext("busy=true;polling=true;requestStarted=Date.now()",ctx)
 events.visibilitychange()
 for(let i=0;i<100&&vm.runInContext("busy",ctx);i++)await new Promise(r=>setTimeout(r,10))
 assert(!vm.runInContext("busy",ctx));assert.equal(vm.runInContext("state.phase",ctx),"ready")
 await ctx.returnHome()
 await ctx.refreshRecovery()
 assert.equal(button.dataset.arg,data.code)
 await stop()
 await ctx.checkServer()
 assert(!button)
 assert.equal(ctx.localStorage.jaleooRecent,data.code)
 await start(port)
 await ctx.checkServer()
 assert(!button)
 assert(!ctx.localStorage.jaleooRecent)
 assert(!ctx.localStorage['jaleooRoom'+data.code])
 ctx.choose(6);await ctx.localSetup()
 assert.match(main.innerHTML,/Preparar partida/)
 await ctx.returnHome()
 assert.match(main.innerHTML,/Unirme a una sala/)
 ctx.choose(-1);await ctx.localSetup();history.back()
 assert.match(main.innerHTML,/Gran Jaleoo/)
 ctx.choose(5);await ctx.localSetup();ctx.localStart({a:'Eva',b:'Marcos'})
 assert.doesNotMatch(main.innerHTML,/Volver a la sala/)
 await ctx.returnHome()
 assert.match(main.innerHTML,/Unirme a una sala/)
 await ctx.checkServer();assert.equal(banner.hidden,true)
 await stop();await ctx.checkServer()
 assert.match(banner.textContent,/Servidor desconectado/);assert.equal(banner.hidden,false)
 await start(port);assert.equal(new URL(url).port,port)
 await ctx.checkServer();assert.equal(banner.hidden,true);assert.equal(live.textContent,'En línea')
 ctx.AbortSignal=undefined
 ctx.AbortController=AbortController
 Object.defineProperty(ctx,'sessionStorage',{get(){throw Error('Storage disabled')}})
 ctx.choose(0)
 await main.onclick({target:{closest:()=>({dataset:{op:'create'},textContent:'Crear sala'})}})
 const room=vm.runInContext('code',ctx)
 assert.match(room,/^\d{6}$/)
 const keys={}
 for(let i=0;i<2;i++)keys["P"+i]=(await (await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:room,op:'join',name:'P'+i,team:i})})).json()).key
 await ctx.sync();await ctx.sync('practice')
 assert.equal(vm.runInContext('state.phase',ctx),'ready')
 const ready=vm.runInContext('state',ctx)
 await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:room,op:'go',key:keys[ready.active],rev:ready.rev})})
 await ctx.sync()
 assert.equal(vm.runInContext('state.phase',ctx),'play')
 await stop();await ctx.sync()
 assert.equal(banner.hidden,false)
 assert.match(banner.textContent,/Intentando reconectar/)
 console.log('OK: navegación, motor local, desconexión y reconexión')
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server?.kill())

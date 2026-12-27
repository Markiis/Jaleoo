// Defensas del servidor: redes, nombres, intentos fallidos y límites.
const assert=require('node:assert/strict'),http=require('node:http')
const {spawn}=require('node:child_process'),{once}=require('node:events')
const {local,known,limiter}=require('./guard')
const cards=[{address:'203.0.113.10',netmask:'255.255.255.0'},{address:'127.0.0.1',netmask:'255.0.0.0'}]
// Valen las redes privadas y la propia, aunque use direcciones públicas. Nada de fuera.
for(const ip of ['127.0.0.1','192.168.1.20','10.4.4.4','172.20.10.2','100.101.1.1','203.0.113.77'])assert(local(ip,cards),ip)
for(const ip of ['8.8.8.8','172.32.0.1','203.0.114.1',undefined])assert(!local(ip,cards),String(ip))
for(const h of ['jaleoo.local','localhost:3210','127.0.0.1:3210','203.0.113.10:3210','203-0-113-10.sslip.io:3210'])assert(known(h,cards),h)
for(const h of ['evil.example','jaleoo.local.evil.example','8-8-8-8.sslip.io',undefined])assert(!known(h,cards),String(h))
const l=limiter(2,1000)
l.hit('a','1',0);l.hit('a','1',5);assert(!l.full('a',10));l.hit('a','2',20);assert(l.full('a',30));assert(!l.full('b',30));assert(!l.full('a',2000))

async function main(){
 const proc=spawn(process.execPath,['server.js'],{cwd:__dirname,env:{...process.env,PORT:'0',JALEOO_TEST:'1'},windowsHide:true})
 try{
  const port=String((await once(proc.stdout,'data'))[0]).match(/:(\d+)/)[1]
  const ask=(path,data,headers={})=>new Promise((done,fail)=>{
   const req=http.request({host:'127.0.0.1',port,path,method:data?'POST':'GET',headers:{...data&&{'Content-Type':'application/json'},...headers}},res=>{
    let body='';res.on('data',c=>body+=c).on('end',()=>done({status:res.statusCode,headers:res.headers,body}))
   }).on('error',fail)
   req.end(data&&JSON.stringify(data))
  })
  const api=async data=>JSON.parse((await ask('/api',data)).body)

  assert.equal((await ask('/',null,{host:'evil.example'})).status,403)
  const home=await ask('/')
  assert.equal(home.headers['x-frame-options'],'SAMEORIGIN')
  assert.equal(home.headers['x-content-type-options'],'nosniff')
  // El vídeo de Dale al Play se enmarca desde otro nombre del mismo equipo.
  assert.equal((await ask('/dj')).headers['x-frame-options'],undefined)

  const {code,admin}=await api({op:'create',mode:0})
  let key
  for(let i=1;i<=60;i++){const r=await api({op:'join',code,name:'J'+i});assert(r.key,r.error);key||=r.key}
  assert.match((await api({op:'join',code,name:'Uno más'})).error,/llena/)

  // Solo el anfitrión borra la sala; después no queda nada.
  const other=await api({op:'create',mode:0}),guest=await api({op:'join',code:other.code,name:'Invitado'})
  assert((await api({op:'close',code:other.code,key:guest.key})).error)
  assert.equal((await api({op:'close',code:other.code,admin:other.admin})).closed,true)
  assert.equal((await api({code:other.code,admin:other.admin})).phase,'entry')

  // Una tele abierta en una sala que ya no existe insiste con el mismo código: no es adivinar.
  const wrong=code==='111111'?'222222':'111111'
  for(let i=0;i<60;i++)assert.equal((await api({op:'watch',code:wrong})).phase,'entry')
  assert.equal((await api({op:'watch',code})).phase,'lobby')
  for(let i=0;i<18;i++)assert.equal((await api({op:'watch',code:String(300000+i)===code?'399999':String(300000+i)})).phase,'entry')
  // Bloqueado: ni acierta ni falla quien no tiene llave; jugadores y anfitrión siguen.
  assert.match((await api({op:'watch',code:wrong})).error,/Demasiados/)
  assert.match((await api({op:'watch',code})).error,/Demasiados/)
  assert.match((await ask('/qr?sala='+code+'&ip=127.0.0.1')).body,/Demasiados/)
  assert.equal((await api({code,key})).phase,'lobby')
  assert.equal((await api({code,admin})).phase,'lobby')

  for(let i=2;i<30;i++)assert((await api({op:'create',mode:0})).code)
  assert.match((await api({op:'create',mode:0})).error,/Demasiadas salas/)
  console.log('OK: solo la red de casa, solo sus nombres, intentos y límites')
 }finally{proc.kill()}
}
main().catch(e=>{console.error(e);process.exitCode=1})

// Entrada desde Internet: descarga comprobada, apagada por defecto y sin poderes de anfitrión desde fuera.
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const {spawn}=require('node:child_process'),{once}=require('node:events'),{createHash}=require('node:crypto')
const {download}=require('./tunnel')
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function main(){
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'jaleoo-tunel-'))
 const good=Buffer.from('programa'),want={url:'x',bytes:good.length,sha256:createHash('sha256').update(good).digest('hex')}
 const from=data=>async()=>({ok:true,body:(async function*(){yield data.subarray(0,3);yield data.subarray(3)})()})
 const to=path.join(temp,'bin')
 await assert.rejects(download(()=>{},from(Buffer.from('progranA')),to,want),/no coincide/)
 await assert.rejects(download(()=>{},from(Buffer.from('programa largo')),to,want),/Tamaño/)
 assert(!fs.readdirSync(to).some(f=>!f.endsWith('.tmp')),'un programa alterado no se guarda')
 const steps=[];await download(n=>steps.push(n),from(good),to,want)
 assert.equal(steps.at(-1),100);assert.equal(fs.readdirSync(to).length,1)

 // Un cloudflared de mentira: la dirección lleva el número del puerto que debe publicar.
 const fake=path.join(temp,'falso.js')
 fs.writeFileSync(fake,"const p=process.argv.at(-1).match(/127\\.0\\.0\\.1:(\\d+)$/)[1];console.error('INF |  https://prueba-'+p+'.trycloudflare.com  |');setTimeout(()=>console.error('INF Registered tunnel connection connIndex=0'),200);setInterval(()=>{},1000)")
 const real=fs.readFileSync(fake)
 const proc=spawn(process.execPath,['server.js'],{cwd:__dirname,env:{...process.env,PORT:'0',JALEOO_TEST:'1',JALEOO_TUNNEL:fake},windowsHide:true})
 try{
  const port=String((await once(proc.stdout,'data'))[0]).match(/:(\d+)/)[1]
  const call=(port,path,data,headers={})=>new Promise((done,fail)=>{
   const req=http.request({host:'127.0.0.1',port,path,agent:false,method:data?'POST':'GET',headers:{...data&&{'Content-Type':'application/json'},...headers}},res=>{
    let body='';res.on('data',c=>body+=c).on('end',()=>done({status:res.statusCode,headers:res.headers,body}))
   }).on('error',fail)
   req.end(data&&JSON.stringify(data))
  })
  const home=async data=>JSON.parse((await call(port,'/api',data)).body)
  const a=await home({op:'create',mode:0}),b=await home({op:'create',mode:0}),host={code:a.code,admin:a.admin}
  const ana=await home({op:'join',code:a.code,name:'Ana'})
  assert.equal((await home(host)).net.state,'off')
  // Solo enciende quien creó la sala.
  assert((await home({op:'tunnel',on:true,code:a.code,key:ana.key})).error)
  assert.equal((await home(host)).net.state,'off')
  await home({...host,op:'tunnel',on:true})
  let s;for(let i=0;i<50&&(s=await home(host)).net.state!=='on';i++)await wait(100)
  assert.equal(s.net.state,'on');assert.equal(s.ips[0],s.net.host)
  assert(!(await home({code:b.code,admin:b.admin})).net.host,'la otra sala sigue cerrada')
  const name=s.net.host,gate=name.match(/-(\d+)\./)[1]
  const out=async(data,ip='203.0.113.5',headers={})=>JSON.parse((await call(gate,'/api',data,{host:name,'cf-connecting-ip':ip,...headers})).body)

  assert.equal((await call(gate,'/',null,{host:'127.0.0.1:'+gate})).status,403)
  assert.equal((await call(port,'/',null,{host:name})).status,403,'por la puerta de casa no vale el nombre de fuera')
  const page=await call(gate,'/',null,{host:name});assert.equal(page.status,200);assert.equal(page.headers['x-robots-tag'],'noindex')
  const leo=await out({op:'join',code:a.code,name:'Leo'},undefined,{origin:'https://'+name})
  assert.equal(leo.me,'Leo');assert(leo.lead&&!leo.host&&!leo.net&&!leo.ips)
  assert((await out({op:'join',code:a.code,name:'Eva'},undefined,{origin:'http://'+name})).error)
  assert((await out({op:'join',code:a.code,name:'Eva'},undefined,{origin:'https://evil.example'})).error)
  // Ni con la llave de quien dirige se manda desde fuera, ni se crean salas, ni se ven las que no se han abierto.
  assert.match((await out({op:'create',mode:0})).error,/wifi/)
  const rev=(await home(host)).rev,victim=(await home(host)).players[0].id
  for(const op of ['remove','shuffle','close','tunnel'])assert((await out({...host,op,id:victim,rev})).error||(await out({...host,op,id:victim,rev})).phase==='lobby',op)
  s=await home(host);assert.equal(s.players.length,2);assert.equal(s.net.state,'on')
  assert(!(await out(host)).host)
  assert.equal((await out({code:b.code,admin:b.admin})).phase,'entry')
  assert.equal((await out({op:'watch',code:a.code})).phase,'lobby')
  assert.match((await call(gate,'/qr?sala='+a.code+'&ip='+name,null,{host:name})).body,/^<svg/)
  assert.match((await call(gate,'/qr?sala='+b.code+'&ip='+name,null,{host:name})).body,/error/)
  assert.match((await call(port,'/qr?sala='+b.code+'&ip='+name)).body,/error/)
  // Adivinar códigos bloquea a esa dirección (o a su red IPv6), no a las demás.
  for(let i=0;i<20;i++)await out({op:'watch',code:String(100000+i)},'2001:db8:1:2::'+i)
  assert.match((await out({op:'watch',code:a.code},'2001:db8:1:2::ffff')).error,/Demasiados/)
  assert.equal((await out({op:'watch',code:a.code},'198.51.100.7')).phase,'lobby')
  assert.equal((await home({op:'watch',code:a.code})).phase,'lobby')

  await home({...host,op:'tunnel',on:false})
  fs.writeFileSync(fake,"console.error('quick tunnel provisioning failed with status 429');process.exitCode=1")
  await home({...host,op:'tunnel',on:true})
  for(let i=0;i<50&&(s=await home(host)).net.state==='starting';i++)await wait(100)
  assert.equal(s.net.state,'busy');fs.writeFileSync(fake,real)
  await home({...host,op:'tunnel',on:false})
  s=await home(host);assert.equal(s.net.state,'off');assert(!s.ips.includes(name))
  await assert.rejects(call(gate,'/',null,{host:name}))
  // Borrar la última sala abierta también cierra la entrada.
  await home({...host,op:'tunnel',on:true})
  for(let i=0;i<50&&(s=await home(host)).net.state!=='on';i++)await wait(100)
  const again=s.net.host.match(/-(\d+)\./)[1]
  await home({...host,op:'close'})
  assert.equal(JSON.parse((await call(again,'/api',{code:a.code,key:leo.key},{host:s.net.host})).body).phase,'entry','los móviles de fuera se enteran')
  await wait(5600);await assert.rejects(call(again,'/',null,{host:s.net.host}))
  console.log('OK: entrada desde Internet comprobada, limitada y apagable')
 }finally{proc.kill();fs.rmSync(temp,{recursive:true,force:true})}
}
main().catch(e=>{console.error(e);process.exitCode=1})

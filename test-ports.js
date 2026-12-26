const {spawn}=require('node:child_process')
const assert=require('node:assert/strict')
const children=[]
async function launch(){
 const child=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:'3210',JALEOO_TEST:'1'},stdio:['ignore','pipe','inherit']})
 children.push(child)
 const url=await new Promise((resolve,reject)=>{
 child.once('exit',()=>reject(Error('Inicio fallido')))
 child.stdout.once('data',data=>resolve(data.toString().trim().split(' ')[1]))
 })
 const r=await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'create',mode:-1})})
 const view=await r.json()
 assert(view.host,JSON.stringify(view))
 assert.equal(view.phase,'lobby')
 assert.equal((await fetch(url)).status,200)
 if(view.ips.length)assert((await (await fetch(url+'/qr?ip='+view.ips[0]+'&sala='+view.code)).text()).includes('<svg'))
 console.log(url,'OK')
 return url
}
async function run(){
 const first=await launch(),second=await launch()
 assert.notEqual(first,second)
 assert.equal((await fetch(first)).status,200)
}
const timer=setTimeout(()=>{children.forEach(c=>c.kill());process.exit(1)},12000)
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{clearTimeout(timer);children.forEach(c=>c.kill())})


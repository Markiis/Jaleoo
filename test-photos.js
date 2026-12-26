const assert=require('node:assert/strict'),{once}=require('node:events')
const child=require('child_process').spawn(process.execPath,['server.js'],{env:{...process.env,PORT:'0',JALEOO_TEST:'1'}})
async function test(){
 const url=String((await once(child.stdout,'data'))[0]).trim().split(' ')[1]
 const post=async data=>(await fetch(url+(data.photo?'/api/foto':'/api'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})).json()
 const {code,admin}=await post({op:'create',mode:1})
 const join={op:'join',code,name:'Ana',team:0}
 assert((await post({...join,photo:'invalid'})).error)
 const photo=Buffer.alloc(128*128*3,42).toString('base64')
 const a=await post({...join,photo,admin})
 assert(a.me==='Ana'&&a.host&&!JSON.stringify(a).includes(photo))
 const b=await post({...join,name:'Luis',team:1})
 assert(!b.players[1].photo)
 const watch=await post({op:'watch',code})
 assert.deepEqual(watch.photos,[{name:'Ana',photo:a.players[0].photo}])
 const link=url+'/foto?sala='+code+'&id='+a.players[0].photo
 const r=await fetch(link),png=Buffer.from(await r.arrayBuffer())
 assert.equal(r.headers.get('content-type'),'image/png')
 assert.equal(png.readUInt32BE(16),128)
 assert.equal(require('node:zlib').inflateSync(png.subarray(41,41+png.readUInt32BE(33))).length,128*385)
 assert.equal((await fetch(link.replace(code,'000000'))).status,404)
 await post({code,op:'leave',key:a.key})
 assert.equal((await fetch(link)).status,404)
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>child.kill())

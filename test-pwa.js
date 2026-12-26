const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const read=name=>fs.readFileSync(__dirname+'/'+name)
const manifest=JSON.parse(read('manifest.webmanifest'))
assert.equal(manifest.display,'standalone')
for(const icon of manifest.icons){
 const png=read(icon.src.slice(1))
 const n=parseInt(icon.sizes)
 assert.equal(png.readUInt32BE(16),n);assert.equal(png.readUInt32BE(20),n)
}
const origin='http://127.0.0.1:3210',events={},entries=new Map()
const cache={
 addAll:urls=>urls.forEach(u=>entries.set(u,read(u.slice(1)))),
 match:path=>entries.get(path)
}
const ctx={URL,Response,location:{origin},fetch:async()=>{throw Error('offline')},
 caches:{open:async()=>cache,keys:async()=>[]},
 self:{addEventListener:(k,fn)=>events[k]=fn,skipWaiting(){},clients:{claim(){}}}}
vm.runInNewContext(read('sw.js').toString(),ctx)
function simulate(event,req){
 let result
 events[event]({request:req,waitUntil:p=>result=p,respondWith:p=>result=p})
 return result
}
async function test(){
 await simulate('install');await simulate('activate')
 const get=(path,method='GET')=>simulate('fetch',{url:origin+path,method,mode:'navigate'})
 assert.equal((await get('/')).headers.get('location'),origin+'/local.html')
 assert.deepEqual(await get('/local.html'),read('local.html'))
 assert.equal(get('/api','POST'),undefined)
 for(const path of ['/qr','/health','/?sala=123456','/api'])assert.equal(get(path),undefined)
 assert.equal(entries.size,3)
 console.log('OK: manifiesto, iconos, acceso local sin red y exclusión de salas')
}
test().catch(e=>{console.error(e);process.exitCode=1})

const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const els={},ctx={document:{querySelector:n=>els[n]??={classList:{remove(){}}}},location:{pathname:'/',search:'',port:'3210'},sessionStorage:{},URLSearchParams,scrollTo(){},clearInterval(){},setInterval(){}}
vm.runInNewContext(fs.readFileSync('app.js','utf8').split('sync();setInterval')[0],ctx)
for(const n of [0,1,2,1,0]){
ctx.draw({host:true,scores:[0,0],phase:'lobby',names:['A','B'],code:'123456',ips:[],players:Array.from({length:n},(_,i)=>({name:'P'+i,team:i,id:i}))})
const button=els['#app'].innerHTML.match(/<button[^>]*data-op="shuffle"[^>]*>/)[0]
assert.equal(button.includes('disabled'),n===0)
console.log(n,button)
}


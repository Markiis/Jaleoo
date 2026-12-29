const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let reduced=false,tones=0,moves=0
class AudioContext{
 currentTime=0
 createOscillator(){return {frequency:{},connect(){},start(){tones++},stop(){}}}
 createGain(){return {connect(){},gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}}}}
}
const els={},document={querySelector:n=>els[n]??={classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},querySelector(){return n==='#show-ident'?this:undefined},animate(){moves++;return {cancel(){}}}}}
const ctx={document,location:{pathname:'/',protocol:'http:',search:''},sessionStorage:{},localStorage:{},window:{AudioContext,matchMedia:()=>({matches:reduced})},AudioContext,URLSearchParams,scrollTo(){},performance,clearInterval,clearTimeout,setInterval(){},setTimeout(){},assert,els,console}
vm.runInNewContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx)
const root=els['#app']
function click(op,arg=''){return root.onclick({target:{closest:()=>({dataset:{op,arg},textContent:op})}})}
async function test(){
 assert(root.innerHTML.includes('Gran Jaleoo'))
 await click('catalog')
 assert.equal((root.innerHTML.match(/class="glyph"/g)||[]).length,10)
 assert.equal(new Set(root.innerHTML.match(/<svg class="glyph".*?<\/svg>/g)).size,10)
 assert(tones>0&&moves>1)
 const initial=tones,animation=moves
 els['#mixer'].onclick()
 reduced=true
 els['#movement'].value='auto';els['#movement'].onchange()
 for(let i=0;i<10;i++){
  await click('choose',String(i))
  assert(root.innerHTML.includes('Crear sala')&&root.innerHTML.includes('Unirme a una sala'))
  await click('catalog')
 }
 assert.equal(tones,initial);assert.equal(moves,animation)
 assert.equal(ctx.localStorage.jaleooAudio,'off')
 els['#mixer'].onclick()
 assert(tones>initial)
 console.log('OK: 10 iconos distintos, 10 accesos, audio, silencio y movimiento reducido')
}
test().catch(e=>{console.error(e);process.exitCode=1})

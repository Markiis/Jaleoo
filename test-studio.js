const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const els={}
const ctx={window:{},document:{body:{classList:{toggle(){}}},getElementById:id=>id==='memorize'?null:els[id]??={}},location:{search:'?sala=123456'},URLSearchParams,performance,matchMedia:()=>({matches:true}),setInterval(){},clearInterval(){}}
vm.runInNewContext(fs.readFileSync(__dirname+'/plato.html','utf8').split('<script>')[1].split('async function watch')[0]+';this.escapeText=esc',ctx)
function verify(s){
 ctx.render(s)
 const html=els.stage.innerHTML
 assert(html&&!html.includes('undefined')&&!html.includes('NaN'),JSON.stringify([s.phase,s.stage,html]))
 if(s.live){
  assert(['play','summary'].includes(s.phase))
  assert(!s.recap&&!s.roundResult)
  assert(Object.keys(s.live).every(k=>['saved','selected','number','mark','letter'].includes(k)))
  if(s.live.selected!=null)assert([6,7].includes(s.stage))
  assert(html.includes('liveAnswer'))
 }
 if(s.recap?.length){
  assert(['done','summary'].includes(s.phase))
  assert(els.facts.innerHTML.includes(ctx.escapeText(s.recap[0].solution)))
  if(s.stage===3)assert(s.recap[0].estimates.length===2)
  if(s.roundResult)assert(html.includes('podium'))
 }
}
module.exports=verify
const base={stage:6,mode:6,phase:'play',side:0,active:'Ana',names:['Azul','Coral'],scores:[0,0],question:2,clue:'🌞'}
verify({...base,live:{number:1,selected:'<b>Prueba</b>'}})
assert(els.stage.innerHTML.includes('&lt;b&gt;Prueba'))
verify({...base,stage:9,phase:'empty'})
const server=fs.readFileSync(__dirname+'/tele.js','utf8')
vm.runInNewContext(server.slice(server.indexOf('function studioLive'),server.indexOf('function studioResult')),ctx)
const g={q:'B',answer:'secreto',options:['a','b'],log:[{question:'A',number:1,selected:'secreto'}]}
const live=i=>ctx.studioLive({extra:{g}},{...base,stage:i})
assert(!live(6).selected)
g.log[0].selected='respuesta anterior'
assert.equal(live(7).selected,'respuesta anterior')
assert(!live(5).selected)
g.tie=true;assert(!live(7).selected)
// El plató abierto en el navegador de quien dirige o juega hace avanzar la partida; en cualquier otro solo mira.
const turnEnd={...base,phase:'summary',points:[10,0],round:1,rounds:2}
ctx.render(turnEnd);assert(els.next.hidden&&els.back.hidden)
ctx.localStorage={jaleooRoom123456:JSON.stringify({admin:'llave',key:'silla',me:'Ana'})}
ctx.render({...turnEnd,round:2});assert(!els.next.hidden&&!els.back.hidden)
ctx.render(base);assert(els.next.hidden&&!els.back.hidden)
ctx.render({phase:'debate',stage:8,mode:8,names:base.names,scores:[0,0],count:4});assert(!els.next.hidden&&els.next.textContent==='Ir a la votación')
ctx.render({...base,stage:5,phase:'ready',memoryGuide:'x',boardType:'y'});assert(!els.next.hidden&&els.next.textContent.startsWith('Memorizar'))
ctx.render({...base,stage:5,phase:'ready',memoryGuide:'x',boardType:'y',active:'Leo'});assert(els.next.hidden)
ctx.render({...turnEnd,round:2,rounds:3})
const sent=[]
ctx.AbortSignal={timeout(){}}
ctx.fetch=async(url,o)=>{sent.push(JSON.parse(o.body));return {json:async()=>({lead:true,phase:'summary',rev:7})}}
els.next.onclick().then(()=>{
 assert.deepEqual(sent,[{code:'123456',admin:'llave',key:'silla'},{code:'123456',admin:'llave',key:'silla',rev:7,op:'next'}])
 console.log('OK: se avanza desde el plató')
})

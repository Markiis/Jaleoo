// La partida de muestra llega al final con el motor real y sin pantallas, y los premios cuadran.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
let now=1e12
const box=()=>({textContent:'',value:'',style:{},addEventListener(){}})
const parts={},phone={},tv={},drawn=[],shown=[]
class Clock extends Date{static now(){return now}}
const runtime={window:{},localStorage:{},Date:Clock,console}
vm.runInNewContext(fs.readFileSync(__dirname+'/single.js','utf8'),runtime)
Object.assign(phone,{draw:s=>drawn.push(s),clockFace(){},document:{querySelector:()=>null}})
tv.render=s=>shown.push(s)
const context={offlineEngine:runtime.window.offlineEngine,document:{querySelector:k=>parts[k]??=box(),querySelectorAll:k=>k==='iframe'?[{contentWindow:tv},{contentWindow:phone}]:[]},window:{addEventListener(){}},Date:Clock,performance:{now:()=>now},setTimeout:(f,ms)=>{now+=ms;setImmediate(f)},console:{error(e){throw e}}}
vm.runInNewContext(fs.readFileSync(__dirname+'/tele.js','utf8')+fs.readFileSync(__dirname+'/demo.js','utf8')+';this.play=play;this.current=()=>room',context)
async function main(){
 for(let n=0;n<15;n++){
  drawn.length=shown.length=0
  const start=now
  await context.play()
  const last=drawn[drawn.length-1],room=context.current()
  assert.equal(last.phase,'done')
  assert(now-start<90000,'La muestra debe durar alrededor de un minuto')
  assert.deepEqual([...new Set(shown.map(s=>s.stage).filter(Number.isInteger))],[1,5,6,7])
  // El tablero de Testigo solo sale en la tele.
  assert(shown.some(s=>s.phase==='observe'&&s.board)&&!drawn.some(s=>s.scene))
  // Cada punto del marcador tiene autor.
  const points=Object.values(room.honours).flatMap(by=>Object.values(by)).reduce((a,b)=>a+b,0)
  assert.equal(points,room.scores[0]+room.scores[1])
  assert.equal(last.honours.prizes.length,4)
  const names=room.players.map(p=>p.name)
  assert(last.honours.star.names.length&&last.honours.star.names.every(name=>names.includes(name)))
  assert.deepEqual([...shown[shown.length-1].star],[...last.honours.star.names])
 }
 assert(!runtime.localStorage.jaleooHistory,'La muestra no gasta preguntas')
 console.log('OK: 15 partidas de muestra completas y premios correctos')
}
main().catch(e=>{console.error(e);process.exit(1)})

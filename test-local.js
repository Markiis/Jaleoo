const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const els={},document={querySelector:n=>els[n]??={classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},querySelector(){}}}
const ctx={localStorage:{},document,location:{pathname:'/local.html',protocol:'file:',search:''},sessionStorage:{},URLSearchParams,scrollTo(){},performance,clearInterval,clearTimeout,setInterval(){},setTimeout(){},assert,els,console}
const source=fs.readFileSync(__dirname+'/local.html','utf8').split('<script>')[1].split('</script>')[0]
vm.runInNewContext(source+`
let breaks=0;const actualMotion=animateIn;animateIn=k=>{if(k==="ident")breaks++;actualMotion(k)}
for(const m of [0,1,2,3,4,5,6,7,8,-1]){
 breaks=0;homeScreen();choose(m);localSetup();localStart(m===8?{a:'A,B,C'}:{a:'A',b:'B'})
 const r=localGame.room
 let count=0
 while(r.phase!=='done'&&++count<400){
  if(r.phase==='play')assert(!/¡Acierto!|¡Fallo!/.test(app.innerHTML),m)
  const g=r.extra?.g
  if(r.phase==='summary'||r.phase==='debate')localSync('next')
  else if(r.phase==='select')localSync('select',{p0:r.teams[0][0].id,p1:r.teams[1][0].id})
  else if(r.phase==='roles'||r.phase==='vote'){
   localSync('reveal')
   if(r.phase==='roles')localSync('seen');else localSync('vote',{id:state.voters[0].id})
  }
  else if(r.phase==='bid'){if(!localReveal)localSync('reveal');localSync('bid',{id:12})}
  else if(r.phase==='ready'){
   if(r.stage===5){
    assert(state.memoryGuide&&app.innerHTML.includes(state.memoryGuide))
    assert(!state.scene&&!state.ms&&!state.q&&!state.options)
    assert(app.innerHTML.includes('Memorizar · 20 s'))
   }
   localSync('go');const limit=[90,30,120,45,60,20,75,120][r.stage];assert(state.ms<=limit*1000&&state.ms>limit*1000-1000,r.stage+' '+state.ms)}
  else if(r.phase==='observe'){assert.equal(state.scene.length,12);r.end=Date.now()-1;localSync();assert(state.ms>89000&&state.ms<=90000)}
  else if(r.stage===0||r.stage===2)localSync(r.stage===2&&r.game.a.side?'skip':'hit')
  else if(r.stage===1)localSync('solve',{guess:r.side?'ZZZZZZZZZZZZZZZ':r.panel[1]})
  else if(r.stage===3)localSync('answer',{guess:g.item.grams})
  else if(r.stage===4)localSync('answer',{guess:g.answer})
  else localSync('answer',{id:(g.options.indexOf(g.answer)+(g.tie&&r.side===1?1:0))%4})
  assert(!notice.textContent,notice.textContent)
 }
 assert.equal(r.phase,'done');assert.equal(breaks,m===-1?7:0)
 if(m===-1)assert.equal(Math.max(...r.scores),1000)
 console.log('OK',m,r.scores)
 if(m!==-1){localSync('repeat');assert.notEqual(r.phase,'done')}
}
`,ctx)

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const make=require('./engine'),library=require('./variety')()
const deps={...require('node:crypto'),...require('./data'),addresses:()=>[],library,auction:require('./auction')}
const text=fs.readFileSync(__dirname+'/app.js','utf8')
const ctx={face:()=>'',games:Array(9).fill('test'),esc:s=>s,btn:()=>''}
for(const name of ['progressStrip','extraUI'])vm.runInNewContext(text.match(new RegExp('function '+name+'\\([^]*?\\n}'))[0],ctx)
const themes=new Map()
for(let n=0;n<400;n++){
 const {room:r,action,view}=make('room'+n,6,deps)
 const send=(op,fields={})=>action({code:r.code,rev:r.rev,op,key:r.active?.key,...fields},true)
 send('join',{name:'Azul',team:0});send('join',{name:'Coral',team:1});send('practice')
 for(let turn=0;turn<2;turn++){
  send('go')
  const seen=new Set(),end=r.end
  for(let i=0;i<5;i++){
   const v=view(false,r.active.key,r.code)
   assert.equal(v.progress.length,i)
   assert.equal(r.end,end)
   assert(!seen.has(v.theme));seen.add(v.theme)
   if(!themes.has(v.theme))themes.set(v.theme,new Set())
   themes.get(v.theme).add(v.q)
   assert.equal(new Set(v.options).size,4)
   const html=ctx.extraUI(v)
   assert(html.includes(v.theme)&&html.includes(v.q))
   assert(!/¡Acierto!|¡Fallo!|· Fallo|· Acierto|Pasaste/.test(html))
   const id=v.options.indexOf(r.extra.g.answer)
   assert(id>=0)
   if(i===2)send('skip')
   else send('answer',{id:i===1?(id+1)%4:id})
  }
  assert.equal(r.score,60);send('next')
 }
}
console.log(Array.from(themes,([k,v])=>[k,v.size]))
assert.equal(themes.size,35)
assert.equal([...themes.values()].reduce((s,x)=>s+x.size,0),1140)

assert.equal(new Set([...themes.values()].flatMap(s=>[...s])).size,1140)

const assert=require('node:assert/strict')
const hints=require('./pistas-musica.json')
for(const [id,title] of require('./canciones.json'))assert(hints[id]&&hints[id]!==title)
for(const [level,points] of [[1,[40,30]],[2,[25,20]],[3,[15,10]]]){
 for(const rebound of [0,1]){
  const r={teams:[[{key:'A'},{key:'a'}],[{key:'B'},{key:'b'}]],rounds:1,scores:[0,0],rev:0}
  const m=require('./music')(r,null,{shuffle:x=>x,randomInt:()=>0,library:{},honour(){},check:assert})
  const act=(op,key,id)=>m.act({op,key,id},false)
  const vote=id=>{act('voteDJ','A',id)}
  r.end=1;m.tick()
  for(let n=0;n<=level;n++){
   if(n<2)act('playingDJ','A')
   act('buzzDJ','a');if(n<2){r.end=1;m.tick()}
   if(n===level)assert.throws(()=>act('voteDJ','A',100))
   if(n===level&&!rebound){vote(points[0]);break}
   vote(0);vote(n===level?points[1]:0)
   if(n<level){
    // Aviso antes de cada pista: sin texto y sin pulsador.
    assert.equal(r.phase,'hintDJ');assert(!m.project({},null).hintText)
    assert.throws(()=>act('buzzDJ','a'));r.end=1;m.tick()
   }
  }
  assert.equal(r.phase,'celebrateDJ');act('skipSongDJ','A')
  assert.equal(r.phase,'summary')
  assert.equal(m.g.points[rebound],points[rebound])
 }
}
{
 // Adelantar el fragmento: solo el DJ que reproduce, antes de pulsar, y sin gastar el turno.
 const r={teams:[[{key:'A'},{key:'a'}],[{key:'B'},{key:'b'}]],rounds:1,scores:[0,0],rev:0}
 const m=require('./music')(r,null,{shuffle:x=>x,randomInt:()=>0,library:{},honour(){},check:assert})
 const act=(op,key)=>m.act({op,key},false),start=()=>m.project({},r.teams[0][0]).start
 r.end=1;m.tick();const from=start();act('playingDJ','A')
 assert.throws(()=>act('laterDJ','a'));act('laterDJ','A')
 assert.equal(r.phase,'cueDJ');assert.equal(start(),from+15);assert.equal(m.g.hint,0)
 // Dos adelantos en la estrofa y uno en el estribillo, que puede estar cerca del final.
 act('playingDJ','A');act('laterDJ','A');act('playingDJ','A');assert.throws(()=>act('laterDJ','A'))
 r.end=1;m.tick();r.end=1;m.tick();act('playingDJ','A');act('laterDJ','A');act('playingDJ','A');assert.throws(()=>act('laterDJ','A'))
 act('buzzDJ','a');assert.throws(()=>act('laterDJ','A'))
}
{
 // Dos por equipo: en la segunda vuelta nadie repite rival.
 const r={teams:[[{key:'A'},{key:'a'}],[{key:'B'},{key:'b'}]],rounds:2,scores:[0,0],rev:0},pairs=new Set()
 const m=require('./music')(r,null,{shuffle:x=>x,randomInt:()=>0,library:{},honour(){},check:assert,advance(){}})
 for(let i=0;i<4;i++){pairs.add(m.g.reps.map(p=>p.key).join());r.phase='summary';m.act({op:'next'},true,true)}
 assert.equal(pairs.size,4)
}
// Draw every track and verify both private and public clues.
{
 const songs=require('./canciones.json')
 const norm=s=>s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'')
 assert.equal(songs.length,1022)
 assert.equal(new Set(songs.map(x=>norm(x[1]))).size,songs.length)
 for(const [,t,,verse,chorus] of songs)assert(Number.isInteger(verse)&&Number.isInteger(chorus)&&verse>=0&&chorus>=0&&Math.abs(verse-chorus)>=8,'Inicios de '+t)
 assert.deepEqual(Object.keys(hints).sort(),songs.map(x=>x[0]).sort())
 const r={teams:[[{key:'A'},{key:'a'}],[{key:'B'},{key:'b'}]],rounds:1,scores:[0,0],rev:0}
 const m=require('./music')(r,null,{shuffle:x=>x.slice(),randomInt:()=>0,library:{},honour(){},check:assert})
 const seen=new Set()
 for(let i=0;i<songs.length;i++){
  const [id,t,a]=m.g.song
  assert(!seen.has(id));seen.add(id)
  assert(!/[\uFFFD]/.test(t+a+hints[id]))
  assert(hints[id].length>=5&&norm(hints[id])!==norm(t))
  m.g.hint=2
  const audience=m.project({},null)
  assert.equal(audience.hintText,hints[id])
  assert(!audience.title&&!audience.video&&!audience.artist)
  m.g.hint=3
  assert(m.project({},null).hintText.includes('.'))
  m.g.hint=0;r.phase='cueDJ'
  if(i<songs.length-1)m.act({op:'changeDJ'},true)
 }
 console.log('OK: 1022 canciones sin repetir y pistas públicas')
}

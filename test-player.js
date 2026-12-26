const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const read=file=>fs.readFileSync(__dirname+'/'+file,'utf8')
const parent={postMessage(m){messages.push(m)}},messages=[],listeners={}
const location={origin:'http://127.0.0.1:3210',hash:'#abcdefghijk'}
let paused=0,events
let delay,plays=0
const frame={setTimeout(fn,ms){delay=ms;return 1},clearTimeout(){},parent,location,document:{addEventListener(k,f){listeners[k]=f}},addEventListener(k,f){listeners[k]=f},
 YT:{Player:function(id,config){events=config.events;this.playVideo=()=>plays++;this.pauseVideo=()=>paused++}}}
vm.runInNewContext(read('dj.html').split('<script>')[1].split('</script>')[0],frame)
frame.onYouTubeIframeAPIReady()
assert.equal(messages.shift().dj,'loaded')
events.onStateChange({data:1})
assert.equal(messages[0].dj,'playing')
listeners.message({origin:location.origin,source:parent,data:'pause'})
assert.equal(paused,1);assert.equal(delay,10000)
listeners.message({origin:location.origin,source:parent,data:'celebrate'})
assert.equal(plays,1);assert.equal(delay,30000)
events.onError({data:150})
assert.equal(messages[1].dj,'error');assert.equal(messages[1].code,150)
const client=read('app.js'),state={phase:'cueDJ',video:'abcdefghijk',rev:42}
let notify,op,source={postMessage:(v)=>{assert.equal(v,'pause');paused++}}
const ui={location,state,window:{addEventListener(k,f){notify=f}},esc:String,btn:(op,label)=>label,
 document:{querySelector(k){return k==='#djFrame'?{contentWindow:source,getAttribute:()=>'/dj#abcdefghijk'}:{}}},
 sync:(v)=>op=v}
vm.runInNewContext(client.slice(client.indexOf('function musicUI'),client.indexOf('function draw(s)')),ui)
notify({source,origin:location.origin,data:messages[0]})
assert.equal(op,'playingDJ')
assert(!ui.keepPlayer({phase:'replyDJ'}))
assert.equal(paused,2)
{
 // Pulsar ▶ antes de que YouTube esté listo no pierde la orden, y solo se cumple una vez.
 const sent=[],text={},original=ui.document
 const early={dataset:{wanted:'1'},contentWindow:{postMessage:m=>sent.push(m)}}
 ui.document={querySelector:k=>k==='#djFrame'?early:text}
 const ready={source:early.contentWindow,data:{id:'abcdefghijk',dj:'ready'}}
 notify(ready);notify(ready)
 assert.deepEqual(sent,['start'])
 ui.document=original
}
const v={phase:'replyDJ',reps:['Ana','Luis'],names:['Azul','Coral'],side:0,rep:1,dj:-1}
assert(ui.musicUI(v).includes('Espera al rebote'))
assert(ui.musicUI({...v,side:1,bounce:true}).includes('¡A cantar!'))
assert(!ui.musicUI({...v,phase:'listenDJ'}).includes('¡La sé!'))
assert(ui.musicUI({...v,phase:'listenDJ',side:null}).includes('¡La sé!'))
assert(!ui.musicUI({...v,phase:'listenDJ',rep:-1}).includes('¡La sé!'))
new Function(read('plato.html').split('<script>')[1].split('</script>')[0])
console.log('OK: reproductor simulado, inicio, pausa, error y estados de los pulsadores')

const notice={dataset:{}},result={dataset:{}}
ui.document.querySelector=k=>k==='#djFrame'?{contentWindow:source}:k==='#djNotice'?notice:result
ui.performance=performance
ui.requestSignal=()=>undefined
op=null
vm.runInNewContext('rehearsing=true',ui)
notify({source,origin:location.origin,data:{id:'kJQP7kiw5Fk',dj:'playing'}})
assert.equal(op,null)
assert.equal(notice.dataset.played,'1')
ui.fetch=async (url,opts)=>{assert.equal(url,'/health');assert.equal(opts.method,'HEAD');return {status:204}}
ui.checkBuzz().then(async()=>{
 assert.match(result.textContent,/Pulsador activo/)
 assert.equal(paused,3)
 ui.fetch=async()=>({status:503})
 await ui.checkBuzz()
 assert.match(result.textContent,/no responde/)
 assert.equal(op,null)
})

{
 // Solo las IP numéricas cambian de nombre; el juego conserva el mismo reproductor.
 const at=(hostname,port='3210')=>{ui.location={hostname,port};return ui.djHost()}
 assert.equal(at('192.168.1.50'),'http://192-168-1-50.sslip.io:3210')
 assert.equal(at('127.0.0.1'),'http://localhost:3210')
 assert.equal(at('localhost'),'')
 ui.location=location
}
{
 const original=ui.document
 const actions=[],controls={},heading={}
 const frame={dataset:{},getAttribute:()=>'http://192-168-1-50.sslip.io:3210/dj#abcdefghijk:37',contentWindow:{postMessage:m=>actions.push(m)}}
 ui.document={querySelector:k=>({'#djFrame':frame,'#djControls':controls,'#djHeading':heading})[k]}
 const dj={...v,rep:-1,dj:0,loader:0,video:'abcdefghijk',start:37,phase:'listenDJ'}
 assert(!ui.keepPlayer({...dj,start:80}));actions.length=0
 assert(ui.keepPlayer(dj));assert.deepEqual(actions,[])
 assert(ui.keepPlayer({...dj,phase:'replyDJ'}));assert.deepEqual(actions,['pause'])
 assert(controls.innerHTML.includes('Acierto'))
 assert(ui.keepPlayer({...dj,phase:'celebrateDJ'}));assert.deepEqual(actions,['pause','celebrate'])
 assert(controls.innerHTML.includes('Pasar canción'))
 ui.document=original
}

{
 let stop,interval,paused=false
 const audio={pause(){paused=true}},input={},received=[]
 vm.runInNewContext(read('dj.html').split('<script>')[1].split('</script>')[0],{parent:{postMessage:v=>received.push(v.dj)},location,document:{getElementById:id=>({localTrack:audio,audioFile:input}[id]),addEventListener(){}},addEventListener(){},setTimeout(fn,ms){stop=fn;interval=ms;return 1},clearTimeout(){},URL:{createObjectURL:()=> 'blob:test'}})
 input.onchange({target:{files:[{}]}})
 audio.onloadedmetadata();audio.onplaying()
 assert.deepEqual(received,['loaded','ready','playing']);assert.equal(interval,10000);assert(!paused);stop();assert(paused)
}

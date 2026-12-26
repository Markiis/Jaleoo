const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const script=fs.readFileSync(__dirname+'/soundtrack.js','utf8')
async function setup(tv=false,blocked=false){
 const el={},events={},levels=[],sources=[],ramps=[]
 let schedule
 const param={cancelScheduledValues(){},linearRampToValueAtTime(v,t){ramps.push([v,t])},value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(v){levels.push(v)}}
 function node(){return {connect(){},disconnect(){},start(t){sources.push(this.buffer?.id||t)},stop(){},frequency:param,Q:{},gain:{...param}}}
 class AudioContext{
  currentTime=0;sampleRate=44100;state=blocked?'suspended':'running'
  resume(){if(!blocked)this.state='running';return Promise.resolve()}
  decodeAudioData(id,resolve){resolve({id,duration:150})}
  createBuffer(){return {getChannelData:()=>new Float32Array(400)}}
  createGain=node;createOscillator=node;createBiquadFilter=node;createBufferSource=node
 }
 const document={addEventListener:(k,f)=>events[k]=f,getElementById:id=>id==='stage'&&!tv?null:el[id]??={setAttribute(){}}}
 const window={AudioContext,addEventListener(){}}
 const localStorage={}
 vm.runInNewContext(script,{fetch:async id=>({ok:true,arrayBuffer:async()=>id}),setTimeout:()=>1,clearTimeout(){},localStorage,document,window,setInterval:f=>{schedule=f;return 1},clearInterval(){schedule=null}})
 if(blocked){
  assert.equal(sources.length,0)
  assert(!schedule)
  blocked=false
  events.pointerup()
 }
 await new Promise(setImmediate);assert.equal(sources[0],"/trivia.mp3")
 const audio=window.JaleooSound
 assert(levels.at(-1)>0&&sources.length>0)
 audio.scene({phase:'play',stage:4,ms:60000})
 audio.tick(16000);assert.equal(sources.length,1)
 audio.tick(15000);await new Promise(setImmediate)
 assert.equal(sources.at(-1),'/countdown.mp3')
 audio.scene({phase:'play',stage:7,ms:120000})
 await new Promise(setImmediate)
 assert.equal(sources.at(-1),'/high-stakes.mp3')
 audio.tick(14000)
 audio.scene({phase:'play',stage:7,ms:12000,tie:true})
 assert.equal(ramps.at(-1)[0],1)
 audio.scene({phase:'menu'})
 el.musicVolume.value='65';el.musicVolume.oninput()
 el.musicMute.onclick();assert.equal(levels.at(-1),0)
 el.musicMute.onclick();assert.equal(el.musicVolume.value,65)
 document.hidden=true;events.visibilitychange();assert.equal(levels.at(-1),0)
 document.hidden=false;events.visibilitychange();assert(levels.at(-1)>0)
 audio.scene({phase:'lobby',host:true},true)
 const end=audio.context().currentTime+1.2
 assert.deepEqual(ramps.slice(-4),[[0,end],[0,end],[1,end],[0,end]]);const nr=ramps.length
 audio.scene({phase:'lobby',host:true},true)
 assert.equal(ramps.length,nr)
 audio.scene({phase:'menu'})
 assert.deepEqual(ramps.slice(-4),[[1,end],[0,end],[0,end],[0,end]])
 audio.scene({phase:'lobby',host:true},true)
 const lobbyStart=sources.length
 for(let i=0;i<800;i++){audio.context().currentTime+=.06;schedule()}
 assert(sources.length>lobbyStart+300)
 el.musicMute.onclick();assert.equal(levels.at(-1),0)
 el.musicMute.onclick()
 audio.scene({phase:'lobby',host:false},true)
 assert.equal(levels.at(-1)>0,tv)
 audio.scene({phase:'play',mine:true,stage:4},true)
 assert.equal(levels.at(-1)>0,tv)
 const before=sources.length
 for(let b=6;b>=0;b--){
  audio.tick(1000*b)
  audio.scene({phase:'play',mine:true,stage:4},true)
  audio.tick(1000*b)
 }
 assert.equal(sources.length-before,15)
 audio.scene({phase:'listenDJ',stage:9},true)
 assert.equal(levels.at(-1),0)
 const prev=sources.length
 audio.tick(3000);assert.equal(prev,sources.length)
 audio.scene({phase:'replyDJ',stage:9,side:1,rep:1},true)
 audio.tick(5000);assert.equal(prev+3,sources.length)
 el.clockSound.checked=false;el.clockSound.onchange();audio.tick(4000)
 assert.equal(prev+3,sources.length)
 assert.equal(JSON.parse(localStorage[tv?'jaleooStudioMix':'jaleooMix']).volume,65)
}
Promise.all([setup(),setup(true),setup(false,true)]).then(()=>{
console.log('OK: sintonía, silencio, volumen, reloj sin duplicar, plató y Dale al Play')

})

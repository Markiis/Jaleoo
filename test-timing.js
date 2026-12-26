const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let now=10000
const source=fs.readFileSync(__dirname+'/engine.js','utf8').split('return {action,expire,view,room}')[0].split('function createEngine(id,mode,{randomInt,randomUUID,addresses,words,panels,auction,library,mimeGroups,program}){')[1]
const context={program:undefined,library:require('./variety')(),id:'123456',mode:-1,addresses:()=>[],randomInt:()=>1,require,process,Date:{now:()=>now}}
vm.runInNewContext(source+`
this.scenario=(ms,guess)=>{
 reset()
 const r=room
 r.active={key:'test'};r.teams=[[r.active],[r.active]]
 Object.assign(r,{stage:1,step:0,phase:'play',panel:['Comida','PIÑA Y CAFÉ'],score:10,end:10000+ms,sum:[0,0]})
 expire()
 if(r.phase==='play')action({op:'solve',key:'test',code:r.code,rev:r.rev,guess},false)
 return view(true,'',r.code)
}`,context)
for(const [ms,guess,expected,score] of [[1,'piña u cafe','wrong',10],[1,'piña y cafe','solved',100],[1500,'no','wrong',10],[0,'piña y cafe','timeout',10],[-5,'piña y cafe','timeout',10]]){
 const v=context.scenario(ms,guess)
 assert.equal(v.reason,expected);assert.equal(v.score,score);console.log(ms,v.reason,v.score)
}

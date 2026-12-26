const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const tv=fs.readFileSync(__dirname+'/plato.html','utf8')
const app=fs.readFileSync(__dirname+'/app.js','utf8')
const ctx={esc:String}
vm.runInNewContext(tv.slice(tv.indexOf('function podium('),tv.indexOf('function render('))+app.slice(app.indexOf('function roundBanner('),app.indexOf('function roundReview(')),ctx)
for(const render of [ctx.podium,ctx.roundBanner]){
 const state={names:['Azul','Coral'],scores:[350,100],roundResult:{points:[20,80],winner:1,credit:[10,40]}}
 const html=render(state)
 assert.match(html,/win1/)
 assert.match(html,/Gana la ronda/)
 assert.match(html,/Coral.*80/)
 assert.match(html,/Azul.*20/)
 assert.match(html,/Coral \+40/)
 state.roundResult={points:[50,50],winner:null,credit:[50,50]}
 const tie=render(state)
 assert.match(tie,/Empate/)
 assert.match(tie,/50/)
 assert(!tie.includes('Gana la ronda'))
}

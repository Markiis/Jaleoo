const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let reduced=false,later
const element=()=>({style:{},dataset:{},children:[],append(...nodes){this.children.push(...nodes)},setAttribute(){},remove(){this.removed=true}})
const document={head:element(),body:element(),createElement:element}
const window={matchMedia:()=>({matches:reduced})}
vm.runInNewContext(fs.readFileSync('turns.js','utf8'),{document,window,setTimeout:f=>{later=f;return 1},clearTimeout(){}})
const show=window.jaleooTurn,b=document.body.children
for(const stage of [2,9]){
 show()
 const state={stage,phase:stage===2?'bid':'spinDJ',names:['Azul','Coral'],reps:['Ana','Luis']}
 const n=b.length
 show(state);show({...state,phase:'summary'})
 assert.equal(b.length,n+1)
 state.reps=['Pedro','Sara']
 show(state);show(state)
 assert.equal(b.length,n+2)
 assert.deepEqual(b.at(-1).children[1].children.map(c=>c.children[1].textContent),state.reps)
 show({...state,phase:'play'})
 assert(b.at(-1).removed)
}
{
 // Primera ronda: antes los rivales, luego quién empieza. El segundo turno solo anuncia a quien juega.
 const n=b.length,duel={stage:3,phase:'ready',reps:['Ana','Luis'],round:1}
 const texts=()=>[b.at(-1).children[0].textContent,...b.at(-1).children[1].children.map(c=>c.children.at(-1).textContent)]
 show({...duel,opens:true,active:'Luis',side:1});assert.deepEqual(texts(),['Se enfrentan','Ana','Luis'])
 later();assert.deepEqual(texts(),['Empieza','Luis'])
 show({...duel,phase:'play',active:'Luis',side:1})
 show({...duel,active:'Ana',side:0});assert.deepEqual(texts(),['Turno de','Ana'])
 assert.equal(b.length,n+3)
}
const total=b.length
reduced=true
show({stage:3,phase:'ready',active:'Sara',side:1})
assert.equal(b.length,total)
reduced=false
const room={code:'123456',stage:1,phase:'ready',players:[{name:'Sara',photo:'abc'}]}
show({...room,active:'Pedro',side:0})
show({...room,active:'Sara',side:1})
assert.equal(b.at(-1).children[1].children[0].children[0].src,'/foto?sala=123456&id=abc')
assert.equal(window.jaleooFace(room,'Pedro'),'')
assert(window.jaleooFace(room,'Sara').includes('id=abc'))
// El aviso de un solo jugador se cierra sin errores.
show({code:'9',stage:0,phase:'ready',active:'Eva',side:1});assert.doesNotThrow(later)

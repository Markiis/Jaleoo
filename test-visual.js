// Contrast of every set, with the brightest spotlight on top, and of each team and button color.
const assert=require('node:assert/strict'),fs=require('node:fs')
const css=fs.readFileSync(__dirname+'/studio.css','utf8')
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
const luminance=c=>{const [r,g,b]=c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
const contrast=(a,b)=>{const [x,y]=[luminance(a),luminance(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)}
const token=name=>rgb(css.match(new RegExp('--'+name+':(#[0-9a-f]{6})'))[1])
const white=[255,255,255],lit=c=>c.map(v=>v+(255-v)*.1)
const sets=[...css.matchAll(/\[data-set(?:="\d")?\]\{--hi:(#\w{6});--set:(#\w{6})\}/g)]
assert.equal(sets.length,11)
for(const [rule,hi,set] of sets)for(const color of [hi,set])assert(contrast(white,lit(rgb(color)))>=4.5,rule)
for(const [fg,bg] of [['ink','sun'],['ink','coral'],['muted','paper'],['paper','azul'],['paper','good'],['paper','bad'],['good','paper'],['bad','paper']])
 assert(contrast(token(fg),token(bg))>=4.5,fg+' / '+bg)
// :is() drops pseudo-elements, and the background disc is one.
assert(!/:is\([^)]*::/.test(css))
console.log('OK: contraste de 11 decorados, equipos y botones')

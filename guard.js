// Defensas del servidor de casa: solo la propia red, solo sus nombres y pocos intentos fallidos.
const os=require('node:os'),net=require('node:net')
const {near}=require('./mdns')
const home=new net.BlockList()
for(const [ip,bits] of [['10.0.0.0',8],['172.16.0.0',12],['192.168.0.0',16],['127.0.0.0',8],['169.254.0.0',16],['100.64.0.0',10]])home.addSubnet(ip,bits)
const cards=()=>Object.values(os.networkInterfaces()).flat().filter(i=>i.family==='IPv4')

// Redes privadas, o la misma red que el equipo (algunas wifis reparten direcciones públicas).
const local=(from,list=cards())=>!!from&&(home.check(from)||!!near(from,list))

// Un nombre ajeno que apunte a este equipo (DNS rebinding) no vale.
function known(header,list=cards()){
 const name=String(header||'').toLowerCase().replace(/:\d+$/,''),own=os.hostname().toLowerCase()
 return ['localhost','jaleoo.local',own,own+'.local'].includes(name)||
  list.some(i=>name===i.address||name===i.address.replaceAll('.','-')+'.sslip.io')
}

// Valores distintos probados por cada dirección dentro de un plazo.
function limiter(max,ms){
 const seen=new Map()
 return {
  hit(key,value,now=Date.now()){
   const e=seen.get(key)
   if(!e||now>e.until)seen.set(key,{values:new Set([value]),until:now+ms});else if(e.values.size<max)e.values.add(value)
  },
  full(key,now=Date.now()){
   const e=seen.get(key)
   return !!e&&now<=e.until&&e.values.size>=max
  }
 }
}
module.exports={local,known,limiter}

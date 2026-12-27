// Responde en la wifi a «jaleoo.local» (mDNS) para que la dirección no sea una IP. Sin dependencias.
const dgram=require('node:dgram'),os=require('node:os')
const NAME='jaleoo.local',GROUP='224.0.0.251'
const wire=Buffer.from('\x06jaleoo\x05local\x00','latin1')
const num=ip=>ip.split('.').reduce((n,x)=>n*256+Number(x),0)
const cards=()=>Object.values(os.networkInterfaces()).flat().filter(i=>i.family==='IPv4'&&!i.internal&&!i.address.startsWith('169.254.'))
// La dirección del portátil que está en la misma red que quien pregunta.
const near=(from,list)=>list.find(i=>((num(i.address)^num(from))&num(i.netmask))===0)?.address
function readName(m,at){
 const labels=[];let end=0,hops=0
 for(;;){
  const n=m[at]
  if(n===undefined||hops>10)return null
  if(n===0){at++;break}
  if((n&0xc0)===0xc0){end||=at+2;at=((n&0x3f)<<8)|m[at+1];hops++;continue}
  labels.push(m.toString('utf8',at+1,at+1+n));at+=n+1
 }
 return {name:labels.join('.').toLowerCase(),end:end||at}
}
// legacy: preguntan desde un puerto que no es el 5353 y esperan una respuesta de DNS corriente.
function answer(query,ip,legacy){
 if(query.length<12||query[2]&0xf8)return null
 let at=12,type=0
 for(let i=query.readUInt16BE(4);i>0;i--){
  const q=readName(query,at)
  if(!q||q.end+4>query.length)return null
  const asked=query.readUInt16BE(q.end);at=q.end+4
  if(q.name!==NAME)continue
  if(asked===1||asked===255)type=1
  else if(asked===28&&!type)type=28
 }
 if(!type)return null
 // Con AAAA se contesta «solo tengo IPv4» (NSEC) para que el iPhone no espere.
 const data=type===1?Buffer.from(ip.split('.').map(Number)):Buffer.concat([wire,Buffer.from([0,1,0x40])])
 const head=Buffer.alloc(12),meta=Buffer.alloc(10)
 head.writeUInt16BE(legacy?query.readUInt16BE(0):0,0);head.writeUInt16BE(0x8400,2);head.writeUInt16BE(legacy?1:0,4);head.writeUInt16BE(1,6)
 meta.writeUInt16BE(type===1?1:47,0);meta.writeUInt16BE(legacy?1:0x8001,2);meta.writeUInt32BE(legacy?10:120,4);meta.writeUInt16BE(data.length,8)
 const asked=legacy?[wire,Buffer.from([0,type,0,1])]:[]
 return Buffer.concat([head,...asked,wire,meta,data])
}
function start(ready,failed){
 const socket=dgram.createSocket({type:'udp4',reuseAddr:true})
 // La wifi puede conectarse después de arrancar: se vuelve a apuntar al grupo.
 const join=()=>{for(const card of cards())try{socket.addMembership(GROUP,card.address)}catch{}}
 socket.on('error',error=>{console.log('No se pudo anunciar jaleoo.local: '+error.message);failed?.()})
 socket.on('message',(message,from)=>{
  const ip=near(from.address,cards()),legacy=from.port!==5353
  const out=ip&&answer(message,ip,legacy)
  if(!out)return
  try{
   if(legacy)return socket.send(out,from.port,from.address)
   socket.setMulticastInterface(ip);socket.send(out,5353,GROUP)
  }catch{}
 })
 socket.bind(5353,()=>{join();setInterval(join,10000).unref();ready()})
}
module.exports={start,answer,near}

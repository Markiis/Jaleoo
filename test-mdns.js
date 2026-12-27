const assert=require('node:assert/strict')
const {answer,near}=require('./mdns')
const wire=Buffer.from('\x06Jaleoo\x05local\x00','latin1')
const question=(name,type)=>Buffer.concat([name,Buffer.from([0,type,0,1])])
const query=(...qs)=>Buffer.concat([Buffer.from([0x12,0x34,0,0,0,qs.length,0,0,0,0,0,0]),...qs])

// Pregunta A normal: responde con la IP, sin repetir la pregunta.
let out=answer(query(question(wire,1)),'192.168.1.10',false)
assert.equal(out.readUInt16BE(2),0x8400);assert.equal(out.readUInt16BE(4),0);assert.equal(out.readUInt16BE(6),1)
assert.deepEqual([...out.subarray(-4)],[192,168,1,10])
// Pregunta desde un puerto corriente: conserva el identificador y la pregunta.
out=answer(query(question(wire,1)),'10.0.0.2',true)
assert.equal(out.readUInt16BE(0),0x1234);assert.equal(out.readUInt16BE(4),1)
// iPhone pide A y AAAA, la segunda con el nombre comprimido.
out=answer(query(question(wire,28),question(Buffer.from([0xc0,12]),1)),'10.0.0.2',false)
assert.deepEqual([...out.subarray(-4)],[10,0,0,2])
// Solo AAAA: dice que no hay IPv6 (NSEC) para que no espere.
out=answer(query(question(wire,28)),'10.0.0.2',false)
assert.equal(out.readUInt16BE(12+wire.length),47)
// Calla con otros nombres, respuestas ajenas y basura.
assert.equal(answer(query(question(Buffer.from('\x04otro\x05local\x00','latin1'),1)),'10.0.0.2'),null)
const reply=query(question(wire,1));reply[2]=0x84
assert.equal(answer(reply,'10.0.0.2'),null)
assert.equal(answer(query(question(Buffer.from([0xc0,12]),1)),'10.0.0.2'),null)
assert.equal(answer(Buffer.from([1,2,3]),'10.0.0.2'),null)
assert.equal(answer(query(question(wire,1)).subarray(0,20),'10.0.0.2'),null)
// Elige la tarjeta de red de quien pregunta.
const cards=[{address:'172.20.0.1',netmask:'255.255.240.0'},{address:'192.168.1.10',netmask:'255.255.255.0'}]
assert.equal(near('192.168.1.80',cards),'192.168.1.10')
assert.equal(near('8.8.8.8',cards),undefined)
console.log('OK: jaleoo.local responde solo a quien toca')

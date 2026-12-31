import {Buffer} from "node:buffer"

// console.log(Buffer.poolSize)

const a = Buffer.alloc(4);
const b = Buffer.allocUnsafe(4);

console.log(a.byteLength);
console.log(b.byteLength);
console.log(a.buffer.byteLength);
console.log(b.buffer.byteLength);
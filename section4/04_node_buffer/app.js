import { Buffer } from "node:buffer";

const a = new ArrayBuffer(4);
const uint8 = new Uint8Array(a);
const nodeBuffer = Buffer.from(a);
uint8[0] = 0x65;
uint8[1] = 0x74;
uint8[2] = 0x68;
uint8[3] = 0x70;

console.log(nodeBuffer);

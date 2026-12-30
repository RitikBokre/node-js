import fs from 'node:fs/promises';
const uint = new Uint8Array(6);

uint[0] = 0x69;
uint[1] = 0x73;
uint[2] = 0x71;
uint[3] = 0x75;
uint[4] = 0x79;

fs.writeFile("name.txt",uint);

// const decoder = new TextDecoder();
// console.log(decoder.decode(uint));
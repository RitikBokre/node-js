#!/usr/bin/env node
import fs from "node:fs/promises";

const filePath = process.argv[2];
let searchWord = process.argv[3];
searchWord = searchWord?.toLowerCase();

if (!filePath) {
  console.error("Usage: read-file-ritik <file> [word]");
  process.exit(1);
}

let a;
try {
  a = await fs.readFile(filePath, "utf-8");
} catch (err) {
  console.error(`Could not read "${filePath}": ${err.message}`);
  process.exit(1);
}

const words = a.split(/\W/).filter((w) => w).map(item => item.toLowerCase());

if (searchWord) {
  let count = 0;
  words.forEach((item) => (item === searchWord ? count++ : 0));
  console.log(count);
  process.exit(0)
}

const map = new Map();

for (const word of words) {

  if (map.has(word)) {
    map.set(word, map.get(word) + 1);
  } else {
    map.set(word, 1);
  }
}

console.log(Object.fromEntries(map));

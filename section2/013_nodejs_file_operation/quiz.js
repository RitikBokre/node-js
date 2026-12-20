import fs from "node:fs/promises";
 
await fs.mkdir("box");

process.chdir("./box");

await fs.writeFile("a.txt","");

await fs.rename("a.txt","b.txt");

await fs.copyFile("b.txt","c.txt");

console.log(await fs.stat("c.txt"));

process.chdir("../src");

await fs.writeFile("hi.txt","")
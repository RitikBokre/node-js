import fs from "node:fs/promises";

// const data = fs.readFileSync("./text.txt", "utf-8");
// console.log(data);

// fs.readFile("./text.txt",(err,data)=>{
//     console.log(data.toString());
// })

const data = await fs.readFile("./text.txt");
console.dir(data);
import fs from "node:fs/promises";
 
const videoBaseStr = await fs.readFile("get.mp4","base64");

fs.writeFile("humyaarnahi.txt",videoBaseStr);

// data url  
// "data:audio/mp3;base64,{string of base64}"
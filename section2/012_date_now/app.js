import { writeFile } from "node:fs/promises";

setInterval(() => {
  const data = new Date();
  writeFile("./file-1.txt", data.toLocaleTimeString());
}, 1000);

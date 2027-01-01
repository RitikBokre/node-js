import fs from "node:fs/promises";

// btoa()
const data = await fs.readFile("favicon/favicon-16x16.png","base64");

fs.writeFile("hello.txt",data);

import fs from "node:fs/promises";
// btoa("ritik")  will give "cml0aWs="
fs.writeFile("hello.txt", "cml0aWs=", "base64");

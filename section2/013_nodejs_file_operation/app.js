import { rename, stat } from "node:fs/promises";

// await rename("./pic.jpg","./backend.png");

const stats = await stat("app.js");

console.dir(stats);

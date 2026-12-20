import { readFile, writeFile } from "node:fs/promises";

const pic = await readFile("./pic.jpg");

writeFile("C:\\Users\\Ritik\\OneDrive\\Desktop\\photu.jpg", pic);
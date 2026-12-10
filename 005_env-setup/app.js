const fs = require("fs");
const path = require("path");

const fileData = fs.readFileSync(path.join(__dirname, ".env.local")).toString();

fileData.split(/\r?\n/).forEach(item => {
    const [key,value] = item.split("=");
    process.env[key] = value;
 });

 console.log(process.env.dsp)
// console.log(typeof process.env)
const fs = require("fs");
const path = require("path");

const fileData = fs.readFileSync(path.join(__dirname, ".env.local")).toString();

fileData.split('\n').forEach(item => {
    const [key,value] = item.split("=");
    process.env[key] = value;
 });

 console.log(process.env)
// console.log(typeof process.env)
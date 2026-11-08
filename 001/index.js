const fs = require("fs");
const file = fs.readFileSync('./text.txt');
const textContent = file.toString();
console.log(textContent);
const { Worker } = require("worker_threads");
const {exec} = require("child_process")
const path = require("path");

// Resolve from this file's folder, not from the terminal's current directory
new Worker(path.join(__dirname, "a.js"));
new Worker(path.join(__dirname, "b.js"));
new Worker(path.join(__dirname, "c.js"));

// const env = process.env;
// console.log(env.PS1);
    
// exec("");

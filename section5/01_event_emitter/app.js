import EventEmitter from "node:events";

const emitter = new EventEmitter();
// emitter.emit("abc");

emitter.on("abc", () => {
  console.log("abc event fired");
});

emitter.emit("abc");
emitter.emit("abc");

emitter.on("error",()=>{
    console.log("error handled");
})

emitter.emit("error");

console.log("end of app");

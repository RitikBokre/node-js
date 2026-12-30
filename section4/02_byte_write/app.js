const a = new ArrayBuffer(5);
const view = new DataView(a);

view.setInt8(1, 120);
console.log(view.getInt8(1));
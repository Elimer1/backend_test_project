const d = new Date().toISOString();
console.log(d);

const lst = { new: "hello" };
const old = "world";
lst.insert({ old });
console.log(lst);

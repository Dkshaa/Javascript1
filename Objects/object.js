//Find key with highest key
let keys={
    a:100,
    b:20,
    c:50
}
const newKeys=Object.entries(keys).reduce((acc,curr)=>{
    return acc[1]>curr[1]?acc:curr
},"")
console.log("highest key is",newKeys[0]);

//Count number of keys using Object.keys
let info={
    name:"d",
    class:7,
    roll:5
}
let total= Object.keys(info).length
console.log(total);

//Count number of keys using for...in
let count=0
for(let k in info){
    count=count + 1;
}
console.log(count)

//Convert object → array
let obj={a:1,b:2};
console.log(Object.entries(obj));

//merge two objects--use spread operator inside{ . }
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };
let merged={...obj1,...obj2};
console.log(merged)
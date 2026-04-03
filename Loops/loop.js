// //for....of loop-->for arrays
let name=['Diksha','Keeran','Nisha','Sachin'];
for(let char of name){
    console.log(char.toUpperCase());
}
//for..of to get values of objects
    let studentInf0={
        id:1,
        course:'FSD',
        sex:'female'
    }
    for(let val of Object.values(studentInf0)){
        console.log(val);
    }

// //for..in loop -->for objects
    let studentInfo={
        id:1,
        course:'FSD',
        sex:'female'
    }
    for(let keys in studentInfo){
        console.log(keys);
    }
// //for..in loop -->for arrays
    let num=[1,2,3,4,5,6,77,8];
    let sum=0;
    for (let indices in num){
        console.log("Index of",num[indices],"is:",indices);
        console.log(sum+num[indices]);
    }
// //map
    let number=[34,78,32,45,2,4,7,98,109];
    const less=number.map((num)=>{
        return num-2;
    })
    console.log(less);
    console.log(number);   
// //reduce-->To find the smallest number
let numbers=[34,78,-1,32,45,2,4,7,98,109];
let initialValue=0;
const smallest = numbers.reduce((acc,curr)=>{
    return acc<curr ?acc:curr
})
console.log("Smallest no is :",smallest);

// //reduce to return a single array
    let arr=[1,2,3,4,5,6,7];
    const newArr=arr.reduce((acc,curr)=>{
    acc.push(curr) //First updates the array
    return acc //Then returns the updated one
    },[])
    console.log(newArr);

// //push returns the length not array
// let arr1 = [];
// let result = arr1.push(10);

// console.log(result); // (length, not array)
// console.log(arr1);    // [10]

// //Object.values->to get values and reduce method to iterate for values inorder to get single sum
    let marks={
        maths:90,
        science:87,
        english:56,
        social:76,
    }
    const totalMarks=Object.values(marks).reduce((acc,curr)=>{
        return  acc+curr;
    },0);
    console.log(totalMarks);

//Longest word In A sentence
let word="I love dan";
let longestWord = word.split(" ").reduce((acc,curr)=>{
    return acc.length>curr.length?acc:curr;
},"")
console.log("lonest string is :",longestWord);
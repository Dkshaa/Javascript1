//Largest No In Array
let num=[102,23,44,1,3,78,99];
let largest= num.reduce((acc,curr)=>{
    return acc>curr?acc:curr
},0)
console.log(largest);

//Sum of all elements
let elements = [1,2,4,5,7,3,7];
let sum =  elements.reduce((a,b)=>{
    return a+b;
},0)
console.log(sum);

//Remove array duplicates-- usinh Set easiest
    // let duplicates=[1,2,3,2,1,6,7,9,4,3];
    // let unique=[...new Set(duplicates)]
    // console.log(unique)

//Remove array duplicates-- using reduce
    let duplicates=[1,2,3,2,1,6,7,9,4,3];
    let nonDuplicates= duplicates.reduce((acc,curr)=>{
        if(!acc.includes(curr)){
            acc.push(curr)
        }
        return acc
    },[])
    console.log(nonDuplicates)

//Removes array duplicates using filter
let ori=[1,3,2,4,1,3,4,5]
let new1= ori.filter((item,idx)=>{
    return ori.indexOf(item)===idx
})
console.log(new1);

//Remove string Duplication
let string="Programming";
let newString = [...new Set(string)].join("")
console.log(newString);

//Flatten array




//Second Largest No in array 
let arr = [10, 5, 20, 8, 20];
let large=-Infinity;
let secondLarge=-Infinity;
for(let num of arr){
    if(num>large){
        secondLarge=large;
        large=num;
        
    }else if(num>secondLarge && num!==large){
        second=num;
    }
}
console.log(secondLarge)
 

    

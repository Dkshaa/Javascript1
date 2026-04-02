//Reverse a String:hello-->olleh
    // let str="hello";
    // console.log(str.split("").reverse().join(""));
 
//Reverse a string without using reverse
    // let stri = 'Diksha';
    // let reversed=""
    // for(let i=stri.length-1;i>=0;i--){
    //     reversed+= stri[i];
    //     console.log(reversed)
    // }
//remove spaces
let name="hello    world";
//console.log(name.replace(" ",""));
console.log(name.replaceAll(" ",""));

//counting no of vowels
    // let word='Diksha';
    // let vowel="aeiouAEIOU";
    // let count=0
    // for(let v of word){
    // vowel.includes(v)&& count++;
    // }
    // console.log(count);

//check if a string is palindrome
let pali='madam';
let rev=""
    // let rever = pali.split("").reverse().join("")
    // console.log(pali===rever ?'palindrome':'not palindrome');
for (let j=pali.length-1;j>=0;j--){
    rev+=pali[j];
    rev===pali? 'yes':'no'
    
}


//Find key with  highest values
    // let item={
    //     a:100,
    //     b:90,
    //     c:30
    // }
    // const highestKey=Object.entries(item).reduce((acc,curr)=>{
    //     return acc[1]>curr[1]?acc:curr //Here acc[1] is the previous value of acc[1] i.e 100 and curr[1]is curr value of 1 i.e 90
        
    // },);

        // console.log(highestKey[0]);

//Flatten the array [[1,2],[3,4],[5]] using reduce
    // let originalArray= [[1,2],[3,4],[5]];
    // const flattenedArray=originalArray.reduce((acc,curr)=>{
    //     return acc.concat(curr)
    // },[])
    // console.log(flattenedArray);

//Flatten nested array using reduce and concat
    // let arr=[1, [2, [3, 4]], 5];
    // function flatten(arr){
    //     return arr.reduce((acc,curr)=>{
    //         if(Array.isArray(curr)){
    //             return acc.concat(flatten(curr))
    //         }else{
    //             return acc.concat(curr)
    //         }
    //     },[])
    // }
    // console.log(flatten(arr))
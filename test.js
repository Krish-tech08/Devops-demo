
// function show(a,...b){//rest operator
    
//     console.log(a+b.reduce((sum, val) => sum + val, 0));

// }
// show(40,80,70,90,60);

// const arr=[10,20,30];
// const arr2=[40,50,60];
// const arr3=arr+","+arr2;//merging two arrays
// const arr4=[...arr,...arr2];//using spread operator 
// console.log(arr4);
// const arr5=[...arr,...arr2,70,80,90];//adding extra elements while merging
// console.log(arr5);
// const arr6=[...arr,...[100,110,120]];//merging with another array
// console.log(arr6);
// const arr7 = arr.concat(arr2);//merging using concat method
// console.log(arr7);
// console.log(arr3);
// sum=arr.reduce((sum, val) => sum + val, 0);//sum of elements in an array
// console.log(sum);
// const[a,b,c]=arr;//destructuring of array
// console.log(a+b+c);
// const [x,y,...z]=arr5;//destructuring with rest operator
// console.log(x);
// console.log(y);
// console.log(z);
// let myobject={
//     name:"John",
//     age:30,
//     city:"New York"
// };
// console.log(myobject);
// let {name,age,city}=myobject;//destructuring of object
// console.log(name);
// console.log(age);
// console.log(city);
// let dublicate=myobject;//dublicating object     
// console.log(dublicate);
// let copy={...myobject};//copying object using spread operator
// console.log(copy);
// let dublicateArr={name:"Hell0",...myobject}  ;//dublicating array using spread operator
// console.log(dublicateArr);
// let newobject={...myobject, city:"Texas"};//adding new property while copying object
// console.log(newobject);
// function display(name,age,key){
//     console.log(name+age+key);
// }
// let info={name:"Alice", age:25, key:"XYZ123"};
// display(...Object.values(info));//passing object properties as function arguments using spread operator

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

const mergedArray = [...array1, ...array2];
console.log(mergedArray);
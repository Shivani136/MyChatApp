//1. How do you declare an array in JavaScript?
// Declaring an empty array
let emptyArray = [];
// Declaring an array with initial values
let fruit = ['apple', 'banana', 'cherry'];

//2. How do you create an empty array? (Literal and constructor methods)
let arr = [];
console.log('literal', arr);

let arr1 = new Array();
console.log('constructor', arr1);

//3 How do you access elements of an array? (Using index)
let fruits = ['apple', 'mango', 'orange', 'grapes', 'peares'];
console.log('index ---', fruits[0]); //apple

let temp = fruits[fruits.length - 1];
console.log('last index ---', temp); //peares

fruits[5] = 'abcd';
console.log('add array element', fruits);

//4. What is the length property of an array?
console.log(fruits.length); //6

//5. How do you add an element to the end of an array? (push method)
fruits.push('yes');
console.log('Push Method', fruits);

//6. How do you remove the last element of an array? (pop)
fruits.pop();
console.log('Pop Method', fruits);

//7.How do you add an element to the beginning of an array? (unshift)
fruits.unshift('ram');
console.log('unshift Method', fruits);
//8. How do you remove the first element of an array? (shift)
fruits.shift();
console.log('shift Method', fruits);

//9.  What is the difference between push/pop and unshift/shift?

// 10. How do you iterate over an array? (using a loop, forEach, map, etc.)
//11. What is the difference between for, forEach, map, filter, and reduce?

//for loop
let myArray = ['a', 'b', 'c', 'd', 'e'];
for (let i = 0; i < myArray.length; i++) {
  console.log('For Loop ----', myArray[i]);
}

//forEach
myArray.forEach(element => {
  console.log('for Each method ---', element);
});

//map
let tempArray = myArray.map(item => item);
console.log('Map Array ---', tempArray);

//filter
let filterArray = ['10', '20', '30', '40', '60'];
let result = filterArray.filter(item => item >= 30);
console.log('Filter Array ----', result);

//reduce
let reduceArray = [1, 2, 3, 4, 5];
let sum = reduceArray.reduce(
  (accumulator, current) => accumulator + current,
  0,
);
console.log('Reduce Array ----', sum);

//12.How do you find the index of an element in an array? (indexOf)
const user = ['apple', 'banana', 'cherry', 'date'];
const index = user.indexOf('cherry'); // index will be 2
console.log('index', index); //
const notFoundIndex = fruits.indexOf('grape'); // notFoundIndex will be -1

//13.How do you check if an element exists in an array?
//includes()
const demo = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(demo.includes(4)); //true
console.log(demo.includes(9)); //false

//indexOf()
console.log(demo.indexOf(2)); // 1
console.log(demo.indexOf(10)); // -1

//14.How do you concatenate two arrays? (concat)
const a1 = [12, 13, 14, 15, 16, 17];
const a2 = [23, 24, 25, 26, 27, 28];

let res = a1.concat(a2);
console.log('result', res);
// using spread operator

let add = [...a1, ...a2];
console.log('result', add);
//result [
//   12, 13, 14, 15, 16,
//   17, 23, 24, 25, 26,
//   27, 28
// ]

//15.How do you extract a portion of an array? (slice)
const arr5 = [12, 34, 45, 56, 67, 68];
let arr4 = arr5.slice(1, 4); // Extracting elements from index 1 up to (but not including) index 4
console.log('slice array', arr4); //slice array [ 34, 45, 56 ]

//16. How do you modify an array by adding or removing elements at a specific position? (splice)

// remove element
const arr2 = [12, 34, 56, 67, 78, 56];
let remove = arr2.splice(1, 2); // Removes 2 elements starting from index 1
console.log('remove element -----', arr);
console.log('result array', remove);

//add element
let addElement = arr2.splice(1, 0, 'a', 'b');
console.log('add element', arr2); //Inserts 'a' and 'b' at index removing 0 elements
console.log(addElement);

//replacing element
let replace = arr2.splice(1, 2, 'x', 'y'); //Replaces 2 elements starting from index 1 with 'x' and 'y'
console.log('replace element ----', arr2);
console.log(replace);

//17.How do you reverse an array? (reverse)
let reverseArray = [23, 21, 45, 67, 30, 56, 34, 89];
let temp1 = reverseArray.reverse();
console.log('yes', temp1); //yes [89,34, 56, 30,67, 45, 21, 23]

//18.How do you sort an array? (sort)
const sortArray = ['Banana', 'Orange', 'Apple', 'Mango'];
fruits.sort();
console.log(sortArray); // Output: ["Apple", "Banana", "Mango", "Orange"]

//19.How do you find the largest/smallest element in an array?
let arr3 = [12, 34, 56, 78, 34, 12, 67, 89, 78];
function largestArray(arr3) {
  let max = arr3[0];
  for (let i = 1; i < arr3.length; i++) {
    //   if(arr[i]<max){ // smallest element
    //   max=arr[i];
    // }
    if (arr3[i] > max) {
      //largest element
      max = arr3[i];
    }
  }
  return max;
}
console.log('largest element of Array', largestArray(arr3));

//20.wap to find out the duplicate value from the array.
let duplicate = [12, 34, 56, 78, 34, 12, 67, 89, 78];
function removeDuplicate(duplicate) {
  return duplicate.filter((item, index) => arr.indexOf(item) === index);
}
console.log('duplicate value', removeDuplicate(duplicate));
// duplicate value [ 12, 34, 56, 78, 67, 89 ]

//21. wap for to find out the 2nd largest value from the array.
let largest = [12, 34, 56, 78, 34, 12, 67, 89, 87];
largest.sort((a, b) => a - b).reverse();
console.log('2nd largest element of Array', largest[1]);
// 2nd largest element of Array 87

//22. sum of array element in array (SUM)
let arr6 = [3, 5, 6, 2, 8, 4, 6, 5];
let sumArray = 0;
for (let i = 0; i < arr6.length; i++) {
  sumArray = sumArray + arr6[i];
}
console.log('sum', sumArray);
// sum 39

//23.wap for average of all number in an array.(Average)
let average = [1, 2, 3, 4, 5];
// explanation : 1+2+3+4+5/5 ,15/5 =3

function callAvg(average) {
  let sum = 0;
  for (let i = 0; i < average.length; i++) {
    sum = sum + average[i];
  }
  return sum / average.length;
}
console.log('average element', callAvg(average));
// o/p ----- average element 3

//24. check two array are equal or not ?
let a = [1, 2, 3, 4, 5, 6, 7];
let b = [1, 2, 3, 4, 5, 6, 7];

if (JSON.stringify(a) == JSON.stringify(b)) {
  console.log('True');
} else {
  console.log('False');
}

//o/p ---- True

//25. WAP for reverse a string ,ex: akash ---- hsaka (using for loop)
let str = 'akash';
function reverseString(str) {
  for (let i = 0; i < str.length; i++) {
    let str1 = str.split('');
    let str2 = str1.reverse();
    let str3 = str2.join('');
    return str3;
  }
}
console.log('splitted array ----', reverseString(str));

//26. wap to check it is Palindrome or not.
// ex: -- nitin -- True
//ex: -- akash -- False
let strr = 'nitin';
function palindrome(strr) {
  for (let i = 0; i <= strr.length; i++) {
    let str1 = strr.split('');
    let str2 = str1.reverse();
    let str3 = str2.join('');
    if (strr == str3) {
      console.log('it is palindrome');
    } else {
      console.log('it is not a palindrome');
    }
    return str3;
  }
}
console.log('yes', palindrome(strr));

//27. Product of all numbers in an array using (forEach)
// i/p =[1,2,3,4]
// o/p = 24
let arr7 = [1, 2, 3, 4];
function product(arr7) {
  let temp = 1;
  // for(let i=0;i<arr.length;i++){
  //          sum= sum* arr[i];
  //  }
  arr7.forEach(item => {
    temp = temp * item;
  });
  return temp;
}
console.log('product of array', product(arr7));

//28. wap for shuffle all the element from an array.
// i/p ---- [1,2,3,4,5]
// o/p ---- Shuffle array [ 5, 4, 2, 1, 3 ]
let arr8 = [1, 2, 3, 4, 5];
function Shuffle(arr) {
  for (let i = arr8.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr8[i], arr8[j]] = [arr8[j], arr8[i]];
  }
  return arr8;
}
console.log('Shuffle array', Shuffle(arr8));

//29. remove false value from an array (ex null,undefined)
let arr9 = [0, '', false, 2, '', 3, null, undefined, 'nan', 4];

function falseValue(arr9) {
  return arr9.filter(Boolean);
}
console.log('remove false value are --', falseValue(arr9));

// o/p ---- remove false value are -- [ 2, 3, 'nan', 4 ]

//30.Count of each element in an array?
// o/p ----- count of array 4
let arr10 = [1, 4, 3, 7, 4, 8, 5, 4, 6, 4, 7];

function countArray(arr10, item) {
  let count = 0;
  for (let i = 0; i < arr10.length; i++) {
    if (arr10[i] === item) {
      count = count + 1;
    }
  }
  return count;
}
console.log('count of array', countArray(arr10, 4));

//31. wap for reverse a string using for loop ?
//o/p ---- inavihs
let string = 'Shivani';

function Demo(string) {
  let reversed = '';
  for (let i = string.length - 1; i >= 0; i--) {
    reversed = reversed + string[i];
  }
  return reversed;
}
console.log('reverse a string', Demo(string));

//32. wa function to remove all occurance of a specific element from an array ?

let array = [1, 2, 3, 2, 4, 2, 5];
let element = 2;
const resulting = arr.filter(item => item !== element);
console.log('remove element ----', resulting);
// console.log(array);

//o/p ----- remove element ---- [ 1, 3, 4, 5 ]
// [
//   1, 2, 3, 2,
//   4, 2, 5
// ]

//33. wa function that flattens a nested array into a single level array ?
let array1 = [1, [2, 3], [4, [5, 6]], 7];

function flatArray(arr) {
  return arr.flat(Infinity);
}
console.log('Flatten array -----', flatArray(array1));
//o/p -----Flatten array ----- [
//   1, 2, 3, 4,
//   5, 6, 7
// ]

//34. how do you find all pairs in an array that sum to a specific value ? (Interview ask)

let array2 = [2, 4, 3, 5, 7, 8, 1, 6];
let target = 9;

function allPair(array2, target) {
  let pairs = [];
  for (let i = 0; i < array2.length; i++) {
    for (let j = i + 1; j < array2.length; j++) {
      if (array2[i] + array2[j] === target) {
        pairs.push([array2[i], array2[j]]);
      }
    }
  }
  return pairs;
}
console.log('All Pair----', allPair(array2, target));

//o/p -- All Pair---- [ [ 2, 7 ], [ 4, 5 ], [ 3, 6 ], [ 8, 1 ] ]

//35. what is the index of the 1st element in an array?
let fruitss = ['apple', 'banana', 'cherry'];
console.log(fruitss[0]); // Output: "apple"

//36. Split the array with pair of 2 element and it should not be repeated element is there.
//i/p -- [2, 4, 3, 5, 7, 8, 1,6];

let array3 = [2, 4, 3, 5, 7, 8, 1, 6];
function splitArray(array3) {
  let pairs = [];
  for (let i = 0; i < array3.length; i++) {
    for (let j = i + 1; j < array3.length; j++) {
      pairs.push([array3[i], array3[j]]);
    }
  }
  return pairs;
}
console.log('Split Array----', splitArray(array3));

//o/p ---- Split Array---- [
[2, 4],
  [2, 3],
  [2, 5],
  [2, 7],
  [2, 8],
  [2, 1],
  [2, 6],
  [4, 3],
  [4, 5],
  [4, 7],
  [4, 8],
  [4, 1],
  [4, 6],
  [3, 5],
  [3, 7],
  [3, 8],
  [3, 1],
  [3, 6],
  [5, 7],
  [5, 8],
  [5, 1],
  [5, 6],
  [7, 8],
  [7, 1],
  [7, 6],
  [8, 1],
  [8, 6],
  [1, 6];
//]




//8. how do you find all pairs in an array that sum to a specific value ? (Interview ask)
// let arr = [2, 4, 3, 5, 7, 8, 1, 6];
// let target = 9;
// function AllPair(arr,target){
// let pair=[];
//     for(i=0;i<=arr.length;i++){
//         for(let j=i+1;j=arr.length;j++){
//         if(arr[i]+arr[j] === target) {
//             pair.push([arr[i],arr[j]]);
//         }   
//         }
//       }
//  return pair;
// }
// console.log("pair array element",AllPair(arr,target));

//9. Split the array with pair of 2 element and it should not be repeated element is there.
// let arr = [2, 4, 3, 5, 7, 8, 1, 6];
// function SplitArray(arr){
//     let pair=[];
//    for(i=0;i<=arr.length;i++){
//         for(let j=i+1;j=arr.length;j++){
//             pair.push([arr[i],arr[j]]);
//         }
//    }
//     return pair;
// }
// console.log("pair array element",SplitArray(arr));




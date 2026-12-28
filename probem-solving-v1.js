// extract max number from any array of numbers

// const findMaxNum = (arr) => {
//   let maxNum = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > maxNum) {
//       maxNum = arr[i];
//     }
//   }

//   return maxNum;
// };

// const arr = [-2, -1, -19];
// console.log(findMaxNum(arr));

// find the missing number from the given array (sorted array) and return that number only

// const findMissigNum = (arr) => {
//   let properArr = [];
//   let missingNumber;

//   for (let i = 0; i < arr.length; i++) {
//     properArr.push(i + 1);
//   }

//   for (let i = 0; i < properArr.length; i++) {
//     if (properArr[i] !== arr[i]) {
//       missingNumber = properArr[i];
//       break;
//     }
//   }

//   return missingNumber;
// };

// const arr = [1, 2, 3, 4, 5, 7, 8, 9, 10];
// console.log(findMissigNum(arr));

//  const moveZerosToEnd = (arr) => {
//   let j = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== 0) {
//       [arr[i], arr[j]] = [arr[j], arr[i]];
//       j++;
//     }
//   }

//   return arr;
// };

// const arr = [0, 1, 0, 3, 12];
// console.log(moveZerosToEnd(arr));

// // check if two strings are anagrams or not

// function anagramChecker(string1, string2) {
//   if (string1.length !== string2.length) {
//     console.log("Given strings are not anagrams");
//     return false;
//   }

//   const sortedString1 = string1.split("").sort().join("");
//   const sortedString2 = string2.split("").sort().join("");

//   for (let i = 0; i < sortedString1.length; i++) {
//     if (sortedString1[i] != sortedString2[i]) {
//       console.log("Given strings are not anagrams");
//       return false;
//     }
//   }

//   return true;
// }

// const string1 = "listen";
// const string2 = "silent";
// console.log(anagramChecker(string1, string2));


// Enhance all arrays by adding a last() method to Array.prototype. This method should return the last element of the array. If the array is empty, return -1.

// Array.prototype.last = function() {
//     if (this.length > 0) {
//         return this[this.length - 1];
//     } else {
//         return -1;
//     }
// };



// Given an integer n, return a counter function that initially returns n and then returns one more than the previous value every subsequent time it is called.

//   function createCounter(n){
//     let result = n ;
   
//     return function (){
//     return result++
//     }
//   }  
  
//   const counter = createCounter(10);
//     counter()
//     counter()
//     counter()


// Write a function that checks if a given value is an instance of a given class or superclass. For this problem, an object is considered an instance of a given class if that object has access to that class's methods.
//
// There are no constraints on the data types that can be passed to the function. For example, the value or the class could be undefined.

var checkIfInstanceOf = function(obj, classFunction) {
    if (obj == null || typeof classFunction !== "function") {
        return false;
    }

    return Object(obj) instanceof classFunction;
};

console.log(checkIfInstanceOf(new Date(), Date)); // true
console.log(checkIfInstanceOf(new Date(), Object)); // true
console.log(checkIfInstanceOf(Date, Date)); // false
console.log(checkIfInstanceOf(5, Number)); // true

//Write a function `createPhoneNumber` that accepts an array of 10 integers (between 0 and 9) and returns a string of those numbers in the form of a phone number.

//**Example:**
//```js
//createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]);
// "(123) 456-7890"
//```
var number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
var numbers = [1,2,3, 4, 5, 6, 7, 8, 9, 0]
function createPhoneNumber(numbers){
  let n = numbers 
  return `(${n[0]}${n[1]}${n[2]}) ${n[3]}${n[4]}${n[5]}-${n[6]}${n[7]}${n[8]}${n[9]}`
}
console.log(createPhoneNumber(numbers))
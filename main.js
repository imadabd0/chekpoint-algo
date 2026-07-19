
function reverseString(str) {
  return str.split('').reverse().join('');
}

function countCharacters(str) {
  return str.length;
}


function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

function filterArray(arr, condition) {
  return arr.filter(condition);
}



function factorial(n) {
  if (n < 0) return undefined; 
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  const sequence = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}

console.log(reverseString("hello"));           
console.log(countCharacters("hello"));        
console.log(capitalizeWords("hello world"));    

console.log(findMax([3, 7, 2, 9, 4]));          
console.log(findMin([3, 7, 2, 9, 4]));        
console.log(sumArray([1, 2, 3, 4, 5]));         
console.log(filterArray([1, 2, 3, 4, 5, 6], n => n % 2 === 0)); 

console.log(factorial(5));                      
console.log(isPrime(17));                     
console.log(fibonacci(8));                     
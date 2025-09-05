const numbers = [1, 2, 3, 4, 5, 6];

// map → transform elements
const squares = numbers.map(n => n * n);
console.log("map:", squares);

// filter → keep even numbers
const evens = numbers.filter(n => n % 2 === 0);
console.log("filter:", evens);

// find → first number > 3
const found = numbers.find(n => n > 3);
console.log("find:", found);

// some → check if any number is odd
console.log("some:", numbers.some(n => n % 2 !== 0));

// every → check if all numbers < 10
console.log("every:", numbers.every(n => n < 10));

// includes → check existence
console.log("includes:", numbers.includes(4));

// indexOf → position of element
console.log("indexOf:", numbers.indexOf(3));

// findIndex → position of first number > 3
console.log("findIndex:", numbers.findIndex(n => n > 3));

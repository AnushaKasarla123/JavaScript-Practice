// Default Parameters
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log("Default Parameter:", greet(), greet("Anusha"));

// Spread Operator (expands arrays/objects)
const arr1 = [1, 2, 3];
const arr2 = [4, 5];
const merged = [...arr1, ...arr2];
console.log("Spread Operator (Array):", merged);

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3 };
const newObj = { ...obj1, ...obj2 };
console.log("Spread Operator (Object):", newObj);

// Rest Operator (collects arguments)
function sum(...numbers) {
  return numbers.reduce((acc, val) => acc + val, 0);
}
console.log("Rest Operator:", sum(1, 2, 3, 4, 5));

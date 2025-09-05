// Object Destructuring
const person = { name: "Anusha", age: 21, city: "Hyderabad" };
const { name, age } = person;
console.log("Object Destructuring:", name, age);

// Nested Object Destructuring
const user = {
  id: 1,
  details: { firstname: "Anusha", lastname: "Kasarla" },
};
const { details: { firstname, lastname } } = user;
console.log("Nested Destructuring:", firstname, lastname);

// Array Destructuring
const fruits = ["apple", "banana", "cherry"];
const [first, second] = fruits;
console.log("Array Destructuring:", first, second);

// Skipping values
const [,, third] = fruits;
console.log("Skipping Elements:", third);

// Default values
const colors = ["red"];
const [primary, secondary = "blue"] = colors;
console.log("With Default Value:", primary, secondary);

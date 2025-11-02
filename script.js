// let and const variable
let price = 100;
const taxRate = 0.18;

// Using Template Literals
console.log(`Price : ${price} And Tax Rate : ${taxRate}.`);
console.log(`The Total Amount Is ₹${price + price * taxRate}.`);

// Arrow Functions
const calculateTotal = (price, tax) => price + price * tax;
console.log(`Total Using Arrow Function : ${calculateTotal(100, 0.18)}`);

// Destructuring (Arrays)
const fruits = ["apple", "banana", "cherry", "mango"];
const [first, second] = fruits;
console.log(`First Fruit : ${first} And Second Fruit : ${second}`);

// Destructuring (Objects)
const person = { name: "dhrumil", age: 20, city: "surat" };
const { name, age, city: cityName } = person;
console.log(`Name : ${name} Age : ${age} City : ${cityName}`);

// Spread Operator (With Arrays)
const oldArray = [1, 2, 3];
const newArray = [...oldArray, 4, 5];
console.log(`Combined Array Value Using Spread : ${newArray}`);

// Spread Operator (With Objects)
const updatedPerson = { ...person, country: "India" };
console.log("Update Person Data Using Spread : ", updatedPerson);

// Rest Operator
const addNum = (...num) => num.reduce((sum, n) => sum + n, 0);
console.log(`Sum using Rest Operator : ${addNum(10, 20, 30)}`);

// Array Methods
const num = [10, 20, 30, 40, 50];

// map()
const numSquare = num.map((n) => n * n);
console.log(`Square Of Numbers : ${numSquare}`);

// filter()
const smallNum = num.filter((n) => n < 35);
console.log(`Numbers Less Than 35 : ${smallNum}`);

// reduce()
const total = num.reduce((sum, n) => sum + n, 0);
console.log(`Total Of Numbers : ${total}`);

// Default Parameters
const greet = (name = "User") => console.log(`Hello ${name}.`);
greet();
greet("Dhrumil");

// Product Price Calculator
const products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 30000 },
  { name: "Tablet", price: 20000 },
  { name: "Watch", price: 10000 },
];

const rate = 0.18;

// Adding tax using map()
const productWithTax = products.map((p) => ({
  ...p,
  totalPrice: p.price + p.price * rate,
}));

console.log("Products with tax : ", productWithTax);

// Fliter products above ₹20000 using filter()
const expensiveProducts = productWithTax.filter((p) => p.totalPrice > 20000);
console.log("Expensive Products : ", expensiveProducts);

// Calculate grand total using reduce()
const grandTotal = productWithTax.reduce((sum, p) => sum + p.totalPrice, 0);
console.log(`Grand Total Of All Products : ${grandTotal}`);
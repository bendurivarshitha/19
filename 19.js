console.log(`5 + 7 = ${5 + 7}`);
const multiLineString = `This is the first line.
This is the second line.
This is the third line.`;
console.log(multiLineString);
const firstName = "John";
const lastName = "Doe";
console.log(`${firstName} ${lastName}`);


const square = n => n * n;
console.log(square(5)); 
const objWithArrow = {
  value: 50,
  test: () => console.log(this.value)
};
console.log("Using arrow function:");
objWithArrow.test(); 
const objWithNormalFunction = {
  value: 50,
  test: function() { console.log(this.value); }
};
console.log("Using normal function:");
objWithNormalFunction.test(); 



const product = { name: "Pen", price: 10 };
const productCopy = { ...product };
console.log("Shallow Copy:", productCopy);
const a = { x: 1 };
const b = { y: 2 };
const mergedObject = { ...a, ...b };
console.log("Merged Object:", mergedObject);
function maxValue(...nums) {
  return Math.max(...nums);
}
console.log("Max Value:", maxValue(1, 2, 3, 4, 5));



const arr = [10, 20, 30];
const [a, b] = arr;
console.log(a); 
console.log(b); 
const laptop = { brand: "Dell", ram: "8GB" };
const { brand } = laptop;
console.log(brand); 
const info = {};
const result = info?.user?.name;
console.log(result);

for (var i = 0; i < 3; i++) {}
console.log(i);
try {
  for (let j = 0; j < 3; j++) {}
  console.log(j);
} catch (error) {
  console.error(error.message); 
}
const PI = 3.14;
try {
  PI = 2.71; 
} catch (error) {
  console.error(error.message); 
}
console.log(PI); 
let kmph = 65; 
let speed = kmph > 60 ? "Fast" : "Normal";
console.log(speed);


let age = 20; 
let ageStatus = age >= 18 ? "Adult" : "Minor";
console.log(ageStatus);


let number = -5; 
let classification = number > 0 ? "Positive" : (number === 0 ? "Zero" : "Negative");
console.log(classification);


const nums = [1, 2, 3];
const newNums = [...nums, 4, 5];
console.log(newNums); 
const a = ["x", "y"];
const b = ["z"];
const combined = [...a, ...b];
console.log(combined); 
function printNames(...args) {
  return args;
}
console.log(printNames("A", "B", "C"));


const user1 = { id: 101, status: "active" };
const { id, status } = user1;
console.log(id);     
console.log(status); 
const id2 = 101;
const role = "admin";
const user2 = { id: id2, role };
console.log(user2); 
const name = "John Doe";
const age = 30;
const user3 = {
  name,
  age,
  greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
};
user3.greet(); 

const date = new Date();
const day = date.getDate();
const month = date.getMonth() + 1; 
const year = date.getFullYear();

const formattedDate = `${day}/${month}/${year}`;
console.log(formattedDate); 


const add = (a, b) => a + b;
console.log(add(5, 3)); 
const isAdult = age => age >= 18;
console.log(isAdult(21)); 
console.log(isAdult(17)); 


const double = num => num * 2;
console.log(double(4)); 


let originalArray = [1, 2, 3, 4, 5];
let clonedArray = [...originalArray];
console.log("Cloned Array:", clonedArray);

let newArray = [100, ...originalArray];
console.log("Array with 100 added to the beginning:", newArray);


let obj1 = { a: 1, b: 2, c: 3 };
let obj2 = { c: 100, d: 4, e: 5 };
let mergedObj = { ...obj1, ...obj2 };
console.log("Merged Object:", mergedObj);

const user = {
  name: "Alex",
  address: {
    city: "Bangalore"
  }
};


console.log(user?.address?.city); 
console.log(user?.job?.title); 
const userWithoutAddress = {
  name: "Alex"
};
try {
  console.log(userWithoutAddress.address.city); 
} catch (error) {
  console.error(error); 
}


console.log(userWithoutAddress?.address?.city); 
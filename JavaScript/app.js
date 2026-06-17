// Variable and Data Type

// Data Types allows us to organize our data into different types
// String
// Number
// Boolean
// Undefined
// Null

// STRINGS
// Can be used in form of "", '', or ``
console.log("Hello World, I am learning  JavaScript!");
console.log("Even if I write 1 2 3 @ % &, they are all strings");

// Concatenation of strings
console.log("Manny " + "Johnson");

// How to get the first character of a string

// In programming,indexing starts from "0"
console.log("GOOGLE"[5]); // This logs "E" to the console

// Another method of indexing

// Returning the length of a string
console.log("Manny".length); // logs 5 to the console

let string = "JavaScript";

console.log(string);
console.log(string.length);
// String length - 1 = length of string minus 1, and return the character in indexing form
// String length = 10 characters
// Length - 1 = 9 characters
// The letter in index "9" is "t", so the result is "t"
console.log(string[string.length - 1]);

// NUMBERS
// Arithmetic operations like +, -, /, % (remainder) can be performed in numbers
// It uses the BODMAS / PEDMAS structure

// BOOLEANS - true or false values
// Can be used for conditional statements and comparison

// NULL & UNDEFINED
// Null = intentionally stating that the value should be nothing.

let code = null;

// Undefined is when the value is not specified or not set.

// NaN = not a number
// Doing operations that aren't a number

// VARIABLES = used to store a piece of data that can be accessed and used multiple times
let intro = "I am a Dev.";

console.log(intro);
console.log(intro);
console.log(intro);

// Variable Declaration Method = let, const and var
// let and const are the best ways to declare variables

// Naming Variables

let userEmail = "manny@gmail.com";
console.log(userEmail);

let age = 23;
age = 24;
age = age + 1;

console.log(age);

let fullName = "Manny Johnson";
console.log(fullName);

const birthYear = 2002;
// const cannot be re-assigned another value
console.log(birthYear);

let quiz = "Currency Converter ==>";
console.log(quiz);

// Currency Converter

// $AUD to $USD Formula:

// $AUD = $USD * 1.5

let USD = 1200;
let AUD = USD * 1.5;

console.log(AUD);

// Comparison Operators
// They return true or false values too
// >, <, >=, <=

// EQUALITY OPERATORS
// This is an assignment operator

// == means equal to (loose equality operator)

// === is a sttict equality operator that can only be equal, if the data type is also equal

// != this mean not qeual to

// !== strict not equal

let comparison = "4" == 4;

console.log(comparison);

let compare = "5" === 5;

console.log(compare);

// Conditional Statements
let hasAccess = !true;
let signedIn = true;

// if, else, and else-if statement
if (hasAccess === true) {
  console.log("Show user the video");
} else if (signedIn === true) {
  console.log("Tell user to upgrade their account");
} else {
  console.log("User should subscribe to have access");
}

let clubAge = 10;

if (clubAge > 18) {
  console.log(`You can enter the club. You are ${clubAge} years old`);
} else if (clubAge === 18) {
  console.log(`welcome to the club`);
} else {
  console.log(`You are ${clubAge} years old. Go back!`);
}
// ` ${I can take variable names and calculations} ` is known as template literals

// Logical Operators
// && -> AND : will be true if both conditions are true
// || -> OR : will be true if at least one condition is true

let accessAge = 19;
let hasID = true;

if (accessAge >= 18 && hasID === true) {
  console.log("You may enter the club");
}

if (accessAge >= 18 || hasID) {
  console.log("You may enter the club");
}

// Falsey Values = a value that returns false when converted to a boolean
// undefined, null, NaN, 0, "empty string", false

// Ternary Operators: A shortcut to write if else statement
// (if) condition (is true) ? "Run this action" : (else) "Run this action"

let isRaining = true;

isRaining ? console.log("It is Raining.") : console.log("It is not raining.");

// Storing Ternary into variable
let entry =
  accessAge >= 18 && hasID
    ? "You have an access"
    : "You do not have an access!";

console.log(entry);

// Challenge

let loggedIn = true;
let isA_Member = !true;

let showVideo =
  loggedIn && isA_Member ? "Show the video" : "Don't show the video";

console.log(showVideo);

// Loops: used to repeat a code until a certain conditon is met.

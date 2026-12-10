// Password Generator:﻿

// Task: Write a JavaScript program that asks the user for a password length and generates a random password, then shows it in an alert.

// Requirements

// Use prompt to ask for the password length and convert it to a number using parseInt.
// Validate the input using if/else:
// If the length is less than 8, show an alert: "Password must be at least 8 characters."
// If the length is more than 20, show an alert: "Maximum 20 characters allowed."
// Create four arrays: lowercase letters, uppercase letters, numbers, and symbols (! @ # $ % & *).
// Use a for loop that runs once for each character in the password. In each round, pick a
//  random array, then a random character from it (Math.random() and Math.floor()), and add it to the password string.
// Show the final password and its length in an alert.
// Example: Your password is: aK7#mP2x (Length: 8)




// let length = parseInt(prompt("Enter password length:"));

// if (length < 8) {
//     alert("Password must be at least 8 characters.");
// }
// else if (length > 20) {
//     alert("Maximum 20 characters allowed.");
// }
// else {
//     let lowercase = "abcdefghijklmnopqrstuvwxyz".split("");
//     let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
//     let numbers = "0123456789".split("");
//     let symbols = "!@#$%&*".split("");

//     let allArrays = [lowercase, uppercase, numbers, symbols];

//     let password = "";

//     for (let i = 0; i < length; i++) {

//         // Pick a random array
//         let randomArray = Math.floor(Math.random() * allArrays.length);

//         // Pick a random character
//         let randomIndex = Math.floor(
//             Math.random() * allArrays[randomArray].length
//         );

//         password += allArrays[randomArray][randomIndex];
//     }

//     alert("Your password is: " + password +
//           " (Length: " + password.length + ")");
// }
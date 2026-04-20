// =======================
// Task 1: Initialize Array
// =======================

// Create array of size 7 and fill with "Hello"
let array1 = new Array(7).fill("Hello");

console.log("Task 1:", array1);
// Expected: ["Hello", "Hello", "Hello", "Hello", "Hello", "Hello", "Hello"]


// =======================
// Task 2: Update Part of Array
// =======================

// Fill part of the array (index 2 to 5) with "Hi"
array1.fill("Hi", 2, 5);

console.log("Task 2:", array1);
// Example result: ["Hello", "Hello", "Hi", "Hi", "Hi", "Hello", "Hello"]


// =======================
// Task 3: For Loop Array
// =======================

// Create new array of size 5
let array2 = new Array(5);

// Populate using for loop
for (let i = 0; i < array2.length; i++) {
    array2[i] = i * 10;
}

console.log("Task 3:", array2);
// Expected: [0, 10, 20, 30, 40]
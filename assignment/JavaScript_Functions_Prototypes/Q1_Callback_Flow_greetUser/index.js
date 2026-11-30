// Q1: Callback flow - greetUser(name, callback)

// The callback function that runs AFTER the greeting
function showEndMessage() {
  console.log("Welcome to the course!"); // step 3
}

// A function that receives another function as an argument
function greetUser(name, callback) {
  console.log(`Hello ${name}`);         // step 2
  callback();                           // step 3: call the function that was passed in
}

console.log("Step 1: calling greetUser");
greetUser("Kunal", showEndMessage);     // pass the function itself (no parentheses)
console.log("Step 4: back in the main program");
// Flow: main -> greetUser prints Hello -> callback prints Welcome -> control returns to main

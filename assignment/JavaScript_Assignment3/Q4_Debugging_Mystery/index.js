"use strict";
// Q4: Debugging Mystery

// 1. The ORIGINAL (buggy) code
function showMessageBroken() {
  greeting = "Welcome"; // undeclared variable
  console.log(greeting);
}

try {
  showMessageBroken();
} catch (error) {
  // Why: in strict mode, assigning to a variable that was never declared does
  // NOT silently create a global any more. It throws a ReferenceError.
  console.log(`Original code threw -> ${error.name}: ${error.message}`);
}

// 2. The FIX: declare the variable (let/const) so it has a clear scope
function showMessage() {
  const greeting = "Welcome"; // block/function scoped, no accidental global
  // debugger; // WATCH: add "greeting" in the Watch panel and see the Call Stack:
  //              showMessage <- (anonymous / module)
  console.log(greeting);
}
showMessage();

// Scope rule change: sloppy mode would have created window.greeting (a global leak);
// strict mode forces every variable to be declared, so typos are caught early.

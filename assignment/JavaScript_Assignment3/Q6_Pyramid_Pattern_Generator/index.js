"use strict";
// Q6: Pyramid Pattern Generator

// 3. Outer loop limit controlled by user input (default = 5)
//    Run:  node q06_pyramid.js 6
const userInput = Number(process.argv[2]);
const limit = Number.isInteger(userInput) && userInput > 0 ? userInput : 5;

console.log(`Pattern with ${limit} rows:`);
for (let row = 1; row <= limit; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += "* ";               // build one row
  }
  console.log(line.trim());
}

// 1/2. let vs var: the loop output is identical, but the variable lives differently
for (var v = 0; v < 3; v++) { /* loop */ }
console.log(`After loop, var v is still visible: ${v}`); // 3 (leaks out of the loop)
try {
  for (let l = 0; l < 3; l++) { /* loop */ }
  console.log(typeof l);                                 // "undefined" (block scoped)
} catch (e) { console.log(e.message); }

// Variable re-use: closures capture ONE shared var but a NEW let each iteration
const withVar = [], withLet = [];
for (var a = 0; a < 3; a++) withVar.push(() => a);
for (let b = 0; b < 3; b++) withLet.push(() => b);
console.log("var closures:", withVar.map((f) => f()));   // [3, 3, 3]
console.log("let closures:", withLet.map((f) => f()));   // [0, 1, 2]
// debugger; // step through with F10 and watch "a" and "b" in the Watch panel
// 4. Strict mode catches an undeclared loop variable
try {
  new Function('"use strict"; for (k = 0; k < 3; k++) {}')();
} catch (error) {
  console.log(`Undeclared loop variable -> ${error.name}: ${error.message}`);
}

"use strict";
// Q5: Hoisting Lab - The Sequence Trap

// ---- Part 1: the original code ----
// Memory state before any line runs (creation phase):
//   score     -> var,      hoisted, value = undefined
//   announce  -> function, hoisted, fully available (name + body)
//   status    -> let,      hoisted but in the Temporal Dead Zone until its line runs
//   startGame -> function, hoisted, fully available
console.log(score);             // undefined (var exists, not assigned yet)
announce();                     // "Game started" (function declaration is hoisted)
var score = 50;
function announce() { console.log("Game started"); }
let status = "ready";
startGame();                    // works: called AFTER status was initialised
function startGame() {
  console.log(status);          // "ready"
}

// ---- The trap: calling startGame BEFORE the let line ----
function trap() {
  try {
    showLevel();                // function is hoisted, so it runs...
    let level = "hard";         // ...but level is still in the TDZ here
    function showLevel() { console.log(level); }
  } catch (error) {
    console.log(`Trap -> ${error.name}: ${error.message}`);
  }
}
trap();

// ---- Part 2: the fixed version (declare and assign BEFORE use) ----
function fixed() {
  var score2 = 50;              // assigned before it is read
  console.log(score2);          // 50
  let status2 = "ready";        // initialised before startGame2 runs
  function startGame2() { console.log(status2); }
  startGame2();                 // ready
}
fixed();

// ---- Part 3: arrow functions (function expressions) ----
function arrowVersion() {
  try {
    announceArrow();            // TDZ: const is hoisted but not initialised
  } catch (error) {
    console.log(`Arrow before definition -> ${error.name}: ${error.message}`);
  }
  const announceArrow = () => console.log("Game started (arrow)");
  announceArrow();              // works after the definition
}
arrowVersion();
// Difference: function declarations are hoisted WITH their body, arrow functions
// stored in const/let are not usable until their line has executed.

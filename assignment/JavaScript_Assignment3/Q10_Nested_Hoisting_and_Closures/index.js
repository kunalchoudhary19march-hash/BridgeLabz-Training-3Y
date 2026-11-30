"use strict";
// Q10: Nested Hoisting and Closures

function outer() {
  console.log(count);       // undefined: outer's own "count" is hoisted (value not set yet)
  var count = 5;

  function inner() {
    console.log(count);     // undefined: inner has its OWN hoisted "count", it does not see outer's 5
    var count = 10;
  }
  inner();
}
outer();
// Predicted output: undefined
//                   undefined

// 2. Separate memory contexts
//    Each function call creates its own execution context. During its creation phase
//    "var count" is hoisted to the top of THAT function only, as undefined.
//    inner's local "count" shadows outer's "count", so the 5 is never reached.

// 3. Inner as an arrow function
function outerArrow() {
  var count = 5;
  const inner = () => {
    console.log(count);     // undefined again: an arrow function has its own var scope
    var count = 10;
  };
  inner();                  // must be called AFTER the const line (not hoisted like a declaration)
}
outerArrow();
// Behaviour change: hoisting of var inside is the same, but the arrow itself cannot
// be called before its definition (TDZ), and it has no own "this" or "arguments".

// 4. Debug session: set a breakpoint on each console.log, press F5 in VS Code.
//    Call stack flow: (anonymous module) -> outer -> inner
//    Watch "count": it is undefined in BOTH frames; use the Scope panel to see
//    two different "count" variables (one per Local scope).
//    Closure fix: remove "var count = 10" from inner so it reads outer's 5 via closure.
function outerFixed() {
  var count = 5;
  function inner() { console.log(count); } // closure over outer's count
  inner();                                 // 5
}
outerFixed();

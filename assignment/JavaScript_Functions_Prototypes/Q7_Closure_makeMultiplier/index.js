// Q7: Closure - makeMultiplier(multiplier)

function makeMultiplier(multiplier) {
  // The returned function "remembers" multiplier from this outer scope
  return function (number) {
    return number * multiplier;
  };
}

const triple = makeMultiplier(3);
const double = makeMultiplier(2);

console.log(triple(5));  // 15
console.log(double(5));  // 10
console.log(triple(10)); // 30

// HOW THE CLOSURE WORKS:
// 1. makeMultiplier(3) runs and creates the variable multiplier = 3.
// 2. It returns the inner function and then finishes. Normally multiplier would be gone.
// 3. But the inner function still uses multiplier, so JavaScript keeps that variable alive.
//    The inner function + its remembered outer variables = a closure.
// 4. Each call to makeMultiplier makes a separate closure: triple remembers 3, double remembers 2.

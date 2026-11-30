"use strict";
// Q7: Smart Calculator

const operations = ["add", "divide", "power", "root", "subtract"];
const num1 = 25, num2 = 0;

// Custom error classes
// (each sets this.name so the error type shows up in the summary)
class InvalidOperationError extends Error {
  constructor(message) { super(message); this.name = "InvalidOperationError"; }
}
class DivideByZeroError extends Error {
  constructor(message) { super(message); this.name = "DivideByZeroError"; }
}
class NegativeRootError extends Error {
  constructor(message) { super(message); this.name = "NegativeRootError"; }
}

function calculate(operation, a, b) {
  switch (operation) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "divide":
      if (b === 0) throw new DivideByZeroError("Cannot divide by zero");
      return a / b;
    case "power":
      return Math.pow(a, b);
    case "root":
      if (a < 0) throw new NegativeRootError("Cannot take the root of a negative number");
      return Math.sqrt(a);
    default:
      throw new InvalidOperationError(`Unknown operation: ${operation}`);
  }
}

function run(list, a, b) {
  console.log(`--- Calculator summary (num1 = ${a}, num2 = ${b}) ---`);
  for (const op of list) {
    try {
      console.log(`${op.padEnd(9)}: ${calculate(op, a, b)}`);
    } catch (error) {
      console.log(`${op.padEnd(9)}: ERROR (${error.name}) ${error.message}`);
    }
  }
}

run(operations, num1, num2);
// Extra tests: unrecognised operation and root of a negative number
run(["modulo", "root"], -9, 3);

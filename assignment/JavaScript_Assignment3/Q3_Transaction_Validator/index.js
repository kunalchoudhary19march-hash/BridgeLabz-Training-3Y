"use strict";
// Q3: Transaction Validator

const transactions = [
  { id: 1, amount: 2000 },
  { id: 2, amount: -500 },
  { id: 3 },
  null,
];

// Custom error classes
class NegativeAmountError extends Error {}
class MissingFieldError extends Error {}
class NullEntryError extends Error {}

function validate(transaction) {
  if (transaction === null) throw new NullEntryError("Transaction is null");
  if (transaction.id === undefined || transaction.amount === undefined) {
    throw new MissingFieldError(`Missing id or amount (id=${transaction.id})`);
  }
  if (transaction.amount < 0) {
    throw new NegativeAmountError(`Negative amount ${transaction.amount} (id=${transaction.id})`);
  }
  return transaction;
}

const valid = [];
const invalid = [];

for (let i = 0; i < transactions.length; i++) {
  const current = transactions[i];
  // debugger; // BREAKPOINT: pause here in VS Code and watch i, current, valid, invalid
  try {
    valid.push(validate(current));
  } catch (error) {
    // Categorise the error by its type
    invalid.push({ index: i, type: error.constructor.name, message: error.message });
  }
}

console.log("--- Final Report ---");
console.log("Successful transactions:", valid.length, valid);
console.log("Failed transactions    :", invalid.length);
console.table(invalid);

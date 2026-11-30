"use strict";
// Q9: JSON Audit

const rawData = [
  '{"user":"Alex","age":25}',
  '{"id":2}',
  '{invalid}',
  '{"user":"Mina","age":"22"}',
  '{"user":"Tom","age":"16"}',  // extra bonus test: an under-18 user
];

const cleanData = [];

for (let i = 0; i < rawData.length; i++) {
  const lineNumber = i + 1;
  // debugger; // step with F10: on bad JSON, control jumps from JSON.parse straight to catch
  try {
    const entry = JSON.parse(rawData[i]);          // may throw SyntaxError

    // Detect missing keys
    const missing = ["user", "age"].filter((key) => !(key in entry));
    if (missing.length > 0) {
      throw new Error(`Missing key(s): ${missing.join(", ")}`);
    }
    cleanData.push(entry);
  } catch (error) {
    console.log(`Line ${lineNumber}: ${error.name} - ${error.message}`);
  }
}

console.log("\nClean entries:", cleanData);

// Bonus: convert age to Number and filter out users under 18
const adults = cleanData
  .map((entry) => ({ ...entry, age: Number(entry.age) }))
  .filter((entry) => entry.age >= 18);
console.log("Adults (age >= 18):", adults);

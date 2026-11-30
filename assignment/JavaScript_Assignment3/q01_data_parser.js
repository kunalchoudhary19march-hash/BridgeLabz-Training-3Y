"use strict";
// Q1: Dynamic Data Parser

const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];

const validNumbers = []; // values that are real numbers
const invalidValues = []; // values we skip but log separately

for (let i = 0; i < apiData.length; i++) {
  const value = apiData[i];

  // Three conversions of the same raw value
  const asNumber = Number(value);
  const asBoolean = Boolean(value); // note: Boolean("false") is TRUE (non-empty string)
  const asString = String(value);

  // A value is invalid if it is missing, blank, or converts to NaN.
  // (Number(" ") is 0 and Number(null) is 0, so they must be checked by hand.)
  const isMissing = value === null || value === undefined;
  const isBlank = typeof value === "string" && value.trim() === "";
  const isInvalid = isMissing || isBlank || Number.isNaN(asNumber);

  if (isInvalid) {
    invalidValues.push(asString);
  } else {
    validNumbers.push(asNumber);
  }

  // Conditional formatting of each report line
  const status = isInvalid ? "INVALID (skipped)" : "VALID";
  console.log(
    `[${i}] raw=${JSON.stringify(value)} | Number=${asNumber} | Boolean=${asBoolean} | ` +
    `String="${asString}" -> ${status}`
  );
}

console.log("\n--- Summary ---");
console.log("Valid numeric data :", validNumbers);
console.log("Invalid values     :", invalidValues);
console.log(`Valid: ${validNumbers.length}, Invalid: ${invalidValues.length}`);

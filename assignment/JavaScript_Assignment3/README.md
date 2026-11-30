# JavaScript Assignment 3: Type Coercion, Errors, Strict Mode, Hoisting & Debugging — Solutions

**Student:** Kunal Choudhary  
**Repository:** [BridgeLabz-Training-3Y](https://github.com/kunalchoudhary19march-hash/BridgeLabz-Training-3Y)  

This directory contains the verified Node.js-compatible solutions for **JavaScript Assignment 3**. Core JavaScript only (no frameworks or libraries) — covering explicit type coercion (`Number`, `Boolean`, `String`), strict mode rules, `try...catch` error handling, custom `Error` subclasses, execution-context hoisting and the Temporal Dead Zone (TDZ), `var` vs. `let` scoping & closures, `switch`-based calculator design, JSON auditing, and nested hoisting/debugging workflows.

---

## Table of Contents

| Question | Topic & Description | Direct Link | File |
| :--- | :--- | :--- | :--- |
| **Q1** | **Dynamic Data Parser**: Converts mixed API values to `Number`, `Boolean`, and `String`, separating valid numbers from missing, blank, or `NaN` entries. | [View Q1](./Q1_Dynamic_Data_Parser/) | `q01_data_parser.js` |
| **Q2** | **Employee Bonus Calculator**: Demonstrates `"use strict"`, string-to-number conversion, missing property & `NaN` validation, and `try...catch` error handling. | [View Q2](./Q2_Employee_Bonus_Calculator/) | `q02_bonus_calculator.js` |
| **Q3** | **Transaction Validator**: Implements custom error classes (`NegativeAmountError`, `MissingFieldError`, `NullEntryError`) and summarizes failures with `console.table()`. | [View Q3](./Q3_Transaction_Validator/) | `q03_transaction_validator.js` |
| **Q4** | **Debugging Mystery**: Contrasts undeclared variable assignment under `"use strict"` (`ReferenceError`) with proper `const`/`let` scoping. | [View Q4](./Q4_Debugging_Mystery/) | `q04_debugging_mystery.js` |
| **Q5** | **Hoisting Lab: The Sequence Trap**: Demonstrates creation-phase hoisting (`var`, function declarations), the `let`/`const` TDZ trap, fixed ordering, and arrow-function expressions. | [View Q5](./Q5_Hoisting_Lab/) | `q05_hoisting_lab.js` |
| **Q6** | **Pyramid Pattern Generator**: Builds a star pyramid with optional CLI row count (`node q06_pyramid.js 6`), compares `var` vs. `let` loop closures, and tests strict-mode loop checks. | [View Q6](./Q6_Pyramid_Pattern_Generator/) | `q06_pyramid.js` |
| **Q7** | **Smart Calculator**: `switch`-based arithmetic calculator with custom `DivideByZeroError`, `NegativeRootError`, and `InvalidOperationError` classes. | [View Q7](./Q7_Smart_Calculator/) | `q07_smart_calculator.js` |
| **Q8** | **Strict Mode Showdown**: Compares sloppy mode vs. `"use strict"` via `new Function()` for duplicate parameters, undeclared variables, and `delete` on identifiers, plus an ES6 fix. | [View Q8](./Q8_Strict_Mode_Showdown/) | `q08_strict_showdown.js` |
| **Q9** | **JSON Audit**: Parses JSON records with `try...catch`, validates required keys (`user`, `age`), logs line numbers on failure, and filters adult users (`age >= 18`). | [View Q9](./Q9_JSON_Audit/) | `q09_json_audit.js` |
| **Q10** | **Nested Hoisting and Closures**: Explains nested `var` hoisting and shadowing across execution contexts, arrow-function scope, and closure-based resolution. | [View Q10](./Q10_Nested_Hoisting_and_Closures/) | `q10_nested_hoisting.js` |

---

## Directory Structure

```text
JavaScript_Assignment3/
├── q01_data_parser.js
├── q02_bonus_calculator.js
├── q03_transaction_validator.js
├── q04_debugging_mystery.js
├── q05_hoisting_lab.js
├── q06_pyramid.js
├── q07_smart_calculator.js
├── q08_strict_showdown.js
├── q09_json_audit.js
├── q10_nested_hoisting.js
├── Q1_Dynamic_Data_Parser/
│   └── index.js
├── Q2_Employee_Bonus_Calculator/
│   └── index.js
├── Q3_Transaction_Validator/
│   └── index.js
├── Q4_Debugging_Mystery/
│   └── index.js
├── Q5_Hoisting_Lab/
│   └── index.js
├── Q6_Pyramid_Pattern_Generator/
│   └── index.js
├── Q7_Smart_Calculator/
│   └── index.js
├── Q8_Strict_Mode_Showdown/
│   └── index.js
├── Q9_JSON_Audit/
│   └── index.js
├── Q10_Nested_Hoisting_and_Closures/
│   └── index.js
└── README.md
```

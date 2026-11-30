# JavaScript Functions & Prototypes — Solutions

**Student:** Kunal Choudhary  
**Repository:** [BridgeLabz-Training-3Y](https://github.com/kunalchoudhary19march-hash/BridgeLabz-Training-3Y)  

This directory contains the verified Node.js-compatible solutions for **JavaScript Functions & Prototypes** (Q1–Q9). Core JavaScript only (no frameworks or libraries) — covering callback execution flow, higher-order array callbacks, `this` binding in arrow vs. regular functions, constructor functions and shared prototype methods, prototype-based inheritance (`Object.create` and `call`), multi-level prototype chains, lexical closures, custom `Array.prototype.myMap()`, and ES6 `class`/`extends`/`super()` syntax sugar compared with prototypes.

---

## Table of Contents

| Question | Topic & Description | Direct Link | File |
| :--- | :--- | :--- | :--- |
| **Q1** | **Callback Flow: `greetUser`**: Demonstrates passing a callback function (`showEndMessage`) without parentheses and executing it after greeting the user. | [View Q1](./Q1_Callback_Flow_greetUser/) | `q01_callback_greeting.js` |
| **Q2** | **`applyOperation` with Callbacks**: Higher-order function iterating over `[1, 2, 3, 4]` with `double` and `square` arrow callbacks. | [View Q2](./Q2_applyOperation_with_Callbacks/) | `q02_apply_operation.js` |
| **Q3** | **Arrow Function and `this`**: Explains why `this.name` is `undefined` inside an arrow method and fixes it using a regular function method. | [View Q3](./Q3_Arrow_Function_and_this/) | `q03_this_arrow.js` |
| **Q4** | **Car Constructor and Prototype Method**: Defines `Car(brand, model)` with a shared `Car.prototype.getDetails()` method and verifies method sharing with `hasOwnProperty()`. | [View Q4](./Q4_Car_Constructor_and_Prototype_Method/) | `q04_car_prototype.js` |
| **Q5** | **Person and Student Inheritance**: Links `Student.prototype` to `Person.prototype` using `Object.create()` and `Person.call()`, demonstrating `instanceof` and prototype lookup. | [View Q5](./Q5_Person_and_Student_Inheritance/) | `q05_person_student.js` |
| **Q6** | **Prototype Chain: Person, Faculty, Professor**: Three-level prototype inheritance chain where `Professor` accesses methods from all ancestor prototypes. | [View Q6](./Q6_Prototype_Chain_Person_Faculty_Professor/) | `q06_prototype_chain.js` |
| **Q7** | **Closure: `makeMultiplier`**: Factory function returning closures (`triple`, `double`) that retain separate `multiplier` lexical environments. | [View Q7](./Q7_Closure_makeMultiplier/) | `q07_closure_multiplier.js` |
| **Q8** | **Custom `myMap()` on Arrays**: Adds a non-enumerable `Array.prototype.myMap` via `Object.defineProperty()` supporting `(element, index, array)` and `thisArg`. | [View Q8](./Q8_Custom_myMap_on_Arrays/) | `q08_my_map.js` |
| **Q9** | **ES6 Classes: `extends` and `super()`**: Rewrites `Person`/`Student` using ES6 classes and proves behavioral equivalence with constructor/prototype inheritance. | [View Q9](./Q9_ES6_Classes_extends_and_super/) | `q09_es6_classes.js` |

---

## Directory Structure

```text
JavaScript_Functions_Prototypes/
├── q01_callback_greeting.js
├── q02_apply_operation.js
├── q03_this_arrow.js
├── q04_car_prototype.js
├── q05_person_student.js
├── q06_prototype_chain.js
├── q07_closure_multiplier.js
├── q08_my_map.js
├── q09_es6_classes.js
├── Q1_Callback_Flow_greetUser/
│   └── index.js
├── Q2_applyOperation_with_Callbacks/
│   └── index.js
├── Q3_Arrow_Function_and_this/
│   └── index.js
├── Q4_Car_Constructor_and_Prototype_Method/
│   └── index.js
├── Q5_Person_and_Student_Inheritance/
│   └── index.js
├── Q6_Prototype_Chain_Person_Faculty_Professor/
│   └── index.js
├── Q7_Closure_makeMultiplier/
│   └── index.js
├── Q8_Custom_myMap_on_Arrays/
│   └── index.js
├── Q9_ES6_Classes_extends_and_super/
│   └── index.js
└── README.md
```

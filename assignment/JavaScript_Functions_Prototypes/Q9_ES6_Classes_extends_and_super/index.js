// Q9: Person -> Student with ES6 classes, compared with the prototype version

// ---------- ES6 class version ----------
class PersonClass {
  constructor(name) {
    this.name = name;
  }
  printName() {
    console.log(`Name: ${this.name}`);
  }
}

class StudentClass extends PersonClass {
  constructor(name, branch) {
    super(name);               // calls the parent constructor (like Person.call(this, name))
    this.branch = branch;
  }
  printBranch() {
    console.log(`Branch: ${this.branch}`);
  }
  printDetails() {
    this.printName();
    this.printBranch();
  }
}

// ---------- Prototype version (from Q5) ----------
function Person(name) { this.name = name; }
Person.prototype.printName = function () { console.log(`Name: ${this.name}`); };

function Student(name, branch) {
  Person.call(this, name);
  this.branch = branch;
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;
Student.prototype.printBranch = function () { console.log(`Branch: ${this.branch}`); };
Student.prototype.printDetails = function () { this.printName(); this.printBranch(); };

// ---------- Compare behaviour ----------
const classStudent = new StudentClass("Aarav", "Computer Science");
const protoStudent = new Student("Aarav", "Computer Science");

console.log("Class version:");
classStudent.printDetails();
console.log("Prototype version:");
protoStudent.printDetails();

console.log("--- Same behaviour? ---");
console.log("Same own properties:", JSON.stringify(classStudent) === JSON.stringify(protoStudent));
console.log("Class instanceof PersonClass:", classStudent instanceof PersonClass);
console.log("Proto instanceof Person     :", protoStudent instanceof Person);
console.log("Methods live on prototype (class)    :", !classStudent.hasOwnProperty("printName"));
console.log("Methods live on prototype (function) :", !protoStudent.hasOwnProperty("printName"));
console.log("typeof StudentClass:", typeof StudentClass); // "function": classes are syntax sugar over prototypes

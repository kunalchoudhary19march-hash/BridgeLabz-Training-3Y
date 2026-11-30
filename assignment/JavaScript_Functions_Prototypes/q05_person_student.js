// Q5: Person -> Student inheritance with prototypes

function Person(name) {
  this.name = name;
}
Person.prototype.printName = function () {
  console.log(`Name: ${this.name}`);
};

function Student(name, branch) {
  Person.call(this, name);              // run Person's constructor to set this.name
  this.branch = branch;
}

// Link the prototype chain: Student.prototype -> Person.prototype
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student; // restore the constructor reference

Student.prototype.printBranch = function () {
  console.log(`Branch: ${this.branch}`);
};
Student.prototype.printDetails = function () {
  this.printName();                     // inherited from Person
  this.printBranch();                   // from Student
};

const student = new Student("Aarav", "Computer Science");
student.printDetails();

// Prototype chain demonstration
console.log("--- Prototype chain ---");
console.log("student instanceof Student:", student instanceof Student);
console.log("student instanceof Person :", student instanceof Person);
console.log("Student.prototype is student's proto:", Object.getPrototypeOf(student) ===
  Student.prototype);
console.log("Person.prototype is next in chain  :", Object.getPrototypeOf(Student.prototype) ===
  Person.prototype);
console.log("printName is own property of student?", student.hasOwnProperty("printName")); // false
// Lookup order: student -> Student.prototype -> Person.prototype -> Object.prototype -> null

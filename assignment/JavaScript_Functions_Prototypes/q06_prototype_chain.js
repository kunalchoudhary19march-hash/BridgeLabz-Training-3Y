// Q6: Person -> Faculty -> Professor

function Person(name) {
  this.name = name;
}
Person.prototype.introduce = function () {
  console.log(`I am ${this.name}.`);
};

function Faculty(name, department) {
  Person.call(this, name);
  this.department = department;
}
Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;
Faculty.prototype.showDepartment = function () {
  console.log(`I work in the ${this.department} department.`);
};

function Professor(name, department, researchArea) {
  Faculty.call(this, name, department);
  this.researchArea = researchArea;
}
Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;
Professor.prototype.showResearch = function () {
  console.log(`My research area is ${this.researchArea}.`);
};

const professor = new Professor("Dr. Mehta", "Computer Science", "Artificial Intelligence");

// The Professor object reaches methods all the way up the chain
professor.introduce();                  // from Person
professor.showDepartment();             // from Faculty
professor.showResearch();               // from Professor

console.log("--- Chain check ---");
console.log(professor instanceof Professor, professor instanceof Faculty, professor instanceof
  Person);
console.log("Own properties:", Object.keys(professor));
// professor -> Professor.prototype -> Faculty.prototype -> Person.prototype -> Object.prototype

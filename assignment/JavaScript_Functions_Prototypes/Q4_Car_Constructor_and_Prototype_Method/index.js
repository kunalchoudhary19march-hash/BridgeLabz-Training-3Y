// Q4: Constructor function with a prototype method

function Car(brand, model) {
  this.brand = brand; // own properties: every car has its own copy
  this.model = model;
}

// Method added to the prototype: stored ONCE and shared by all cars
Car.prototype.getDetails = function () {
  console.log(`Car: ${this.brand} ${this.model}`);
};

const car1 = new Car("Toyota", "Fortuner");
const car2 = new Car("Hyundai", "Creta");

car1.getDetails();
car2.getDetails();

// Proof of method sharing
console.log("Same method object shared?", car1.getDetails === car2.getDetails);        // true
console.log("car1 owns getDetails?", car1.hasOwnProperty("getDetails"));               // false
console.log("It lives on the prototype:", Car.prototype.hasOwnProperty("getDetails")); // true

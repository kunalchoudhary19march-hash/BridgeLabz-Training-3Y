// Q3: Arrow function vs normal function and "this"

// Arrow function version
const user = {
  name: "Kunal",
  showName: () => {
    console.log(`Arrow function -> this.name = ${this.name}`);
  },
};
user.showName(); // undefined

// WHY undefined? An arrow function has no "this" of its own. It uses the "this" of the
// place where it was WRITTEN (here the top level of the file/module), not the object
// it is called on. At module level "this" is {} (Node) or window (browser), and that
// has no "name" property, so this.name is undefined.
// (In a browser <script>, top-level "this" is window, and window.name is "" - still not "Kunal".)

// Fix: use a normal function (or method shorthand). A normal function gets "this"
// from how it is called: user.showName() -> this === user
const fixedUser = {
  name: "Kunal",
  showName: function () {
    console.log(`Normal function -> this.name = ${this.name}`);
  },
};
fixedUser.showName(); // Kunal

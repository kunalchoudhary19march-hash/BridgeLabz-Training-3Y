// Q8: Custom prototype method myMap() for all arrays

// defineProperty keeps the new method hidden from for...in loops (non-enumerable)
Object.defineProperty(Array.prototype, "myMap", {
  value: function (callback, thisArg) {
    if (typeof callback !== "function") {
      throw new TypeError("myMap needs a function");
    }
    const result = [];
    for (let i = 0; i < this.length; i++) {
      // Like map(): the callback gets (element, index, array)
      result.push(callback.call(thisArg, this[i], i, this));
    }
    return result;
  },
  writable: true,
  configurable: true,
});

console.log([1, 2, 3].myMap((num) => num * 2));               // [2, 4, 6]
console.log(["a", "b"].myMap((letter, index) => `${index}:${letter}`));

// Compare with the built-in map()
const data = [5, 10, 15];
console.log("myMap:", data.myMap((n) => n + 1));
console.log("map  :", data.map((n) => n + 1));
console.log("Same result?", JSON.stringify(data.myMap((n) => n + 1)) ===
  JSON.stringify(data.map((n) => n + 1)));

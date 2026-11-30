// Q8: Strict Mode Showdown
// new Function() bodies do NOT inherit strictness, so each version is tested separately.

const sloppyCode = `
  function demo(a, a) {   // duplicate parameter names
    total = 10;           // undeclared variable
    delete total;         // delete on a plain identifier
    return a;
  }
  return demo(5, 10);
`;
const strictCode = '"use strict";\n' + sloppyCode;

function tryRun(label, code) {
  try {
    const result = new Function(code)();
    console.log(`${label}: ran fine, demo(5, 10) returned ${result} (the SECOND a wins)`);
  } catch (error) {
    console.log(`${label}: ${error.name} -> ${error.message}`);
  }
}

console.log("1. Without \"use strict\" (sloppy mode):");
tryRun("  sloppy", sloppyCode);
delete globalThis.total; // clean up the accidental global created by sloppy mode

console.log("2. With \"use strict\":");
tryRun("  strict", strictCode);

// Each strict-mode error on its own:
const checks = {
  "duplicate parameter": '"use strict"; function f(a, a) {}',
  "undeclared variable": '"use strict"; total = 10;',
  "delete identifier": '"use strict"; var x = 1; delete x;',
};
for (const [name, code] of Object.entries(checks)) {
  try { new Function(code)(); }
  catch (error) { console.log(`  ${name}: ${error.name} -> ${error.message}`); }
}

// 3. Why illegal: duplicate params hide bugs (which "a" is meant?), undeclared
//    assignments create accidental globals from typos, and deleting variables is
//    meaningless because variables are not configurable properties.

// 4. Correct version with ES6 rules (put "use strict" at the top of the file in real code)
function demo(a, b) {    // unique parameter names
  let total = a + b;     // declared variable
  return total;          // no delete needed; scope cleans up automatically
}
console.log("4. Correct version: demo(5, 10) =", demo(5, 10));

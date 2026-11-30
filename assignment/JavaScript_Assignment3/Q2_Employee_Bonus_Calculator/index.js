"use strict"; // no implicit globals: every variable must be declared
// Q2: Employee Bonus Calculator

const employees = [
  { name: "Amit", salary: "45000", years: "5" },
  { name: "Sara", salary: "38000", years: "2" },
  { name: "Kiran", salary: "52000", years: "7" },
  // Extra records to demonstrate try...catch (not part of the given data)
  { name: "Ravi", salary: "abc", years: "3" }, // conversion error
  { name: "Neha", years: "4" }, // missing property
];

function calculateBonus(employee) {
  // Missing property check
  if (employee.salary === undefined || employee.years === undefined) {
    throw new Error(`Missing property for ${employee.name}`);
  }

  // Convert strings to numbers
  const salary = Number(employee.salary);
  const years = Number(employee.years);

  if (Number.isNaN(salary) || Number.isNaN(years)) {
    throw new TypeError(`Cannot convert salary/years for ${employee.name}`);
  }

  // 10% bonus when years > 3, otherwise 5%
  const bonus = years > 3 ? salary * 0.1 : salary * 0.05;
  return { salary, years, bonus };
}

for (const employee of employees) {
  try {
    const { salary, years, bonus } = calculateBonus(employee);
    console.log(
      `Name: ${employee.name} | Salary: ${salary} | Years: ${years} | Bonus: ${bonus.toFixed(2)}`
    );
  } catch (error) {
    console.log(`Error -> ${error.name}: ${error.message}`);
  }
}

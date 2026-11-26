// From an array of 6 employees print the active ones, the average salary and the top scorer using filter,reduce, find and optional chaining.

const employees = [
    { name: "Asha", active: true, salary: 45000, score: 82 },
    { name: "Ravi", active: false, salary: 52000, score: 91 },
    { name: "Kavin", active: true, salary: 60000, score: 95 },
    { name: "Meena", active: true, salary: 48000, score: 78 },
    { name: "Divya", active: false, salary: 55000, score: 88 },
    { name: "Arun", active: true, salary: 50000, score: 91 }
];

const activeEmployees=employees.filter((e)=>e.active === true);

const averageSalary=employees.reduce((total,e)=> total += e.salary, 0) / employees.length;

const topScorer=employees.find((e)=>e.score === 95);

console.log(activeEmployees);
console.log(averageSalary);
console.log(topScorer?.name);
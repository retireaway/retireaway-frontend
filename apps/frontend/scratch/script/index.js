import COUNTRIES from "../../src/data/countries.json" with { type: "json" };

const couple = COUNTRIES.map((country) => country.expenditure.couple).sort(
  (a, b) => a - b,
);

console.log(couple.at(0), couple.at(-1));

const single = COUNTRIES.map((country) => country.expenditure.single).sort(
  (a, b) => a - b,
);

console.log("single", single);
console.log("couple", couple);

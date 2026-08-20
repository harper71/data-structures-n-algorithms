

const stringTest = "cddc";
stringTest.

let reversedString = "";

for (let i = stringTest.length - 1; i >= 0; i--) {
  const string = stringTest[i];
  reversedString += string;
}

console.log(reversedString);


// reverse integer
const reversInt = (integers) => {
  if (typeof integers !== "number") {
    return "the input must be a number";
  }
  const sign = Math.sign(integers);

  const reversedNum = Math.abs(integers)
    .toString()
    .split("")
    .reverse()
    .join("");
  return Number(reversedNum) * sign;
};

// Test cases:
console.log(reversInt(-123)); // -321
console.log(reversInt(5005)); // 5
console.log(reversInt("hi")); // Logs message, returns undefined


function CapitalizeString(string) {
  return string.
}

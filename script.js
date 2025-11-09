let fizz = [];
let buzz = [];
let fizzBuzz = [];
const fizzBuzzFunc = (firstNum, lastNum, multi) => {
  multi.toLowerCase() === "fizz"
    ? console.log(fizz)
    : multi.toLowerCase() === "buzz"
    ? console.log(buzz)
    : multi.toLowerCase() === "fizzbuzz"
    ? console.log(fizzBuzz)
    : console.log("You didn't choose any options!");
  for (let i = firstNum; i <= lastNum; i++) {
    if (i % 3 === 0) fizz.push(i);
    if (i % 5 === 0) buzz.push(i);
    if (i % 3 === 0 && i % 5 === 0) fizzBuzz.push(i);
  }
};
fizzBuzzFunc(
  +prompt("Select your number rang.\nFirst number:"),
  +prompt("Last number:"),
  prompt(
    "Which multiples do you want to see?\nMultiplies 3 = Fizz\nMultiples 5 = Buzz\nOr Both = FizzBuzz"
  )
);
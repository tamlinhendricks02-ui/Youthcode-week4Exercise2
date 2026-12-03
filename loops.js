// Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. 
function sum(num) {
if (typeof num !== 'number' || isNaN(num)) {
return "The value passed is not a number";
}
let total = 0;
for (let i = 0; i <= num; i++) {
total += i;
}
return total;
}
console.log(sum(5));

//Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number.
function factorial(num) {
  if (typeof num !== 'number' || isNaN(num) || num < 0 || !Number.isInteger(num)) {
    return "The value passed is not a valid integer";
  }
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5));


// Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,251] - args[0];
function funkyMath(...args) {
  for (let i = 0; i < args.length; i ++) {
    if (typeof args[i] !== 'number' || isNaN(args[i])) {
      return "One or more arguments are not valid numbers";
    }
  }
  const argCount = args.length;
  if (argCount ===2) {
    return args[1] - args[0];
  }
  if (argCount ===3) {
    return args[0] + args[1] + args[2];
  }
  if (argCount ===4) {
    return (args[0] + args[1]) / (args[2] + args[3]);
  }
}
console.log(funkyMath(8, 2, 3, 5));

// Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
const currentArray = [1, 2, 33, 45, 6, 44];
function removeOddNumbers(arr) {
  const oddNumbers = [];
  for (let i = 0; i < arr.length ; i ++) {
    if (arr[i] % 2 !== 0) {
      oddNumbers.push(arr[i]);
    }
  }
  return oddNumbers.sort((a, b) => a - b);
}
const oddNumbersArray = removeOddNumbers(currentArray);
console.log(oddNumbersArray);

//  Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
const me = {
  firstName: "Lee-Anne",
  lastName: "Davidson",
  favouriteColour: "Purple",
  dreamCar: "Tesla Model S"
}
console.log(me);

//Create and add a new property and value of ‘favourite food’ to the object
me.favouriteFood = "Lasagna";
console.log(me);
console.log('My favourite food is ' + me.favouriteFood);

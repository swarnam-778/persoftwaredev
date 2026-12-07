function add(a, b = 12) {
  if(b > 11){
    return b * 2;
  } else if(a > 3){
    return b;
  }

  return a + b;
}

console.log(add(3)); //24

//ex1
//Create a function that takes in an integer. This function should return the given integer + 7 if the integer is less than 10.
// If the integer is greater than or equal to 10, it should return the given integer - 3.

function addorSubtract(n){
  if(n < 10){
    return n+7;
  }
  else{
    return n - 3;
  }
}

console.log(addorSubtract(10)); //7
console.log(addorSubtract(9)); //16

// Exercise 2
// Write a function, named multiply, that takes two parameters and returns their product. Use arrow function syntax to implicitly return the result.

const multiply = (a,b) => a * b;
console.log(multiply(2,3));

// Exercise 3
// Write a function, named capitalize, that takes a string as a parameter and returns a new string with the first letter capitalized. Use string methods to accomplish this.

const capitalize = inputstr => inputstr[0].toUpperCase() + inputstr.substring(1);
console.log(capitalize("freecodecamp"));
// Exercise 4
// Write a function, named lastLetter, that takes a string as a parameter and returns the last letter of the string. Use string methods to accomplish this.

const lastLetter = inputstr => inputstr[inputstr.length-1]
console.log(lastLetter("Swarna"));

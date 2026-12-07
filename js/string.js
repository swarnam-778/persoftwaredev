let greeting3 = `Swarna's "laptop" `;
let greeting33 = `The learner said, "I'm learning JavaScript!"`;
console.log(greeting3);

// Creating an original string
const originalString = 'Hello World!';

// Concatenation creates a new string
const newString = originalString + ' Have a great day!';

// Changing case creates a new string
const upperCaseString = originalString.toUpperCase();

// Substring extraction creates a new string
const substring = originalString.slice(0, 5);

// Direct modification (which is not allowed and will result in an error)
// Uncommenting the line below will cause an error.
// originalString[0] = 'J';

// Outputting results
console.log('Original String:', originalString);
console.log('Concatenated String:', newString);
console.log('Uppercase String:', upperCaseString);
console.log('Substring:', substring);

//remove trailing space
let greeting = "Hello World!  ";
console.log(greeting.trim());

//loves is present in the World
let sentence = "freeCodeCamp loves The Odin Project!";
let ischkloves = sentence.includes("loves");
console.log(ischkloves);

//Seeing the example below You want to know the index of the last occurrence of the word The in the string.
let sentence1 = "freeCodeCamp loves The Odin Project! The Odin Project is great!"
let lastIndex = sentence1.lastIndexOf("The");
console.log(lastIndex);

let x = 5;
let y = "5";

if (x === y) {
  console.log("x is equal to y");
} else {
  console.log("x is not equal to y");
}

let z = 5;

if (z > 10) {
  console.log("Red");
} else if (z > 5) {
  console.log("Blue");
} else {
  console.log("Green");
}

let isPremium = false;
let membershipDuration = 13;
let isBlocked = false;

if ((isPremium || membershipDuration > 12) && !isBlocked) {
  console.log("Welcome!");
}


let day = "Tuesday";
let activity;
switch (day) {
  case "Monday":
    activity = "Go to the gym";
    break;
  case "Tuesday":
    activity = "Attend coding meetup";
    break;
  case "Wednesday":
    activity = "Watch a movie";
    break;
  case "Thursday":
    activity = "Visit a museum";
    break;
  case "Friday":
    activity = "Dinner with friends";
    break;
  case "Saturday":
    activity = "Hiking in the mountains";
    break;
  case "Sunday":
    activity = "Rest at home";
    break;
  default:
    activity = "Undefined day";
}
console.log(activity);

let condition = true;
let result = condition ? "option 1" : "option 2";
console.log(result);

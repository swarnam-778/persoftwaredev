

// You should have a function named getComputerChoice.
// Your getComputerChoice function should return "rock", "paper", or "scissors" at random.
// Hint: The Math.random method returns a random number that is greater than or equal to 0 and less than 1.
//Think about how you can use this to conditionally return one of the multiple choices. Use console.log() to print the result of the Math.random method to the console and see what you get.

// Your game will keep track of the player’s score. You will write variables to keep track of the player’s score.
// Create two new variables named humanScore and computerScore in the global scope.
// Initialize those variables with the value of 0.

let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    const values = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    //console.log(randomIndex);
    return values[randomIndex];
  }
//console.log(getComputerChoice());

// Your game will be played by a human player. You will write a function that takes the user’s choice and returns it.
// Create a function named getHumanChoice.
// Write the code so that getHumanChoice will return one of the valid choices depending on what the user inputs.
// Hint: Use the prompt() method to get the user’s input. Take a look at the MDN documentation  for more information.
function getHumanChoice(){
  let humanval =  prompt("Enter the value from [rock, paper or scissors] to play");
  return humanval.toLowerCase();
}
//console.log(getHumanChoice());

// Your game will be played round by round.
//You will write a function that takes the human and computer player choices as arguments,
//plays a single round, increments the round winner’s score, and logs a winner announcement.
// Create a new function named playRound.
// Define two parameters for playRound. Parameter one is humanChoice and parameter two is computerChoice. Use these two parameters to take the human and computer choices as arguments.
// Make your function’s humanChoice parameter case-insensitive so that players can input “rock”, “ROCK”, “RocK”, or other variations. Use the toLowerCase() method to make the string lowercase before comparing it.
// Write the code for your playRound function that returns a string value representing the round winner.
// If it is a tie, it should return "It's a tie!".
// If the player wins, it should return "You win! [player choice] beats [computer choice]".
// If the computer wins, it should return "You lose! [computer choice] beats [player choice]".
// Increment the humanScore or computerScore variable based on the round winner.
// Your game will play 3 rounds. You will write a function named playGame that calls playRound to play 3 rounds, keeps track of the scores, and declares a winner at the end.

function playRound(humanChoice,computerChoice){
    let message = "";
    //let comparedValue = humanChoice.toLowerCase() === computerChoice;
    console.log(`humanchoice ${humanChoice} and computer choice is ${computerChoice}}`);
    if(humanChoice === computerChoice){
      message = "It's a tie!";
    }
    else if(humanChoice == 'rock' && computerChoice == "scissors"){
      message = "You win!";
      humanScore++;
    }
    else if(humanChoice == 'rock' && computerChoice == "paper"){
      message = "You lose!";
      computerScore++;
    }
    else if(humanChoice == 'paper' && computerChoice == "rock"){
        message = "You win!";
        humanScore++;
    }
    else if(humanChoice == 'paper' && computerChoice == "scissors"){
         message = "You lose!";
         computerScore++;
    }

    else if(humanChoice == 'scissors' && computerChoice == "paper"){
         message = "You win!";
         humanScore++;
    }
    else(humanChoice == 'scissors' && computerChoice == "rock"){
        message = "You lose!";
        computerScore++;
    }
    // if (comparedValue == 0){
    //   message = "It's a tie!";
    // }
    // else if (comparedValue  == 1){
    //   message = "You win!";
    //   humanScore++;
    // }
    // else {
    //   message = "You lose!";
    //   computerScore++;
    // }
  console.log(message);
  return message;
}
//console.log(playRound(getHumanChoice(),getComputerChoice()));

// Create a new function named playGame.
// Create a loop that plays 3 rounds and calls the playRound function each time with the human’s choice and the computer’s choice functions as arguments.
// At the end of the game, return the winner of the game based on who won the most rounds.
// If the human player wins more rounds than the computer player, return a message that says "You win the game!".
// If the computer player wins more rounds than the human player, return a message that says "You lose the game!".

function playGame(){
  let message = "";
  n = 3;
  for(let i=0;i<n;i++){
    playRound(getHumanChoice(),getComputerChoice());
  }
  console.log(`humanScore: ${humanScore}`);
  console.log(`computerScore: ${computerScore}`);
  if(humanScore > computerScore){
     message = "You win the game!";
  }
  else{
     message = "You lose the game!";
  }
 return message;
}

console.log(playGame());

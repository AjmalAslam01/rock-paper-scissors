const getComputerChoice = () => {
    x = Math.floor(Math.random() * 3);
    return (x === 0) ? "ROCK" : (x === 1) ? "PAPER" : "SCISSORS";
};

const getHumanChoice = () => prompt("Choose Rock, Paper or Scissors: ");

let humanScore = 0;
let computerScore = 0;

const playRound = (humanChoice, computerChoice) => {
    humanChoice = humanChoice.toUpperCase();

    if(humanChoice === computerChoice){
        return console.log(`It's a draw! you both choose ${humanChoice}`)
    }
    else if ((humanChoice === "ROCK" && computerChoice === "SCISSORS") || 
    (humanChoice === "PAPER" && computerChoice === "ROCK")||
    (humanChoice === "SCISSORS" && computerChoice === "PAPER")){
        humanScore++;
        return console.log(`You win! ${humanChoice} beat ${computerChoice}`);
    }
    else {
        computerScore++;
        return console.log(`You lose! ${humanChoice} lose to ${computerChoice}`);
    }
};

function playGame(){
    for(let round = 1; round <= 5; round++){
        playRound(getHumanChoice(), getComputerChoice());
    }

    if(humanScore > computerScore){
        console.log(`You win! Your score is ${humanScore}:${computerScore}`);
        return playAgain();
    }
    else if(humanScore < computerScore){
        console.log(`You lose! Your score is ${humanScore}:${computerScore}`);
        return playAgain();
    }
    else{
        console.log(`It's a tie! Your score is ${humanScore}:${computerScore}`);
        return playAgain();
    }
}

const playAgain = () => {
    let decide = prompt('Do you want to play again? type "Yes" or "No"');
    decide = decide.toUpperCase();
    humanScore = 0;
    computerScore = 0;
    
    switch (decide){
        case "YES":
            return playGame();
            break;
        case "NO":
            return console.log("Thank you for playing!");
            break;
    }     
};

playGame();
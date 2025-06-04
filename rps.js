function getComputerChoice(){
    x = Math.floor(Math.random() * 3)
    if(x === 0){
        return "rock";
    }
    else if(x === 1){
        return "paper";
    }
    else{
        return "scissors";
    }
}

function getHumanChoice(){
    return prompt("Rock, paper, or scissors?");
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice){
        return console.log(`It's a tie! you both choose ${humanChoice}`)
    }
    else if ((humanChoice === "rock" && computerChoice === "paper") || 
    (humanChoice === "paper" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "rock")){
            computerScore++;
            return console.log(`You lose! ${humanChoice} can't beat ${computerChoice}`)
    }
    else{
        humanScore++;
        return console.log(`You win! ${humanChoice} beat ${computerChoice}`)
    }
}

function playGame(){
    for(let round = 1; round <= 5; round++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        console.log(`You Won! Score: ${humanScore}:${computerScore}`);
    } else if (humanScore < computerScore) {
        console.log(`You Lose! Score: ${humanScore}:${computerScore}`);
    } else {
        console.log(`It's a tie. Score: ${humanScore}:${computerScore}`);
    }
}

playGame();
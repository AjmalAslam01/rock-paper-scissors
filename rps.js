function getComputerChoice(x){
    x = Math.floor(Math.random() * 3)
    if(x === 0){
        return "rock";
    }
    else if(x === 1){
        return "paper";
    }
    else{
        return "scissor";
    }
}

function getHumanChoice(y){
    if(y === "rock"){
        return "rock";
    }
    else if (y === "paper"){
        return "paper";
    }
    else if (y === "scissor"){
        return "scissor";
    }
}

getHumanChoice(prompt("Input rock, paper, or scissor: "))

const humanScore = 0;
const computerScore = 0;

function playRound(humanChoice, computerChoice){

    if (humanChoice === "rock" && computerChoice === "rock"){
        return console.log("Its a Tie! you both choose Rock")
    }
    else if (humanChoice === "rock" && computerChoice === "paper"){
        computerScore++;
        return console.log("You lose! Paper beat Rock")
    }
    else if (humanChoice === "rock" && computerChoice === "scissor"){
        humanScore++;
        return console.log("You win! Rock beat scissor")
    }
    else if (humanChoice === "paper" && computerChoice === "rock"){
        humanScore++;
        return console.log("You win! Rock beat Scissor")
    }
    else if (humanChoice === "paper" && computerChoice === "paper"){
        return console.log("It's a tie! you both choose Paper")
    }
    else if (humanChoice === "paper" && computerChoice === "Scissor"){
        computerScore++;
        return console.log("You lose! Scissor beat Paper")
    }
    else if (humanChoice === "scissor" && computerChoice === "rock"){
        computerScore++;
        return console.log("You lose! Rock beat Scissor")
    }
    else if (humanChoice === "scissor" && computerChoice === "paper"){
        humanScore++;
        return console.log("You win! Scissor beat Paper")
    }
    else if (humanChoice === "scissor" && computerChoice === "scissor"){
        return console.log("It's a tie! you both choose Scissor")
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);


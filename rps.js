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
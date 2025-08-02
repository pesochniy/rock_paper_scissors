let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    switch (Math.floor(Math.random() * 3)) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
};

function getHumanChoice() {
    let humanChoice = prompt("Your choice?");
    return humanChoice.toLocaleLowerCase();
};

function playRound(computerChoice, humanChoice) {
    if ((computerChoice == "rock" && humanChoice == "scissors") || 
        (computerChoice == "paper" && humanChoice == "rock") ||
        (computerChoice == "scissors" && humanChoice == "paper")) {
        console.log (`You lose! ${computerChoice} beats ${humanChoice}`)
        computerScore += 1;
    } else if (computerChoice == humanChoice) {
       console.log (`Again!`);
    } else {
        console.log (`You win! ${humanChoice} beats ${computerChoice}`)
        humanScore += 1;
    }
};

function playGame() {
    while (humanScore + computerScore < 5) {
        playRound(getComputerChoice(), getHumanChoice());
    }
    if (humanScore > computerScore) {
        alert (`You win the game! HUMAN ${humanScore}:${computerScore} COMPUTER`);
    }
    else {
        alert (`You lose the game! HUMAN ${humanScore}:${computerScore} COMPUTER`);
    }
};

playGame()
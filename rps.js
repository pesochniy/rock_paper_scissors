let humanScore = 0;
let computerScore = 0;
const btnContainer = document.querySelector(".btn-container");
const roundResultMsg = document.querySelector(".round-result");
const computerScoreText = document.querySelector("#compScore");
const humanScoreText = document.querySelector("#humanScore");



btnContainer.addEventListener("click", 
    (event) => {playRound(event.target.id)})


function playRound(humanChoice) {
    let computerChoice = getComputerChoice();
    console.log(humanChoice)
    if ((computerChoice == "rock" && humanChoice == "scissors") || 
        (computerChoice == "paper" && humanChoice == "rock") ||
        (computerChoice == "scissors" && humanChoice == "paper")) {
        roundResultMsg.textContent = (`You lose! ${computerChoice} beats ${humanChoice}`)
        computerScore += 1;
        computerScoreText.textContent = computerScore;

    } else if (computerChoice == humanChoice) {
        roundResultMsg.textContent = (`Again!`);
    } else {
        roundResultMsg.textContent = (`You win! ${humanChoice} beats ${computerChoice}`)
        humanScore += 1;
        humanScoreText.textContent = humanScore;
    }
    if (computerScore == 5 || humanScore == 5) {
        alert(Math.max(computerScore, humanScore) == computerScore ?
            "You lose the game!)" : "You win the game!(");
        computerScore = 0;
        humanScore = 0;
    };
}; 


function getComputerChoice() {
    switch (Math.floor(Math.random() * 3)) {
        case 0: return "rock";
        case 1: return "paper";
        case 2: return "scissors";
    }
}; 
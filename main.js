let humanScore = 0;
let computerScore = 0;
let turn = 0;
const maxTurns = 5;

const scoreDOM = document.querySelector("#score");
const winnerDOM = document.querySelector("#winner");
const buttons = document.querySelector(".buttons");

function getComputerChoice() {
    return Math.floor(Math.random() * 3) + 1;
}

function updateScoreDOM() {
    scoreDOM.textContent = `Player: ${humanScore} | Computer: ${computerScore}`;
}

function updateScore(diff) {
    const updaters = [
        () => { },
        () => humanScore++,
        () => computerScore++
    ];
    updaters[diff]();
    updateScoreDOM();
}

function determineWinner() {
    if (humanScore < computerScore) winnerDOM.textContent = 'CONGRATULATION, YOU LOSE!';
    else if (humanScore > computerScore) winnerDOM.textContent = 'YOU WIN!!!';
    else winnerDOM.textContent = 'TIE!';
}

function playRound(humanChoice, computerChoice) {
    const diff = (humanChoice - computerChoice + 3) % 3;
    updateScore(diff);
}

function resetGame() {
    humanScore = 0;
    computerScore = 0;
    turn = 0;
    updateScoreDOM();
    winnerDOM.textContent = '';
}

buttons.addEventListener("click", (e) => {
    if (!["rock", "paper", "scissors"].includes(e.target.id)) return;

    if (turn >= maxTurns) {
        determineWinner();
        return;
    }

    const moveMap = { rock: 1, paper: 2, scissors: 3 };
    const humanChoice = moveMap[e.target.id];
    const computerChoice = getComputerChoice();

    playRound(humanChoice, computerChoice);
    turn++;

    if (turn === maxTurns) determineWinner();
});

resetGame();

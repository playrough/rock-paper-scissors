function getComputerChoice() {
    const SELECTIONS = {
        1: "ROCK",
        2: "PAPER",
        3: "SCISSORS"
    }

    const choice = Math.floor(Math.random() * 3) + 1;
    console.log("COMPUTER: " + SELECTIONS[choice]);
    return choice;
}

function getHumanChoice() {
    const input = prompt("Make your selection: ");
    console.log("You: " + input.toUpperCase());
    return {
        "rock": 1,
        "paper": 2,
        "scissors": 3,
    }[input.toLowerCase()];
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    const diff = (humanChoice - computerChoice + 3) % 3;
    return {
        0: () => {
            console.log("TIE");
        },
        1: () => {
            humanScore++;
            console.log("WIN");
        },
        2: () => {
            computerScore++;
            console.log("LOSE");
        }
    }[diff]();
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    console.log(humanScore, computerScore);

    if (humanScore < computerScore) {
        console.log("CONGRATULATION, YOU LOSE!");
    } else if (humanScore === computerScore) {
        console.log("TIE!!");
    } else {
        console.log("YOU WIN!!!");
    }
}

playGame();
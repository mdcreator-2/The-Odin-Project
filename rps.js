//Rock Paper Scissor Game
function getComputerChoice() {
    const choices = ['Rock', 'Paper', 'Scissor'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}


function getPlayerChoice() {
    let input = prompt("Enter Rock, Paper or Scissor:");
    input = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
    while (!['Rock', 'Paper', 'Scissor'].includes(input)) {
        input = prompt("Invalid input. Please enter Rock, Paper or Scissor:");
        input = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
    }
    return input;
}

function playRound() {
    const playerChoice = getPlayerChoice();
    const computerSelection = getComputerChoice();
    if (playerChoice === computerSelection) {
        return "It's a tie!";
    } else if (
        (playerChoice === 'Rock' && computerSelection === 'Scissor') ||
        (playerChoice === 'Paper' && computerSelection === 'Rock') ||
        (playerChoice === 'Scissor' && computerSelection === 'Paper')
    ) {
        return `You win! ${playerChoice} beats ${computerSelection}`;
    } else {
        return `You lose! ${computerSelection} beats ${playerChoice}`;
    }
}
function game() {
    let playerScore = 0;
    let computerScore = 0;
    for (let i = 0; i < 5; i++) {
        const result = playRound();
        console.log(result);
        if (result.startsWith("You win")) {
            playerScore++;
        } else if (result.startsWith("You lose")) {
            computerScore++;
        } else{
            // It's a tie, no score change
        }
    }
    console.log(`Final Score - You: ${playerScore}, Computer: ${computerScore}`);
}
game();


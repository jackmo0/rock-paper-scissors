const gameOptions = ['rock', 'paper', 'scissors'];
const choiceButtons = document.querySelectorAll('.choice-button');
const playerChoiceDisplay = document.getElementById('player-choice');
const computerChoiceDisplay = document.getElementById('computer-choice');
const resultMessageDisplay = document.getElementById('result-message');
const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const resetButton = document.getElementById('reset-button');

let playerScore = 0;
let computerScore = 0;

// Function to get a random computer choice
function getRandomComputerChoice() {
    const randomIndex = Math.floor(Math.random() * gameOptions.length);
    return gameOptions[randomIndex];
}

// Function to determine the winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        playerScore++;
        return "You Win!";
    } else {
        computerScore++;
        return "You Lose!";
    }
}

// Function to update the display
function updateDisplay(playerChoice, computerChoice, result) {
    playerChoiceDisplay.textContent = playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1);
    computerChoiceDisplay.textContent = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);
    resultMessageDisplay.textContent = result;
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;

    if (result.includes("Win")) {
        resultMessageDisplay.style.color = "#28a745"; // Green
    } else if (result.includes("Lose")) {
        resultMessageDisplay.style.color = "#dc3545"; // Red
    } else {
        resultMessageDisplay.style.color = "#ffc107"; // Yellow/Orange
    }
}

// Event listener for choice buttons
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const playerChoice = button.id;
        const computerChoice = getRandomComputerChoice();
        const result = determineWinner(playerChoice, computerChoice);
        updateDisplay(playerChoice, computerChoice, result);
    });
});

// Event listener for reset button
resetButton.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    updateDisplay('', '', ''); // Clear choices and result message
    resultMessageDisplay.style.color = "#333"; // Reset color
});
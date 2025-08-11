const choices = document.querySelectorAll('.choice');
const resultDiv = document.getElementById('result');
const playerChoiceSpan = document.getElementById('player-choice');
const computerChoiceSpan = document.getElementById('computer-choice');
const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');
const leaderboardDiv = document.getElementById('leaderboard');
const options = ['rock', 'paper', 'scissors'];
const icons = {
  rock: '✊',
  paper: '✋',
  scissors: '✌️'
};

let playerScore = parseInt(localStorage.getItem('playerScore')) || 0;
let computerScore = parseInt(localStorage.getItem('computerScore')) || 0;

playerScoreSpan.textContent = playerScore;
computerScoreSpan.textContent = computerScore;
updateLeaderboard();

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    const userChoice = choice.id;
    const computerChoice = options[Math.floor(Math.random() * options.length)];
    const result = determineWinner(userChoice, computerChoice);
    updateScore(result);
    playerChoiceSpan.textContent = icons[userChoice];
    computerChoiceSpan.textContent = icons[computerChoice];
    resultDiv.textContent = `You chose ${userChoice}. Computer chose ${computerChoice}. ${result}`;
  });
});

function determineWinner(user, computer) {
  if (user === computer) {
    return "It's a draw!";
  }
  if (
    (user === 'rock' && computer === 'scissors') ||
    (user === 'paper' && computer === 'rock') ||
    (user === 'scissors' && computer === 'paper')
  ) {
    return 'You win!';
  }
  return 'You lose!';
}

function updateScore(result) {
  if (result === 'You win!') {
    playerScore++;
  } else if (result === 'You lose!') {
    computerScore++;
  }
  playerScoreSpan.textContent = playerScore;
  computerScoreSpan.textContent = computerScore;
  localStorage.setItem('playerScore', playerScore);
  localStorage.setItem('computerScore', computerScore);
  updateLeaderboard();
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  localStorage.clear();
  playerScoreSpan.textContent = '0';
  computerScoreSpan.textContent = '0';
  resultDiv.textContent = 'Make your move!';
  playerChoiceSpan.textContent = '❓';
  computerChoiceSpan.textContent = '❓';
  updateLeaderboard();
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

function updateLeaderboard() {
  leaderboardDiv.innerHTML = `Leaderboard:<br>Player: ${playerScore}<br>Computer: ${computerScore}`;
}

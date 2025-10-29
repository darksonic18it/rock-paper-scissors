const choices = ['rock', 'paper', 'scissors'];
const player = document.getElementById('player');
const computer = document.getElementById('computer');
const result = document.getElementById('outcome');
const playerdisplay = document.getElementById('player-score');
const computerdisplay = document.getElementById('computer-score');
const tiedisplay = document.getElementById('tie-counter');
const resetButton = document.getElementById('reset');
let playerScore = 0;
let tieCounter = 0;
let computerScore = 0;

function play(playerChoice){
  const computerChoice = choices[Math.floor(Math.random() * 3)]
  let message = "";

  if(playerChoice === computerChoice){
    message = "It's a tie!";
    tieCounter++;
    tiedisplay.textContent = `${tieCounter}`;
  }
  else{
    switch(playerChoice){
      case 'rock':
        message = (computerChoice === 'scissors') ? "You win!" : "You lose!";
        break;
      case 'scissors':
        message = (computerChoice === 'paper') ? "You win!" : "You lose!";
        break;
      case 'paper':
        message = (computerChoice === 'rock') ? "You win!" : "You lose!";
        break;
    }
  }
  player.textContent = `Player: ${playerChoice}`;
  computer.textContent = `Computer: ${computerChoice}`;
  result.textContent = message;

  result.classList.remove("red", "green");

  switch(message){
    case "You win!":
      result.classList.add("green");
      playerScore++;
      playerdisplay.textContent = `${playerScore}`;
      break;
    case "You lose!":
      result.classList.add("red");
      computerScore++;
      computerdisplay.textContent = `${computerScore}`;
      break;
  }
}
resetButton.addEventListener('click', function() {
  // Reset scores
  playerScore = 0;
  computerScore = 0;
  tieCounter = 0;

  // Reset display text
  player.textContent = "Player:";
  computer.textContent = "Computer:";
  result.textContent = "Result:";
  result.classList.remove("red", "green");

  // Reset score counters
  playerdisplay.textContent = "0";
  computerdisplay.textContent = "0";
  tiedisplay.textContent = "0";
});
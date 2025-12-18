const words = ['apple', 'banana', 'grape', 'orange', 'peach', 'mango', 'kiwi'];
let secretWord = words[Math.floor(Math.random() * words.length)];
let attemptsLeft = 5;
let gameOver = false;

const input = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitGuess');
const message = document.getElementById('message');
const hint = document.getElementById('hint');
const restartBtn = document.getElementById('restartBtn');

console.log("Secret word (for testing):", secretWord); 

hint.innerText = `Hint: The word starts with '${secretWord[0].toUpperCase()}'`;

function checkGuess() {
  if (gameOver) return;

  const guess = input.value.trim().toLowerCase();

  if (!guess) {
    attemptsLeft--;
    message.innerText = `Incorrect guess. You have ${attemptsLeft} attempts left. Try again!`;
  } else if (guess === secretWord) {
    message.innerText = '🎉 Congratulations! You guessed the secret word!';
    document.body.style.backgroundColor = '#ffe4b5';
    gameOver = true;
    restartBtn.style.display = 'block';
  } else {
    attemptsLeft--;
    if (attemptsLeft > 0) {
      message.innerText = `Incorrect guess. You have ${attemptsLeft} attempts left. Try again!`;
    } else {
      message.innerText = `❌ Game over! The secret word was '${secretWord}'.`;
      document.body.style.backgroundColor = '#f08080';
      gameOver = true;
      restartBtn.style.display = 'block';
    }
  }

  input.value = '';
  input.focus();
}

submitBtn.addEventListener('click', checkGuess);

input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    checkGuess();
  }
});

restartBtn.addEventListener('click', () => {
  location.reload();
});
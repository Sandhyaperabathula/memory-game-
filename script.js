const emojis = ["🍎", "🍌", "🍇", "🍎", "🍌", "🍇"];
let shuffled = emojis.sort(() => 0.5 - Math.random());
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

const board = document.getElementById("game-board");

function createBoard() {
  shuffled.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${emoji}</div>
        <div class="card-back">❓</div>
      </div>
    `;

    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard || card.classList.contains("flipped")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    lockBoard = true;

    checkMatch();
  }
}

function checkMatch() {
  const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

  if (isMatch) {
    matchedPairs++;
    resetFlip();

    if (matchedPairs === emojis.length / 2) {
      document.getElementById("status").textContent = "🎉 You matched all pairs!";
    }
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetFlip();
    }, 1000);
  }
}

function resetFlip() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

createBoard();

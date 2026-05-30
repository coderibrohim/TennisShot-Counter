const btnPlayer1 = document.getElementById("btnPlayer1");
const btnPlayer2 = document.getElementById("btnPlayer2");
const reset = document.getElementById("reset");

const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");
const gameLavel = document.getElementById("gameLavel");
let score1 = 0;
let score2 = 0;

btnPlayer1.addEventListener("click", () => {
  let level = Number(gameLavel.value);
  score1++;
  player1.textContent = score1;
  if (level == score1) {
    btnPlayer1.disabled = true;
    btnPlayer2.disabled = true;
  }
});

btnPlayer2.addEventListener("click", () => {
  let level = Number(gameLavel.value);
  score2++;
  player2.textContent = score2;
  if (level == score1) {
    btnPlayer1.disabled = true;
    btnPlayer2.disabled = true;
  }
});

reset.addEventListener("click", () => {
  score1 = 0;
  score2 = 0;
  btnPlayer1.disabled = false;
  btnPlayer2.disabled = false;
  player1.textContent = score1;
  player2.textContent = score2;
})

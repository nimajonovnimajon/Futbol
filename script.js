const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Futbol maydoni o'lchamlari
const fieldWidth = canvas.width;
const fieldHeight = canvas.height;

// O'yinchilar va to'pning boshlang'ich pozitsiyasi
let player1 = { x: 50, y: 220, width: 50, height: 70, color: 'blue' };
let player2 = { x: 700, y: 220, width: 50, height: 70, color: 'red' };
let ball = { x: 375, y: 250, radius: 15, speedX: 4, speedY: 4, color: 'white' };

// Gollar sonini hisoblash
let score1 = 0;
let score2 = 0;

// Futbolchilar va to'p harakati
let keys = {};
let goalMessage = document.getElementById('goalMessage');
let scoreBoard = document.getElementById('scoreBoard');

document.addEventListener('keydown', (e) => { keys[e.key] = true; });
document.addEventListener('keyup', (e) => { keys[e.key] = false; });

// Futbolchilarni harakatlantirish funktsiyasi
function movePlayer(player, controls) {
  if (controls.up && player.y > 0) player.y -= 5;
  if (controls.down && player.y < fieldHeight - player.height) player.y += 5;
  if (controls.left && player.x > 0) player.x -= 5;
  if (controls.right && player.x < fieldWidth - player.width) player.x += 5;
}

// To'pni harakatlantirish funktsiyasi
function moveBall() {
  ball.x += ball.speedX;
  ball.y += ball.speedY;

  // To'pning chegara bilan to'qnashuvi
  if (ball.y <= 0 || ball.y >= fieldHeight) ball.speedY = -ball.speedY;

  // To'p darvozaga kirganini tekshirish
  if (ball.x <= 0) { score2++; displayGoal('Player 2'); resetBall(); }
  if (ball.x >= fieldWidth) { score1++; displayGoal('Player 1'); resetBall(); }
}

// To'p va o'yinchilarni tekshirish
function checkCollision() {
  if (ball.x - ball.radius <= player1.x + player1.width && ball.y >= player1.y && ball.y <= player1.y + player1.height) ball.speedX = -ball.speedX;
  if (ball.x + ball.radius >= player2.x && ball.y >= player2.y && ball.y <= player2.y + player2.height) ball.speedX = -ball.speedX;
}

// Ekranda ko'rsatish
function drawField() { ctx.clearRect(0, 0, fieldWidth, fieldHeight); ctx.fillStyle = '#2e8b57'; ctx.fillRect(0, 0, fieldWidth, fieldHeight); ctx.strokeStyle = 'white'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fieldWidth / 2, 0); ctx.lineTo(fieldWidth / 2, fieldHeight); ctx.stroke(); }
function drawPlayers() { ctx.fillStyle = player1.color; ctx.fillRect(player1.x, player1.y, player1.width, player1.height); ctx.fillStyle = player2.color; ctx.fillRect(player2.x, player2.y, player2.width, player2.height); }
function drawBall() { ctx.fillStyle = ball.color; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2); ctx.fill(); }
function displayGoal(player) { goalMessage.innerText = `${player} scored!`; goalMessage.style.display = 'block'; setTimeout(() => { goalMessage.style.display = 'none'; }, 1000); }
function resetBall() { ball.x = fieldWidth / 2; ball.y = fieldHeight / 2; ball.speedX = Math.random() > 0.5 ? 4 : -4; ball.speedY = Math.random() > 0.5 ? 4 : -4; }
function updateScoreBoard() { scoreBoard.innerText = `Player 1: ${score1} | Player 2: ${score2}`; }

function updateGame() {
  movePlayer(player1, { up: keys['w'], down: keys['s'], left: keys['a'], right: keys['d'] });
  movePlayer(player2, { up: keys['ArrowUp'], down: keys['ArrowDown'], left: keys['ArrowLeft'], right: keys['ArrowRight'] });
  moveBall();
  checkCollision();
  drawField();
  drawPlayers();
  drawBall();
  updateScoreBoard();
  requestAnimationFrame(updateGame);
}

updateGame();
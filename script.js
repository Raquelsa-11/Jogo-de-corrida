const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const scoreEl = document.getElementById("score");

const lanes = [30, 130];
let currentLane = 0;
let score = 0;
let speed = 3;

let gameLoopInterval;
let enemyInterval;

function startGame() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("game").style.display = "block";

    resetGame();

    gameLoopInterval = setInterval(gameLoop, 20);
    enemyInterval = setInterval(createEnemy, 1200);
}


function resetGame() {
    score = 0;
    speed = 3;
    currentLane = 0;

    scoreEl.innerText = score;
    player.style.left = lanes[currentLane] + "px";

    document.querySelectorAll(".enemy").forEach(enemy => enemy.remove());
}

function endGame() {
    clearInterval(gameLoopInterval);
    clearInterval(enemyInterval);
}

function backToMenu() {
    endGame();
    document.getElementById("game").style.display = "none";
    document.getElementById("menu").style.display = "block";
}


function moveLeft() {
    if (currentLane > 0) {
        currentLane--;
        player.style.left = lanes[currentLane] + "px";
    }
}

function moveRight() {
    if (currentLane < lanes.length - 1) {
        currentLane++;
        player.style.left = lanes[currentLane] + "px";
    }
}

function createEnemy() {
    const enemy = document.createElement("div");
    enemy.classList.add("enemy");

    const lane = Math.floor(Math.random() * lanes.length);
    enemy.style.left = lanes[lane] + "px";
    enemy.style.top = "-60px";

    gameArea.appendChild(enemy);
}

function gameLoop() {
    const enemies = document.querySelectorAll(".enemy");

    enemies.forEach(enemy => {
        enemy.style.top = enemy.offsetTop + speed + "px";

        if (
            enemy.offsetTop + 60 > player.offsetTop &&
            enemy.offsetTop < player.offsetTop + 60 &&
            enemy.style.left === player.style.left
        ) {
            gameOver();
        }

        if (enemy.offsetTop > 400) {
            enemy.remove();
            score++;
            scoreEl.innerText = score;

            if (score % 5 === 0) {
                speed += 0.5;
            }
        }
    });
}

function gameOver() {
    endGame();
    alert("💥 Game Over! Pontuação: " + score);
}

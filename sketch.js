

let player;
let platforms = [];
let state = "START";    

let climbed = 0;        // how far the camera has scrolled up 
let score = 0;
let highScore = 0;
let isNewRecord = false;
let topPlatformY;       
let lastSafeX;          

const PLATFORM_WIDTH = 80;   
const MAX_SIDE_STEP = 180;  
const SCROLL_LINE = 0.4;     

function setup() {
    createCanvas(600, 600);
    initArt();
    highScore = loadHighScore();
    resetGame();
}

function draw() {
    if (state === "START") {
        drawStartScreen(highScore);
    } else if (state === "PLAYING") {
        updateGame();
        drawGame();
        drawScore(score);
    } else if (state === "GAME_OVER") {
        drawGame();
        drawGameOverScreen(score, highScore, isNewRecord);
    }
}

function keyPressed() {
    if (state === "START" && key === " ") {
        startGame();
    } else if (state === "GAME_OVER") {
        if (key === " " || key === "r" || key === "R") {
            startGame();
        } else if (key === "m" || key === "M") {
            state = "START";
        }
    }

    // stop SPACE and arrow keys from scrolling
    if (key === " " || keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW) {
        return false;
    }
}

//  game flow

function startGame() {
    resetGame();
    state = "PLAYING";
}

function resetGame() {
    player = new Player(width / 2 - 20, height - 120);
    platforms = [];
    climbed = 0;
    score = 0;
    isNewRecord = false;

    // a safe platform 
    const first = new Platform(width / 2 - PLATFORM_WIDTH / 2, height - 40, "normal");
    platforms.push(first);
    topPlatformY = first.y;
    lastSafeX = first.x;
    generatePlatforms();

    player.jump();
}

function updateGame() {
    player.update();

    for (const p of platforms) {
        p.update();
    }

    // checkCollision() makes the player jump and breaks breaking platforms
    for (const p of platforms) {
        if (p.checkCollision(player)) {
            break;
        }
    }

    // scroll the world down 
    const line = height * SCROLL_LINE;
    if (player.y < line) {
        const dy = line - player.y;
        player.y = line;
        for (const p of platforms) {
            p.y += dy;
        }
        topPlatformY += dy;
        scrollBackground(dy);
        climbed += dy;
        score = floor(climbed / 10);
    }

    // remove broken platforms and the ones below the screen,  add new ones at the top
    platforms = platforms.filter((p) => !p.broken && p.y < height + 20);
    generatePlatforms();

    // lose when falling off 
    if (player.y > height) {
        endGame();
    }
}

function endGame() {
    state = "GAME_OVER";
    if (score > highScore) {
        highScore = score;
        isNewRecord = true;
        saveHighScore(highScore);
    }
}

function drawGame() {
    drawBackground();
    for (const p of platforms) {
        p.draw();
    }
    player.draw();
}

// ---------- platform generation 

// 0 at the start, 1 after climbing
function difficulty() {
    return min(climbed / 15000, 1);
}

// creates platforms until the screen above is filled
function generatePlatforms() {
    while (topPlatformY > -30) {
        const d = difficulty();

        // the gap grows with difficulty 
        const gap = random(50 + d * 30, 80 + d * 40);
        const y = topPlatformY - gap;

        // 
        const x = constrain(lastSafeX + random(-MAX_SIDE_STEP, MAX_SIDE_STEP), 0, width - PLATFORM_WIDTH);
        platforms.push(new Platform(x, y, "normal"));
        lastSafeX = x;

        // 
        if (climbed > 300 && random() < 0.25 + d * 0.35) {
            const ex = random(0, width - PLATFORM_WIDTH);
            const type = random() < 0.5 ? "moving" : "breaking";
            const extra = new Platform(ex, y + gap / 2, type);
            extra.speed = random(1, 2.5) * random([-1, 1]);   // different speed and direction
            platforms.push(extra);
        }

        topPlatformY = y;
    }
}

//high score 

function loadHighScore() {
    try {
        return Number(localStorage.getItem("tigerJumpHighScore")) || 0;
    } catch (e) {
        return 0;
    }
}

function saveHighScore(value) {
    try {
        localStorage.setItem("tigerJumpHighScore", value);
    } catch (e) {
        
    }
}

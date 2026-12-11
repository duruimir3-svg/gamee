console.log("Player:", typeof Player);
console.log("Platform:", typeof Platform);
console.log("Start screen:", typeof drawStartScreen);
let player;
let platforms = [];
let score = 0;
let gameState = "start";

function setup() {
    createCanvas(400, 600);
    textFont("Arial");
    resetGame();
}

function draw() {
    drawJungleBackground();

    if (gameState === "start") {
        drawStartScreen();
    }

    else if (gameState === "playing") {
        updateGame();

        for (let platform of platforms) {
            platform.draw();
        }

        player.draw();
        drawScore(score);
    }

    else if (gameState === "gameover") {
        drawGameOverScreen(score);
    }
}

// Reset the game
function resetGame() {
    score = 0;
    platforms = [];

    player = new Player(width / 2 - 20, height - 100);

    platforms.push(
        new Platform(width / 2 - 40, height - 60, "normal")
    );

    for (let y = height - 140; y > -80; y -= 80) {
        createPlatform(y);
    }
}

// Generate random platforms
function createPlatform(y) {
    let previous = platforms[platforms.length - 1];

    let x = constrain(
        previous.x + random(-100, 100),
        0,
        width - 80
    );

    let chance = random(1);
    let type = "normal";

    if (chance < 0.20) {
        type = "moving";
    }

    else if (chance < 0.35) {
        type = "breaking";
    }

    platforms.push(new Platform(x, y, type));
}

// Main game logic
function updateGame() {
    player.update();

    for (let platform of platforms) {
        platform.update();

        if (platform.checkCollision(player)) {
            break;
        }
    }

    // Camera scrolling
    if (player.y < height / 3 && player.velocityY < 0) {
        let scroll = height / 3 - player.y;

        player.y = height / 3;
        score += scroll;

        for (let platform of platforms) {
            platform.y += scroll;
        }
    }

    // Remove old platforms
    platforms = platforms.filter(
        platform => platform.y < height + 20
    );

    // Find the highest platform
    let highestY = height;

    for (let platform of platforms) {
        if (platform.y < highestY) {
            highestY = platform.y;
        }
    }

    // Generate new platforms
    while (highestY > -80) {
        highestY -= random(65, 95);
        createPlatform(highestY);
    }

    // Game over
    if (player.y > height) {
        gameState = "gameover";
    }
}

// Play and restart buttons
function mousePressed() {
    if (
        (gameState === "start" ||
        gameState === "gameover") &&
        menuButtonClicked()
    ) {
        resetGame();
        gameState = "playing";
    }
}

// Prevent arrow keys from scrolling the page
function keyPressed() {
    if (keyCode === LEFT_ARROW ||
        keyCode === RIGHT_ARROW) {
        return false;
    }
}

// Jungle background
function drawJungleBackground() {
    push();

    background("#B7D99A");
    noStroke();

    // Sun
    fill("#F9E8A0");
    circle(310, 100, 100);

    // Distant trees
    for (let x = 0; x < width; x += 90) {
        fill("#91B879");
        rect(x + 30, 0, 25, height);

        fill("#A2C88A");
        ellipse(x + 40, 100, 150, 180);
        ellipse(x + 40, 300, 140, 180);
    }

    // Tree trunks
    fill("#70543B");
    rect(0, 0, 28, height);
    rect(width - 28, 0, 28, height);

    // Vines
    stroke("#427A40");
    strokeWeight(4);
    line(45, 0, 45, 160);
    line(350, 0, 350, 210);

    noStroke();

    // Side leaves
    for (let y = 20; y < height; y += 85) {
        drawLeaf(15, y, -0.5);
        drawLeaf(width - 15, y + 30, 0.5);
    }

    // Top leaves
    for (let x = 0; x < width; x += 65) {
        drawLeaf(x, 10, 0.8);
    }

    // Bottom bushes
    fill("#3D7545");

    for (let x = 0; x < width; x += 45) {
        ellipse(x, height + 5, 85, 75);
    }

    pop();
}

// Draw jungle leaves
function drawLeaf(x, y, angle) {
    push();

    translate(x, y);
    rotate(angle);

    noStroke();
    fill("#397D43");
    ellipse(0, 0, 75, 28);

    fill("#58994E");
    ellipse(0, -4, 65, 15);

    stroke("#285D35");
    strokeWeight(1.5);
    line(-30, 0, 30, 0);

    pop();
}

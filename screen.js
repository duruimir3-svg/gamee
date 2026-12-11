
function drawStartScreen() {
    push();

    drawMenuPanel();
    textAlign(CENTER, CENTER);

    fill("#FFD47A");
    textSize(42);
    textStyle(BOLD);
    text("TIGER LEAP", width / 2, height / 2 - 150);

    fill("#D5E8B8");
    textSize(18);
    textStyle(NORMAL);
    text("Jungle Adventure", width / 2, height / 2 - 110);

    // Tiger preview
    let preview = new Player(
        width / 2 - 20,
        height / 2 - 70
    );

    preview.draw();

    drawButton("PLAY", width / 2 - 90, height / 2);

    fill(255);
    textSize(15);
    textStyle(NORMAL);
    text("Use A / D or arrow keys", width / 2, height / 2 + 85);
    text("Jump as high as you can!", width / 2, height / 2 + 110);

    pop();
}

function drawGameOverScreen(score) {
    push();

    drawMenuPanel();
    textAlign(CENTER, CENTER);

    fill("#FFD47A");
    textSize(38);
    textStyle(BOLD);
    text("GAME OVER", width / 2, height / 2 - 150);

    fill("#D5E8B8");
    textSize(20);
    textStyle(NORMAL);
    text("Your Score", width / 2, height / 2 - 95);

    fill(255);
    textSize(40);
    textStyle(BOLD);
    text(floor(score), width / 2, height / 2 - 55);

    drawButton("PLAY AGAIN", width / 2 - 90, height / 2);

    fill("#D5E8B8");
    textSize(15);
    textStyle(NORMAL);
    text("Try to jump even higher!", width / 2, height / 2 + 85);

    pop();
}

function drawScore(score) {
    push();

    noStroke();
    fill(20, 55, 37, 220);
    rect(15, 15, 150, 40, 10);

    fill("#FFD47A");
    textSize(20);
    textStyle(BOLD);
    textAlign(LEFT, CENTER);
    text("Score: " + floor(score), 25, 35);

    pop();
}

function drawMenuPanel() {
    noStroke();
    fill(0, 0, 0, 100);
    rect(0, 0, width, height);

    fill("#143725");
    stroke("#71964D");
    strokeWeight(2);
    rect(25, height / 2 - 200, width - 50, 400, 20);

    noStroke();
}

function drawButton(label, x, y) {
    let hovered =
        mouseX >= x &&
        mouseX <= x + 180 &&
        mouseY >= y &&
        mouseY <= y + 50;

    if (hovered) {
        fill("#C38E57");
    } else {
        fill("#A16B3C");
    }

    stroke("#D4AA66");
    strokeWeight(2);
    rect(x, y, 180, 50, 10);

    noStroke();
    fill("#FFF5DF");
    textAlign(CENTER, CENTER);
    textSize(20);
    textStyle(BOLD);
    text(label, x + 90, y + 25);
}

function menuButtonClicked() {
    return (
        mouseX >= width / 2 - 90 &&
        mouseX <= width / 2 + 90 &&
        mouseY >= height / 2 &&
        mouseY <= height / 2 + 50
    );
}

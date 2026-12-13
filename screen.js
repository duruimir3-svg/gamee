

const GAME_TITLE = "TIGER JUMP";

let demoPlayer;       // the bouncing tiger on the start screen
let demoPlatforms;    // the platform legend on the start screen

function drawTextCentered(txt, y, size, col) {
    noStroke();
    fill(col);
    textAlign(CENTER, CENTER);
    textSize(size);
    text(txt, width / 2, y);
}

function drawStartScreen(highScore) {
    drawBackground();

    
    if (!demoPlayer) {
        demoPlayer = new Player(width / 2 - 20, 0);
        demoPlatforms = [
            new Platform(width / 2 - 40, 380, "normal"),
            new Platform(width / 2 - 200, 445, "normal"),
            new Platform(width / 2 - 40, 445, "moving"),
            new Platform(width / 2 + 120, 445, "breaking")
        ];
    }

    // title
    textStyle(BOLD);
    stroke("#4A3024");
    strokeWeight(6);
    strokeJoin(ROUND);
    fill("#F5A13C");
    textAlign(CENTER, CENTER);
    textSize(60);
    text(GAME_TITLE, width / 2, 130);
    textStyle(NORMAL);
    drawTextCentered("A Doodle Jump game", 180, 18, "#4A3024");

    if (highScore > 0) {
        drawTextCentered("Best: " + highScore, 215, 18, "#4A3024");
    }

    // demo: the tiger bouncing on a platform
    const bounce = abs(sin(frameCount * 0.05));
    demoPlayer.y = demoPlatforms[0].y - demoPlayer.size - bounce * 110;
    demoPlayer.draw();

    // platform legend
    const labels = ["", "Normal", "Moving", "Breaking"];
    for (let i = 0; i < demoPlatforms.length; i++) {
        const p = demoPlatforms[i];
        p.draw();
        if (labels[i]) {
            noStroke();
            fill("#4A3024");
            textAlign(CENTER, CENTER);
            textSize(13);
            text(labels[i], p.x + p.w / 2, p.y + 26);
        }
    }

    // controls
    drawTextCentered("Move:  ← →   or   A / D", 520, 18, "#4A3024");
    if (frameCount % 60 < 40) {
        textStyle(BOLD);
        drawTextCentered("Press SPACE to start", 560, 22, "#C2410C");
        textStyle(NORMAL);
    }
}

function drawScore(score) {
    const label = "Score: " + score;
    textSize(18);
    textStyle(BOLD);
    noStroke();
    fill(74, 48, 36, 170);
    rect(10, 10, textWidth(label) + 20, 36, 8);
    fill("#FFFFFF");
    textAlign(LEFT, CENTER);
    text(label, 20, 28);
    textStyle(NORMAL);
}

function drawGameOverScreen(score, highScore, isNewRecord) {
    // dim the last game frame
    noStroke();
    fill(30, 20, 10, 140);
    rect(0, 0, width, height);

    // panel
    fill("#FFF1D7");
    stroke("#4A3024");
    strokeWeight(3);
    rect(width / 2 - 180, 150, 360, 300, 16);

    textStyle(BOLD);
    drawTextCentered("GAME OVER", 205, 44, "#C2410C");
    textStyle(NORMAL);

    drawTextCentered("Score", 260, 18, "#79502E");
    textStyle(BOLD);
    drawTextCentered(score, 292, 40, "#4A3024");
    textStyle(NORMAL);
    drawTextCentered("Best: " + highScore, 335, 18, "#79502E");

    if (isNewRecord) {
        textStyle(BOLD);
        drawTextCentered("NEW RECORD!", 365, 20, "#329C65");
        textStyle(NORMAL);
    }

    drawTextCentered("Press R or SPACE to play again", 405, 17, "#4A3024");
    drawTextCentered("Press M for the menu", 430, 15, "#79502E");
}
